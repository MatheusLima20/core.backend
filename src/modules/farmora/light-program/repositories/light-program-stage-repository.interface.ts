import { PaginationResult } from "@/shared/pagination/pagination.result";
import { Result } from "@/shared/result";

import { FindLightProgramStagesDTO } from "../dtos/find-light-program-stages.dto";
import { LightProgramStageEntity } from "../entities/light-program-stage.entity";

export interface ILightProgramStageRepository {
    findByUID(uid: string): Promise<Result<LightProgramStageEntity | null>>;

    findByAge(daysOfLife: number): Promise<Result<LightProgramStageEntity | null>>;

    find(
        filters?: FindLightProgramStagesDTO
    ): Promise<Result<PaginationResult<LightProgramStageEntity>>>;

    register(stage: LightProgramStageEntity): Promise<Result<LightProgramStageEntity>>;

    update(stage: LightProgramStageEntity): Promise<Result<LightProgramStageEntity>>;

    delete(uid: string): Promise<Result<void>>;
}
