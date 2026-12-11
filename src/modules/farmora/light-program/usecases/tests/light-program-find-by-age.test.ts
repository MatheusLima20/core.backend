import { expectSuccess } from "@/shared/tests/result.helper";

import { LightProgramStageUsecase } from "../light-program-stage.usecase";
import {
    firstDaysStage,
    firstWeekStage,
    growingStage,
    layingStage,
} from "./factories/light-program-stage-data.factory";
import { scenario } from "./setup/light-program-stage-test-builder";

describe("LightProgramStageUsecase - findByAge", () => {
    let usecase!: LightProgramStageUsecase;

    beforeEach(() => {
        ({
            usecases: [usecase],
        } = scenario()
            .loadStages(firstDaysStage, firstWeekStage, growingStage, layingStage)
            .createRepository()
            .createUsecases()
            .build());
    });

    test("Should find the first stage for day 0", async () => {
        const stage = expectSuccess(await usecase.findByAge(0));

        expect(stage?.dayStart).toBe(0);
        expect(stage?.dayEnd).toBe(3);
    });

    test("Should find the first stage for day 3", async () => {
        const stage = expectSuccess(await usecase.findByAge(3));

        expect(stage?.dayStart).toBe(0);
        expect(stage?.dayEnd).toBe(3);
    });

    test("Should find the second stage for day 4", async () => {
        const stage = expectSuccess(await usecase.findByAge(4));

        expect(stage?.dayStart).toBe(4);
        expect(stage?.dayEnd).toBe(7);
    });

    test("Should find the growing stage for day 50", async () => {
        const stage = expectSuccess(await usecase.findByAge(50));

        expect(stage?.dayStart).toBe(50);
        expect(stage?.dayEnd).toBe(105);
    });

    test("Should find the growing stage for day 105", async () => {
        const stage = expectSuccess(await usecase.findByAge(105));

        expect(stage?.dayStart).toBe(50);
        expect(stage?.dayEnd).toBe(105);
    });

    test("Should find the laying stage for day 127", async () => {
        const stage = expectSuccess(await usecase.findByAge(127));

        expect(stage?.dayStart).toBe(127);
        expect(stage?.dayEnd).toBeUndefined();
    });

    test("Should find the laying stage for an age greater than 127 days", async () => {
        const stage = expectSuccess(await usecase.findByAge(200));

        expect(stage?.dayStart).toBe(127);
        expect(stage?.dayEnd).toBeUndefined();
    });

    test("Should return null when no stage matches the age", async () => {
        const {
            usecases: [emptyUsecase],
        } = scenario().loadStages().createRepository().createUsecases().build();

        const stage = expectSuccess(await emptyUsecase.findByAge(10));

        expect(stage).toBeNull();
    });
});
