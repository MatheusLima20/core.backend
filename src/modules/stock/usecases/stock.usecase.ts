import { DataSource } from "typeorm";

import { InventoryItemNotFoundError } from "@/modules/farmora/inventory/errors/inventory-item-not-found.error";
import { IInventoryItemRepository } from "@/modules/farmora/inventory/repositories/inventory-item-repository.interface";
import { IPlatformRepository } from "@/modules/platform/repositories/platform-repository.interface";
import { ProductNotFoundError } from "@/modules/product/errors/product-not-found.error";
import { IProductRepository } from "@/modules/product/repositories/product-repository.interface";
import { RequestContext } from "@/shared/context/request-context";
import { PersistenceError } from "@/shared/errors/persistence.error";
import { PaginationResult } from "@/shared/pagination/pagination.result";
import { Result } from "@/shared/result";
import { ResultFactory } from "@/shared/result/result.factory";
import { isFailure } from "@/shared/result/result.guard";
import { ResultMapper } from "@/shared/result/result.mapper";

import { CreateStockDTO, CreateStockResponseDTO } from "../dtos/create-stock.dto";
import { FindStocksDTO } from "../dtos/find-stocks.dto";
import { StockListResponseDTO } from "../dtos/stock-list-response.dto";
import { StockResponseDTO } from "../dtos/stock-response.dto";
import { UpdateStockDTO, UpdateStockResponseDTO } from "../dtos/update-stock.dto";
import { StockEntity } from "../entities/stock.entity";
import { StockReferenceType } from "../enums/stock-reference-type.enum";
import { StockAlreadyExistsError } from "../errors/stock-already-exists.error";
import { StockNotFoundError } from "../errors/stock-not-found.error";
import { StockMapper } from "../mappers/stock.mapper";
import { StockMovementEntity, StockMovementType } from "../movement/stock-movement.entity";
import { getStockReferenceOrigin } from "../policies/stock-reference-origin.policy";
import { IStockRepository } from "../repositories/stock-repository.interface";


export class StockUsecase {
    constructor(
        private readonly context: RequestContext,
        private readonly stockRepository: IStockRepository,
        private readonly inventoryItemRepository: IInventoryItemRepository,
        private readonly productRepository: IProductRepository,
        private readonly platformRepository: IPlatformRepository,
        private readonly dataSource?: DataSource
    ) {}

    private async referenceType(): Promise<Result<StockReferenceType>> {
        const platform = await this.platformRepository.findByUID(this.context.user.platformUID);
        if (isFailure(platform)) return platform;
        if (!platform.data) {
            return ResultFactory.failure(new PersistenceError("Platform not found."));
        }
        const origin = getStockReferenceOrigin(platform.data.category);
        if (!origin) {
            return ResultFactory.failure(
                new PersistenceError("Stock reference origin is not configured for this platform.")
            );
        }
        return ResultFactory.success(origin);
    }

    async create(data: CreateStockDTO): Promise<Result<CreateStockResponseDTO>> {

        if (!Number.isFinite(data.quantity) || data.quantity < 0) {
            return ResultFactory.failure(new PersistenceError("Quantity cannot be negative."));
        }

        const referenceTypeResult = await this.referenceType();
        if (isFailure(referenceTypeResult)) return referenceTypeResult;
        const referenceType = data.referenceType ?? referenceTypeResult.data;
        if (referenceType !== referenceTypeResult.data) {
            return ResultFactory.failure(new PersistenceError("Reference type is not valid for this platform."));
        }

        if (referenceType === StockReferenceType.INVENTORY_ITEM) {
            const item = await this.inventoryItemRepository.findByUID(
                this.context.user.platformUID,
                data.itemUID
            );
            if (isFailure(item)) return item;
            if (!item.data) {
                return ResultFactory.failure(new InventoryItemNotFoundError({ uid: data.itemUID }));
            }
            if (!item.data.trackStock) {
                return ResultFactory.failure(new PersistenceError("Inventory item does not track stock."));
            }
        } else {
            const product = await this.productRepository.findByUID(
                data.itemUID,
                this.context.user.platformUID
            );
            if (isFailure(product)) return product;
            if (!product.data) {
                return ResultFactory.failure(new ProductNotFoundError({ uid: data.itemUID }));
            }
        }

        const existing = await this.stockRepository.find(
            { itemUID: data.itemUID, page: 1, limit: 1 },
            this.context.user.platformUID
        );
        if (isFailure(existing)) return existing;
        if (existing.data.data.length > 0) {
            return ResultFactory.failure(new StockAlreadyExistsError({ productUID: data.itemUID }));
        }

        const stock = new StockEntity({
            platformUID: this.context.user.platformUID,
            itemUID: data.itemUID,
            referenceUID: data.itemUID,
            referenceType,
            quantity: data.quantity,
            createdBy: this.context.user.uid,
            createdAt: new Date(),
            updatedAt: new Date(),
        });

        if (this.dataSource) {
            try {
                const created = await this.dataSource.transaction(async (manager) => {
                    const stockRepository = manager.getRepository(StockEntity);
                    const duplicate = await stockRepository
                        .createQueryBuilder("stock")
                        .where("stock.platformUID = :platformUID", {
                            platformUID: this.context.user.platformUID,
                        })
                        .andWhere("stock.itemUID = :itemUID", { itemUID: data.itemUID })
                        .getExists();
                    if (duplicate) throw new StockAlreadyExistsError({ productUID: data.itemUID });

                    const saved = await stockRepository.save(stock);
                    await manager.getRepository(StockMovementEntity).save(
                        new StockMovementEntity({
                            platformUID: this.context.user.platformUID,
                            stockUID: saved.uid,
                            type: StockMovementType.INITIAL,
                            quantity: data.quantity,
                            previousQuantity: 0,
                            resultingQuantity: data.quantity,
                            createdBy: this.context.user.uid,
                        })
                    );
                    return saved;
                });
                return ResultMapper.map(ResultFactory.success(created), StockMapper.toCreatedResponseDTO);
            } catch (error) {

                if (error instanceof StockAlreadyExistsError) {
                    return ResultFactory.failure(error);
                }
                return ResultFactory.failure(new PersistenceError("Failed to create stock."));
            }
        }

        const created = await this.stockRepository.register(stock);
        if (isFailure(created)) return ResultFactory.failure(new PersistenceError("Failed to create stock."));
        return ResultMapper.map(created, StockMapper.toCreatedResponseDTO);
    }

