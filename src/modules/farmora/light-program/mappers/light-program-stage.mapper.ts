import { CreateLightProgramStageResponseDTO } from "../dtos/create-light-program-stage.dto";
import { ResponseLightProgramStageDTO } from "../dtos/light-program-stage-response.dto";
import { UpdateLightProgramStageResponseDTO } from "../dtos/update-light-program-stage.dto";
import { LightProgramStageEntity } from "../entities/light-program-stage.entity";

export const LightProgramStageMapper = {
    toResponseDTO: (stage: LightProgramStageEntity): ResponseLightProgramStageDTO => {
        return {
            uid: stage.uid,
            weekStart: stage.weekStart,
            weekEnd: stage.weekEnd,
            dayStart: stage.dayStart,
            dayEnd: stage.dayEnd,
            luxMin: stage.luxMin,
            luxMax: stage.luxMax,
            lightHours: stage.lightHours,
            createdAt: stage.createdAt,
            updatedAt: stage.updatedAt,
        };
    },

    toResponseDTOList: (stages: LightProgramStageEntity[]): ResponseLightProgramStageDTO[] => {
        return stages.map(LightProgramStageMapper.toResponseDTO);
    },

    toCreateResponseDTO: (stage: LightProgramStageEntity): CreateLightProgramStageResponseDTO => {
        return {
            uid: stage.uid,
            weekStart: stage.weekStart,
            weekEnd: stage.weekEnd,
            dayStart: stage.dayStart,
            dayEnd: stage.dayEnd,
            luxMin: stage.luxMin,
            luxMax: stage.luxMax,
            lightHours: stage.lightHours,
            createdAt: stage.createdAt,
        };
    },

    toUpdatedResponseDTO: (stage: LightProgramStageEntity): UpdateLightProgramStageResponseDTO => {
        return {
            uid: stage.uid,
            weekStart: stage.weekStart,
            weekEnd: stage.weekEnd,
            dayStart: stage.dayStart,
            dayEnd: stage.dayEnd,
            luxMin: stage.luxMin,
            luxMax: stage.luxMax,
            lightHours: stage.lightHours,
            updatedAt: stage.updatedAt,
        };
    },
};
