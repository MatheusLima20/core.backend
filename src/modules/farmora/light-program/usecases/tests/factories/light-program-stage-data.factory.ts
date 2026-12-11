import { LightProgramStageEntity } from "../../../entities/light-program-stage.entity";

export type LightProgramStageData = Omit<
    LightProgramStageEntity,
    "createdAt" | "updatedAt" | "prefix"
>;

export const firstDaysStage: LightProgramStageData = {
    uid: "lps-first-days",
    weekStart: 0,
    weekEnd: 0,
    dayStart: 0,
    dayEnd: 3,
    luxMin: 30,
    luxMax: 50,
    lightHours: 22,
};

export const firstWeekStage: LightProgramStageData = {
    uid: "lps-first-week",
    weekStart: 1,
    weekEnd: 1,
    dayStart: 4,
    dayEnd: 7,
    luxMin: 30,
    luxMax: 50,
    lightHours: 21,
};

export const growingStage: LightProgramStageData = {
    uid: "lps-growing",
    weekStart: 8,
    weekEnd: 15,
    dayStart: 50,
    dayEnd: 105,
    luxMin: 10,
    luxMax: 10,
    lightHours: 9,
};

export const layingStage: LightProgramStageData = {
    uid: "lps-laying",
    weekStart: 19,
    dayStart: 127,
    luxMin: 15,
    luxMax: 15,
    lightHours: 15,
};

export function makeLightProgramStage(
    data?: Partial<LightProgramStageData>
): LightProgramStageData {
    return {
        ...firstDaysStage,
        ...data,
    };
}
