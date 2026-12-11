import { PaginationResult } from "@/shared/pagination/pagination.result";
import { Result } from "@/shared/result";
import { ResultFactory } from "@/shared/result/result.factory";
import { SortUtil } from "@/shared/utils/sort/sort.util";
import { StringUtil } from "@/shared/utils/string/string.util";

import { FindLightProgramStagesDTO } from "../../dtos/find-light-program-stages.dto";
import { LightProgramStageEntity } from "../../entities/light-program-stage.entity";
import { ILightProgramStageRepository } from "../light-program-stage-repository.interface";

export class InMemoryLightProgramStageRepository implements ILightProgramStageRepository {
    private stages: LightProgramStageEntity[];

    constructor(stages: LightProgramStageEntity[] = []) {
        this.stages = [...stages];
    }

    async findByUID(uid: string): Promise<Result<LightProgramStageEntity | null>> {
        const stage = this.stages.find((stage) => StringUtil.equals(stage.uid, uid)) ?? null;

        return ResultFactory.success(stage);
    }

    async findByAge(daysOfLife: number): Promise<Result<LightProgramStageEntity | null>> {
        const stage =
            this.stages.find(
                (stage) =>
                    daysOfLife >= stage.dayStart &&
                    (stage.dayEnd === undefined || daysOfLife <= stage.dayEnd)
            ) ?? null;

        return ResultFactory.success(stage);
    }

    async find(
        filters?: FindLightProgramStagesDTO
    ): Promise<Result<PaginationResult<LightProgramStageEntity>>> {
        let stages = [...this.stages];

        if (filters?.weekStart !== undefined) {
            stages = stages.filter((stage) => stage.weekStart >= filters.weekStart!);
        }

        if (filters?.weekEnd !== undefined) {
            stages = stages.filter((stage) => (stage.weekEnd ?? Infinity) <= filters.weekEnd!);
        }

        if (filters?.dayStart !== undefined) {
            stages = stages.filter((stage) => stage.dayStart >= filters.dayStart!);
        }

        if (filters?.dayEnd !== undefined) {
            stages = stages.filter((stage) => (stage.dayEnd ?? Infinity) <= filters.dayEnd!);
        }

        if (filters?.orderBy) {
            stages = SortUtil.sort({
                items: stages,
                orderBy: filters?.orderBy ?? "dayStart",
                order: filters?.order ?? "asc",
            });
        }

        const page = filters?.page ?? 1;
        const limit = filters?.limit ?? 10;

        const total = stages.length;
        const totalPages = Math.ceil(total / limit);

        const start = (page - 1) * limit;
        const paginatedStages = stages.slice(start, start + limit);

        return ResultFactory.success({
            data: paginatedStages,
            page,
            limit,
            total,
            totalPages,
        });
    }
}
