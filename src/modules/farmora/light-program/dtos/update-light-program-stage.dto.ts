import { LightProgramStageEntity } from "../entities/light-program-stage.entity";

export type UpdateLightProgramStageDTO = Pick<LightProgramStageEntity, "uid"> &
    Partial<
        Pick<
            LightProgramStageEntity,
            "weekStart" | "weekEnd" | "dayStart" | "dayEnd" | "luxMin" | "luxMax" | "lightHours"
        >
    >;

export type UpdateLightProgramStageResponseDTO = Pick<
    LightProgramStageEntity,
    | "uid"
    | "weekStart"
    | "weekEnd"
    | "dayStart"
    | "dayEnd"
    | "luxMin"
    | "luxMax"
    | "lightHours"
    | "updatedAt"
>;
