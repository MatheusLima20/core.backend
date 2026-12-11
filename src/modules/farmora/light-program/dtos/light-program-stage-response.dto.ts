import { LightProgramStageEntity } from "../entities/light-program-stage.entity";

export type ResponseLightProgramStageDTO = Pick<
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
    | "updatedAt"
>;
