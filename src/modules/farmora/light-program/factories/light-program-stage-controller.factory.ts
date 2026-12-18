import { dataSource } from "@/services/database/database";

import { LightProgramStageController } from "../controllers/light-program-stage.controller";
import { LightProgramStageEntity } from "../entities/light-program-stage.entity";
import { TypeORMLightProgramStageRepository } from "../repositories/implementations/typeorm-light-program-stage.repository";
import { LightProgramStageUsecase } from "../usecases/light-program-stage.usecase";

export function makeLightProgramStageController() {
    const repository = new TypeORMLightProgramStageRepository(
        dataSource.getRepository(LightProgramStageEntity)
    );

    const usecase = new LightProgramStageUsecase(repository);

    return new LightProgramStageController(usecase);
}
