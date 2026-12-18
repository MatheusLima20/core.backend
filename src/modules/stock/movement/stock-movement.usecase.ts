import { DataSource } from "typeorm";

import { RequestContext } from "@/shared/context/request-context";
import { PersistenceError } from "@/shared/errors/persistence.error";
import { Result } from "@/shared/result";
import { ResultFactory } from "@/shared/result/result.factory";

import { StockEntity } from "../entities/stock.entity";
import { StockNotFoundError } from "../errors/stock-not-found.error";
import { StockMovementEntity, StockMovementType } from "./stock-movement.entity";

export interface RegisterMovementDTO {
    stockUID: string;
    type: Exclude<StockMovementType, StockMovementType.INITIAL>;
    quantity: number;
    description?: string;
}

export class StockMovementUsecase {
    constructor(
        private readonly context: RequestContext,
        private readonly dataSource: DataSource
    ) {}

    async register(data: RegisterMovementDTO): Promise<Result<StockMovementEntity>> {
        if (!Number.isFinite(data.quantity) || data.quantity < 0) {
            return ResultFactory.failure(new PersistenceError("Quantity cannot be negative."));
        }
        if (data.type === StockMovementType.ADJUSTMENT && !data.description?.trim()) {
            return ResultFactory.failure(new PersistenceError("Adjustment description is required."));
        }

        try {
            return await this.dataSource.transaction(async (manager) => {
                const stockRepository = manager.getRepository(StockEntity);
                const movementRepository = manager.getRepository(StockMovementEntity);
                const stock = await stockRepository.findOne({
                    where: { uid: data.stockUID, platformUID: this.context.user.platformUID },
                    lock: { mode: "pessimistic_write" },
                });

                if (!stock) {
                    return ResultFactory.failure(new StockNotFoundError({ uid: data.stockUID }));
                }

                const previousQuantity = Number(stock.quantity);
                let resultingQuantity = previousQuantity;

                if (data.type === StockMovementType.ENTRY) {
                    resultingQuantity += data.quantity;
                } else if (data.type === StockMovementType.EXIT) {
                    resultingQuantity -= data.quantity;
                    if (resultingQuantity < 0) {
                        return ResultFactory.failure(new PersistenceError("Stock cannot be negative."));
                    }
                } else {
                    resultingQuantity = data.quantity;
                }

                stock.quantity = resultingQuantity;
                stock.updatedAt = new Date();
                stock.updatedBy = this.context.user.uid;
                await stockRepository.save(stock);

                const movement = new StockMovementEntity({
                    platformUID: this.context.user.platformUID,
                    stockUID: stock.uid,
                    type: data.type,
                    quantity: data.quantity,
                    previousQuantity,
                    resultingQuantity,
                    description: data.description,
                    createdBy: this.context.user.uid,
                });
                const saved = await movementRepository.save(movement);

                return ResultFactory.success(saved);
            });
        } catch {
            return ResultFactory.failure(new PersistenceError("Failed to register stock movement."));
        }
    }

    async find(stockUID: string): Promise<Result<StockMovementEntity[]>> {
        const stock = await this.dataSource.getRepository(StockEntity).findOne({
            where: { uid: stockUID, platformUID: this.context.user.platformUID },
        });
        if (!stock) {
            return ResultFactory.failure(new StockNotFoundError({ uid: stockUID }));
        }
        const repository = this.dataSource.getRepository(StockMovementEntity);
        const movements = await repository.find({
            where: { platformUID: this.context.user.platformUID, stockUID },
            order: { createdAt: "DESC" },
        });
        return ResultFactory.success(movements);
    }
}
