import { LightProgramStageEntity } from "../../../entities/light-program-stage.entity";
import { InMemoryLightProgramStageRepository } from "../../../repositories/implementations/in-memory-light-program-stage.repository";
import { LightProgramStageUsecase } from "../../light-program-stage.usecase";
import { makeLightProgramStageUsecase } from "../factories/light-program-stage-usecase.factory";
import { setupLightProgramStages } from "./light-program-stage.setup";

export class TestBuilder {
    private stages: LightProgramStageEntity[] = [];
    private usecases: LightProgramStageUsecase[] = [];
    private lightProgramStageRepository: InMemoryLightProgramStageRepository =
        new InMemoryLightProgramStageRepository();

    loadStages(...stages: Parameters<typeof setupLightProgramStages>) {
        this.stages = setupLightProgramStages(...stages);

        return this;
    }

    createRepository() {
        this.lightProgramStageRepository = new InMemoryLightProgramStageRepository(this.stages);

        return this;
    }

    createUsecases() {
        this.usecases = [makeLightProgramStageUsecase(this.lightProgramStageRepository).usecase];

        return this;
    }

    build() {
        return {
            stages: this.stages,

            usecases: this.usecases,

            repositories: {
                lightProgramStage: this.lightProgramStageRepository,
            },
        };
    }
}

export function scenario() {
    return new TestBuilder();
}
