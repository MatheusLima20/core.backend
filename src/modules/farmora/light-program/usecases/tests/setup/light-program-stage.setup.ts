import { LightProgramStageEntity } from "../../../entities/light-program-stage.entity";
import { LightProgramStageData } from "../factories/light-program-stage-data.factory";

export function setupLightProgramStages(...stages: LightProgramStageData[]) {
    return stages.map((stage) => makeLightProgramStageEntity(stage));
}

export function setupLightProgramStage(stage: LightProgramStageData) {
    return makeLightProgramStageEntity(stage);
}

function makeLightProgramStageEntity(data: LightProgramStageData): LightProgramStageEntity {
    const now = new Date();

    return new LightProgramStageEntity({
        ...data,
        createdAt: now,
        updatedAt: now,
    });
}
