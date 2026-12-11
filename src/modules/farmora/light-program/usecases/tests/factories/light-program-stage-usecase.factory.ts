import { InMemoryLightProgramStageRepository } from "../../../repositories/implementations/in-memory-light-program-stage.repository";
import { LightProgramStageUsecase } from "../../light-program-stage.usecase";

export function makeLightProgramStageUsecase(
    lightProgramStageRepository: InMemoryLightProgramStageRepository
) {
    return {
        usecase: new LightProgramStageUsecase(lightProgramStageRepository),
    };
}
