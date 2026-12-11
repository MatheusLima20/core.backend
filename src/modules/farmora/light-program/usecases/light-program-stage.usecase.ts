import { PersistenceError } from "@/shared/errors/persistence.error";
import { PaginationResult } from "@/shared/pagination/pagination.result";
import { Result } from "@/shared/result";
import { ResultFactory } from "@/shared/result/result.factory";
import { isFailure } from "@/shared/result/result.guard";
import { ResultMapper } from "@/shared/result/result.mapper";

import {
    CreateLightProgramStageDTO,
    CreateLightProgramStageResponseDTO,
} from "../dtos/create-light-program-stage.dto";
import { FindLightProgramStagesDTO } from "../dtos/find-light-program-stages.dto";
import { ResponseLightProgramStageDTO } from "../dtos/light-program-stage-response.dto";
import {
    UpdateLightProgramStageDTO,
    UpdateLightProgramStageResponseDTO,
} from "../dtos/update-light-program-stage.dto";
import { LightProgramStageEntity } from "../entities/light-program-stage.entity";
import { LightProgramStageNotFoundError } from "../errors/light-program-stage-not-found.error";
import { LightProgramStageMapper } from "../mappers/light-program-stage.mapper";
import { ILightProgramStageRepository } from "../repositories/light-program-stage-repository.interface";

export class LightProgramStageUsecase {
    constructor(private readonly lightProgramStageRepository: ILightProgramStageRepository) {}

    async create(
        data: CreateLightProgramStageDTO
    ): Promise<Result<CreateLightProgramStageResponseDTO>> {
        const stage = new LightProgramStageEntity({
            ...data,

            createdAt: data.createdAt ?? new Date(),
            updatedAt: new Date(),
        });

        const created = await this.lightProgramStageRepository.register(stage);

        if (isFailure(created)) {
            return ResultFactory.failure(
                new PersistenceError("Failed to create light program stage.")
            );
        }

        return ResultMapper.map(created, LightProgramStageMapper.toCreateResponseDTO);
    }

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

    async update(
        data: UpdateLightProgramStageDTO
    ): Promise<Result<UpdateLightProgramStageResponseDTO>> {
        const existing = await this.findByUID(data.uid);

        if (isFailure(existing)) {
            return existing;
        }

        if (!existing.data) {
            return ResultFactory.failure(new LightProgramStageNotFoundError({ uid: data.uid }));
        }

        const stage = new LightProgramStageEntity({
            ...existing.data,
            ...data,

            updatedAt: new Date(),
        });

        const updated = await this.lightProgramStageRepository.update(stage);

        if (isFailure(updated)) {
            return ResultFactory.failure(
                new PersistenceError("Failed to update light program stage.")
            );
        }

        return ResultMapper.map(updated, LightProgramStageMapper.toUpdatedResponseDTO);
    }

    async delete(uid: string): Promise<Result<void>> {
        const existing = await this.findByUID(uid);

        if (isFailure(existing)) {
            return existing;
        }

        if (!existing.data) {
            return ResultFactory.failure(new LightProgramStageNotFoundError({ uid }));
        }

        const deleted = await this.lightProgramStageRepository.delete(uid);

        if (isFailure(deleted)) {
            return ResultFactory.failure(
                new PersistenceError("Failed to delete light program stage.")
            );
        }

        return ResultFactory.ok();
    }
}
