import { Repository } from "typeorm";

import { Result } from "@/shared/result";
import { ResultFactory } from "@/shared/result/result.factory";

import { StockMovementEntity } from "./stock-movement.entity";

export class StockMovementRepository {
    constructor(private readonly repository: Repository<StockMovementEntity>) {}

    async register(movement: StockMovementEntity): Promise<Result<StockMovementEntity>> {
        return ResultFactory.success(await this.repository.save(movement));
    }

    async findByStock(platformUID: string, stockUID: string): Promise<Result<StockMovementEntity[]>> {
        return ResultFactory.success(
            await this.repository.find({
                where: { platformUID, stockUID },
                order: { createdAt: "DESC" },
            })
        );
    }
}
