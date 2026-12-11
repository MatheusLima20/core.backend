import { LightProgramStageEntity } from "../entities/light-program-stage.entity";

export interface FindLightProgramStagesDTO {
    weekStart?: number;
    weekEnd?: number;

    dayStart?: number;
    dayEnd?: number;

    page?: number;
    limit?: number;

    orderBy?: keyof Pick<
        LightProgramStageEntity,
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

    order?: "asc" | "desc";
}
