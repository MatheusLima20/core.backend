import { Repository } from "typeorm";

import { PaginationResult } from "@/shared/pagination/pagination.result";
import { Result } from "@/shared/result";
import { ResultFactory } from "@/shared/result/result.factory";

import { FindLightProgramStagesDTO } from "../../dtos/find-light-program-stages.dto";
import { LightProgramStageEntity } from "../../entities/light-program-stage.entity";
import { ILightProgramStageRepository } from "../light-program-stage-repository.interface";

export class TypeORMLightProgramStageRepository implements ILightProgramStageRepository {
    constructor(
        private readonly lightProgramStageRepository: Repository<LightProgramStageEntity>
    ) {}

    async findByUID(uid: string): Promise<Result<LightProgramStageEntity | null>> {
        const stage = await this.lightProgramStageRepository.findOne({
            where: { uid },
        });

        return ResultFactory.success(stage);
    }

    async findByAge(daysOfLife: number): Promise<Result<LightProgramStageEntity | null>> {
        const stage = await this.lightProgramStageRepository
            .createQueryBuilder("stage")
            .where("stage.dayStart <= :daysOfLife", { daysOfLife })
            .andWhere("(stage.dayEnd IS NULL OR stage.dayEnd >= :daysOfLife)", {
                daysOfLife,
            })
            .getOne();

        return ResultFactory.success(stage);
    }

    async find(
        filters?: FindLightProgramStagesDTO
    ): Promise<Result<PaginationResult<LightProgramStageEntity>>> {
        const page = filters?.page ?? 1;
        const limit = filters?.limit ?? 10;

        const query = this.lightProgramStageRepository.createQueryBuilder("stage");

        if (filters?.weekStart !== undefined) {
            query.andWhere("stage.weekStart >= :weekStart", {
                weekStart: filters.weekStart,
            });
        }

        if (filters?.weekEnd !== undefined) {
            query.andWhere("(stage.weekEnd IS NULL OR stage.weekEnd <= :weekEnd)", {
                weekEnd: filters.weekEnd,
            });
        }

        if (filters?.dayStart !== undefined) {
            query.andWhere("stage.dayStart >= :dayStart", {
                dayStart: filters.dayStart,
            });
        }

        if (filters?.dayEnd !== undefined) {
            query.andWhere("(stage.dayEnd IS NULL OR stage.dayEnd <= :dayEnd)", {
                dayEnd: filters.dayEnd,
            });
        }

        if (filters?.orderBy) {
            query.orderBy(
                `stage.${filters.orderBy}`,
                filters.order?.toUpperCase() === "DESC" ? "DESC" : "ASC"
            );
        } else {
            query.orderBy("stage.dayStart", "ASC");
        }

        const total = await query.getCount();

        const data = await query
            .skip((page - 1) * limit)
            .take(limit)
            .getMany();

        return ResultFactory.success({
            data,
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit),
        });
    }

    async register(stage: LightProgramStageEntity): Promise<Result<LightProgramStageEntity>> {
        const savedStage = await this.lightProgramStageRepository.save(stage);

        return ResultFactory.success(savedStage);
    }

    async update(stage: LightProgramStageEntity): Promise<Result<LightProgramStageEntity>> {
        const savedStage = await this.lightProgramStageRepository.save(stage);

        return ResultFactory.success(savedStage);
    }

    async delete(uid: string): Promise<Result<void>> {
        await this.lightProgramStageRepository.delete(uid);

        return ResultFactory.ok();
    }
}
