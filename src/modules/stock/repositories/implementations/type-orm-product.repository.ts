import { Repository } from "typeorm";

import { InventoryItemEntity } from "@/modules/farmora/inventory/entities/inventory-item.entity";
import { ProductEntity } from "@/modules/product/entities/product.entity";
import { PaginationResult } from "@/shared/pagination/pagination.result";
import { Result } from "@/shared/result";
import { ResultFactory } from "@/shared/result/result.factory";

import { FindStocksDTO } from "../../dtos/find-stocks.dto";
import { StockEntity } from "../../entities/stock.entity";
import { StockReferenceType } from "../../enums/stock-reference-type.enum";
import { StockWithItem } from "../../types/stock-with-item";
import { IStockRepository } from "../stock-repository.interface";

export class TypeORMStockRepository implements IStockRepository {
    constructor(private readonly stockRepository: Repository<StockEntity>) {}

    async findByUID(uid: string, platformUID?: string): Promise<Result<StockEntity | null>> {
        const query = this.stockRepository.createQueryBuilder("stock").where("stock.uid = :uid", { uid });
        if (platformUID) {
            query.andWhere("stock.platformUID = :platformUID", { platformUID });
        }
        return ResultFactory.success(await query.getOne());
    }

    async find(
        filters?: FindStocksDTO,
        platformUID?: string
    ): Promise<Result<PaginationResult<StockWithItem>>> {
        const page = filters?.page ?? 1;
        const limit = filters?.limit ?? 10;
        const query = this.stockRepository
            .createQueryBuilder("stock")
            .leftJoin(
                ProductEntity,
                "product",
                "product.uid = stock.itemUID AND product.platformUID = stock.platformUID"
            )
            .leftJoin(
                InventoryItemEntity,
                "inventory",
                "inventory.uid = stock.itemUID AND inventory.platformUID = stock.platformUID"
            )
            .select([
                "stock.uid AS stock_uid",
                "stock.platformUID AS stock_platform_uid",
                "stock.itemUID AS stock_item_uid",
                "stock.referenceType AS stock_reference_type",
                "stock.referenceUID AS stock_reference_uid",
                "stock.quantity AS stock_quantity",
                "stock.createdBy AS stock_created_by",
                "stock.updatedBy AS stock_updated_by",
                "stock.createdAt AS stock_created_at",
                "stock.updatedAt AS stock_updated_at",
                "product.uid AS product_uid",
                "product.name AS product_name",
                "product.description AS product_description",
                "inventory.uid AS inventory_uid",
                "inventory.name AS inventory_name",
                "inventory.category AS inventory_category",
                "inventory.unit AS inventory_unit",
                "inventory.description AS inventory_description",
                "inventory.trackStock AS inventory_track_stock",
                "inventory.minimumStock AS inventory_minimum_stock",
            ]);

        if (platformUID) {
            query.andWhere("stock.platformUID = :platformUID", { platformUID });
        }
        if (filters?.itemUID) {
            query.andWhere("stock.itemUID = :itemUID", { itemUID: filters.itemUID });
        }
        if (filters?.orderBy) {
            query.orderBy(`stock.${filters.orderBy}`, filters.order?.toUpperCase() === "DESC" ? "DESC" : "ASC");
        }

        const total = await query.getCount();
        query.skip((page - 1) * limit).take(limit);
        const rows = await query.getRawMany();
        const data: StockWithItem[] = rows.map((row) => {
            const stock = new StockEntity({
                uid: row.stock_uid,
                platformUID: row.stock_platform_uid,
                itemUID: row.stock_item_uid,
                referenceType: row.stock_reference_type as StockReferenceType | undefined,
                referenceUID: row.stock_reference_uid,
                quantity: Number(row.stock_quantity),
                createdBy: row.stock_created_by,
                updatedBy: row.stock_updated_by,
                createdAt: row.stock_created_at,
                updatedAt: row.stock_updated_at,
            });
            const explicitType = stock.referenceType;
            const inventoryMatched = Boolean(row.inventory_uid);
            const productMatched = Boolean(row.product_uid);
            const referenceType =
                explicitType ??
                (!inventoryMatched && productMatched
                    ? StockReferenceType.PRODUCT
                    : inventoryMatched && !productMatched
                      ? StockReferenceType.INVENTORY_ITEM
                      : null);

            if (!referenceType) {
                return {
                    stock,
                    referenceType: null,
                    item: null,
                };
            }

            if (
                referenceType === StockReferenceType.INVENTORY_ITEM &&
                inventoryMatched
            ) {
                return {
                    stock,
                    referenceType,
                    item: {
                        uid: row.inventory_uid,
                        name: row.inventory_name,
                        description: row.inventory_description,
                        category: row.inventory_category,
                        unit: row.inventory_unit,
                        minimumStock: Number(row.inventory_minimum_stock),
                        trackStock: row.inventory_track_stock === true || row.inventory_track_stock === "t",
                    },
                };
            }

            if (referenceType === StockReferenceType.PRODUCT && productMatched) {
                return {
                    stock,
                    referenceType,
                    item: {
                        uid: row.product_uid,
                        name: row.product_name,
                        description: row.product_description,
                        category: "OTHER",
                        unit: "UNIT",
                        minimumStock: 0,
                        trackStock: true,
                    },
                };
            }

            return {
                stock,
                referenceType: null,
                item: null,
            };
        });

        return ResultFactory.success({ data, page, limit, total, totalPages: Math.ceil(total / limit) });
    }

    async register(stock: StockEntity): Promise<Result<StockEntity>> {
        return ResultFactory.success(await this.stockRepository.save(stock));
    }

    async update(stock: StockEntity): Promise<Result<StockEntity>> {
        return ResultFactory.success(await this.stockRepository.save(stock));
    }

    async delete(uid: string): Promise<Result<void>> {
        await this.stockRepository.delete(uid);
        return ResultFactory.ok();
    }
}
