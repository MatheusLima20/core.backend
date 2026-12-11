import { expectSuccess } from "@/shared/tests/result.helper";

import { LightProgramStageUsecase } from "../light-program-stage.usecase";
import {
    firstDaysStage,
    firstWeekStage,
    growingStage,
    layingStage,
} from "./factories/light-program-stage-data.factory";
import { scenario } from "./setup/light-program-stage-test-builder";

describe("LightProgramStageUsecase - find", () => {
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

    test("Should find all light program stages", async () => {
        const stages = expectSuccess(await usecase.find());

        expect(stages.data).toHaveLength(4);
    });

    test("Should return empty list when there are no stages", async () => {
        const {
            usecases: [emptyUsecase],
        } = scenario().loadStages().createRepository().createUsecases().build();

        const stages = expectSuccess(await emptyUsecase.find());

        expect(stages.data).toEqual([]);
    });

    test("Should filter stages by weekStart", async () => {
        const stages = expectSuccess(await usecase.find({ weekStart: 8 }));

        expect(stages.data).toHaveLength(2);
        expect(stages.data.map((stage) => stage.weekStart)).toEqual([8, 19]);
    });

    test("Should filter stages by weekEnd", async () => {
        const stages = expectSuccess(await usecase.find({ weekEnd: 15 }));

        expect(stages.data).toHaveLength(3);
        expect(stages.data.map((stage) => stage.weekEnd)).toEqual([0, 1, 15]);
    });

    test("Should filter stages by dayStart", async () => {
        const stages = expectSuccess(await usecase.find({ dayStart: 50 }));

        expect(stages.data).toHaveLength(2);
        expect(stages.data.map((stage) => stage.dayStart)).toEqual([50, 127]);
    });

    test("Should filter stages by dayEnd", async () => {
        const stages = expectSuccess(await usecase.find({ dayEnd: 7 }));

        expect(stages.data).toHaveLength(2);
        expect(stages.data.map((stage) => stage.dayEnd)).toEqual([3, 7]);
    });

    test("Should return empty when filters match nothing", async () => {
        const stages = expectSuccess(await usecase.find({ weekStart: 99 }));

        expect(stages.data).toEqual([]);
    });

    test("Should order stages by dayStart ascending", async () => {
        const stages = expectSuccess(
            await usecase.find({
                orderBy: "dayStart",
                order: "asc",
            })
        );

        expect(stages.data.map((stage) => stage.dayStart)).toEqual([0, 4, 50, 127]);
    });

    test("Should order stages by dayStart descending", async () => {
        const stages = expectSuccess(
            await usecase.find({
                orderBy: "dayStart",
                order: "desc",
            })
        );

        expect(stages.data.map((stage) => stage.dayStart)).toEqual([127, 50, 4, 0]);
    });

    test("Should return first page", async () => {
        const stages = expectSuccess(
            await usecase.find({
                page: 1,
                limit: 2,
                orderBy: "dayStart",
                order: "asc",
            })
        );

        expect(stages.data).toHaveLength(2);
        expect(stages.data.map((stage) => stage.dayStart)).toEqual([0, 4]);
    });

    test("Should return second page", async () => {
        const stages = expectSuccess(
            await usecase.find({
                page: 2,
                limit: 2,
                orderBy: "dayStart",
                order: "asc",
            })
        );

        expect(stages.data).toHaveLength(2);
        expect(stages.data.map((stage) => stage.dayStart)).toEqual([50, 127]);
    });

    test("Should filter, order and paginate stages", async () => {
        const stages = expectSuccess(
            await usecase.find({
                dayStart: 4,
                orderBy: "dayStart",
                order: "desc",
                page: 1,
                limit: 2,
            })
        );

        expect(stages.data.map((stage) => stage.dayStart)).toEqual([127, 50]);
    });
});
