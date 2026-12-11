import { expectSuccess } from "@/shared/tests/result.helper";

import { LightProgramStageUsecase } from "../light-program-stage.usecase";
import { firstDaysStage } from "./factories/light-program-stage-data.factory";
import { setupLightProgramStage } from "./setup/light-program-stage.setup";
import { scenario } from "./setup/light-program-stage-test-builder";

describe("LightProgramStageUsecase - findByUID", () => {
    let usecase!: LightProgramStageUsecase;

    beforeEach(async () => {
        ({
            usecases: [usecase],
        } = scenario().loadStages().createRepository().createUsecases().build());
    });

    test("Should find a light program stage by uid", async () => {
        const stage = setupLightProgramStage(firstDaysStage);

        const { usecases } = scenario()
            .loadStages(firstDaysStage)
            .createRepository()
            .createUsecases()
            .build();

        usecase = usecases[0];

        const found = expectSuccess(await usecase.findByUID(stage.uid));

        expect(found).toMatchObject({
            uid: expect.any(String),
            weekStart: firstDaysStage.weekStart,
            weekEnd: firstDaysStage.weekEnd,
            dayStart: firstDaysStage.dayStart,
            dayEnd: firstDaysStage.dayEnd,
            luxMin: firstDaysStage.luxMin,
            luxMax: firstDaysStage.luxMax,
            lightHours: firstDaysStage.lightHours,
            createdAt: expect.any(Date),
            updatedAt: expect.any(Date),
        });
    });

    test("Should return null when uid does not exist", async () => {
        const found = expectSuccess(await usecase.findByUID("invalid-uid"));

        expect(found).toBeNull();
    });

    test("Should return all persisted stage data", async () => {
        const { usecases, stages } = scenario()
            .loadStages(firstDaysStage)
            .createRepository()
            .createUsecases()
            .build();

        usecase = usecases[0];

        const stage = stages[0];

        const found = expectSuccess(await usecase.findByUID(stage.uid));

        expect(found).toEqual(
            expect.objectContaining({
                uid: stage.uid,
                weekStart: firstDaysStage.weekStart,
                weekEnd: firstDaysStage.weekEnd,
                dayStart: firstDaysStage.dayStart,
                dayEnd: firstDaysStage.dayEnd,
                luxMin: firstDaysStage.luxMin,
                luxMax: firstDaysStage.luxMax,
                lightHours: firstDaysStage.lightHours,
                createdAt: expect.any(Date),
                updatedAt: expect.any(Date),
            })
        );
    });
});
