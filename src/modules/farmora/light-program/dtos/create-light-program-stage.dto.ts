import { LightProgramStageEntity } from "../entities/light-program-stage.entity";

export type CreateLightProgramStageDTO = Pick<
    LightProgramStageEntity,
    "weekStart" | "weekEnd" | "dayStart" | "dayEnd" | "luxMin" | "luxMax" | "lightHours"
> &
    Partial<Pick<LightProgramStageEntity, "createdAt">>;

export type CreateLightProgramStageResponseDTO = Pick<
    LightProgramStageEntity,
    | "uid"
    | "weekStart"
    | "weekEnd"
    | "dayStart"
    | "dayEnd"
    | "luxMin"
    | "luxMax"
    | "lightHours"
    | "createdAt"
>;
