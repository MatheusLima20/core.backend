import { PaginationResult } from "@/shared/pagination/pagination.result";
import { Result } from "@/shared/result";
import { ResultFactory } from "@/shared/result/result.factory";
import { isFailure } from "@/shared/result/result.guard";
import { ResultMapper } from "@/shared/result/result.mapper";

import { FindLightProgramStagesDTO } from "../dtos/find-light-program-stages.dto";
import { ResponseLightProgramStageDTO } from "../dtos/light-program-stage-response.dto";
import { LightProgramStageMapper } from "../mappers/light-program-stage.mapper";
import { ILightProgramStageRepository } from "../repositories/light-program-stage-repository.interface";

export class LightProgramStageUsecase {
    constructor(private readonly lightProgramStageRepository: ILightProgramStageRepository) {}

    async findByUID(uid: string): Promise<Result<ResponseLightProgramStageDTO | null>> {
        const result = await this.lightProgramStageRepository.findByUID(uid);

        if (isFailure(result)) {
            return ResultFactory.success(null);
        }

        const stage = result.data;

        if (!stage) {
            return ResultFactory.success(null);
        }

        return ResultMapper.map(
            ResultFactory.success(stage),
            LightProgramStageMapper.toResponseDTO
        );
    }

    async findByAge(daysOfLife: number): Promise<Result<ResponseLightProgramStageDTO | null>> {
        const result = await this.lightProgramStageRepository.findByAge(daysOfLife);

        if (isFailure(result)) {
            return ResultFactory.failure(result.error);
        }

        if (!result.data) {
            return ResultFactory.success(null);
        }

        return ResultMapper.map(
            ResultFactory.success(result.data),
            LightProgramStageMapper.toResponseDTO
        );
    }

    async find(
        filters?: FindLightProgramStagesDTO
    ): Promise<Result<PaginationResult<ResponseLightProgramStageDTO>>> {
        const result = await this.lightProgramStageRepository.find(filters);

        if (isFailure(result)) {
            return ResultFactory.failure(result.error);
        }

        return ResultFactory.success({
            ...result.data,
            data: LightProgramStageMapper.toResponseDTOList(result.data.data),
        });
    }
}