    async findByUID(uid: string): Promise<Result<StockResponseDTO>> {
        const result = await this.stockRepository.findByUID(uid, this.context.user.platformUID);
        const stock = ResultMapper.requireData(result, new StockNotFoundError({ uid }));
        return ResultMapper.map(stock, StockMapper.toResponseDTO);
    }

    async find(filters?: FindStocksDTO): Promise<Result<PaginationResult<StockListResponseDTO>>> {
        const result = await this.stockRepository.find(filters, this.context.user.platformUID);
        if (isFailure(result)) return result;
        return ResultFactory.success({
            ...result.data,
            data: result.data.data
                .filter((entry) => entry.item !== null && entry.referenceType !== null)
                .map(StockMapper.toListResponseDTO),
        });
    }

    async findAvailable(): Promise<Result<Array<{
        uid: string;
        name: string;
        category: string;
        unit: string;
        trackStock: boolean;
        minimumStock: number;
    }>>> {
        const referenceTypeResult = await this.referenceType();
        if (isFailure(referenceTypeResult)) return referenceTypeResult;
        const stocks = await this.stockRepository.find(
            { page: 1, limit: 1000 },
            this.context.user.platformUID
        );
        if (isFailure(stocks)) return stocks;
        const registered = new Set(stocks.data.data.map(({ stock }) => stock.itemUID));

        if (referenceTypeResult.data === StockReferenceType.INVENTORY_ITEM) {
            const items = await this.inventoryItemRepository.find(this.context.user.platformUID, {
                trackStock: true,
                page: 1,
                limit: 1000,
            });
            if (isFailure(items)) return items;
            return ResultFactory.success(
                items.data.data
                    .filter((item) => !registered.has(item.uid))
                    .map((item) => ({
                        uid: item.uid,
                        name: item.name,
                        category: item.category,
                        unit: item.unit,
                        trackStock: item.trackStock,
                        minimumStock: Number(item.minimumStock),
                    }))
            );
        }

        const products = await this.productRepository.find({}, this.context.user.platformUID);
        if (isFailure(products)) return products;
        return ResultFactory.success(
            products.data.data
                .filter((entry) => !registered.has(entry.product.uid))
                .map((entry) => ({
                    uid: entry.product.uid,
                    name: entry.product.name,
                    category: "OTHER",
                    unit: "UNIT",
                    trackStock: true,
                    minimumStock: 0,
                }))
        );
    }

    async update(data: UpdateStockDTO): Promise<Result<UpdateStockResponseDTO>> {
        if (data.quantity !== undefined && (!Number.isFinite(data.quantity) || data.quantity < 0)) {
            return ResultFactory.failure(new PersistenceError("Quantity cannot be negative."));
        }
        const existing = await this.findByUID(data.uid);
        if (isFailure(existing)) return existing;
        const stock = new StockEntity({
            ...existing.data,
            ...data,
            updatedAt: new Date(),
            updatedBy: this.context.user.uid,
        });
        const updated = await this.stockRepository.update(stock);
        if (isFailure(updated)) {
            return ResultFactory.failure(new PersistenceError("Failed to update stock."));
        }
        return ResultMapper.map(updated, StockMapper.toUpdatedResponseDTO);
    }

    async delete(uid: string): Promise<Result<void>> {
        const existing = await this.stockRepository.findByUID(uid, this.context.user.platformUID);
        if (isFailure(existing)) return ResultFactory.failure(new PersistenceError("Failed to fetch stock."));
        if (!existing.data) return ResultFactory.failure(new StockNotFoundError({ uid }));
        if (this.dataSource) {
            const movements = await this.dataSource.getRepository(StockMovementEntity).count({
                where: { platformUID: this.context.user.platformUID, stockUID: uid },
            });
            if (movements > 0) {
                return ResultFactory.failure(new PersistenceError("Stock with movement history cannot be deleted."));
            }
        }
        const deleted = await this.stockRepository.delete(uid);
        if (isFailure(deleted)) return ResultFactory.failure(new PersistenceError("Failed to delete stock."));
        return ResultFactory.ok();
    }
}
