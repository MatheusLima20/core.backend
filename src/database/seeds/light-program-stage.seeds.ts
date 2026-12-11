import { DataSource } from "typeorm";

import { LightProgramStageEntity } from "@/modules/farmora/light-program/entities/light-program-stage.entity";

export async function seedLightProgramStage(dataSource: DataSource): Promise<void> {
    const lightProgramStageRepository = dataSource.getRepository(LightProgramStageEntity);

    const lightProgramStages = lightProgramStageRepository.create([
        {
            weekStart: 0,
            weekEnd: 0,
            dayStart: 0,
            dayEnd: 3,
            luxMin: 30,
            luxMax: 50,
            lightHours: 22,
        },
        {
            weekStart: 1,
            weekEnd: 1,
            dayStart: 4,
            dayEnd: 7,
            luxMin: 30,
            luxMax: 50,
            lightHours: 21,
        },
        {
            weekStart: 2,
            weekEnd: 2,
            dayStart: 8,
            dayEnd: 14,
            luxMin: 25,
            luxMax: 25,
            lightHours: 19,
        },
        {
            weekStart: 3,
            weekEnd: 3,
            dayStart: 15,
            dayEnd: 21,
            luxMin: 25,
            luxMax: 25,
            lightHours: 17.5,
        },
        {
            weekStart: 4,
            weekEnd: 4,
            dayStart: 22,
            dayEnd: 28,
            luxMin: 25,
            luxMax: 25,
            lightHours: 16,
        },
        {
            weekStart: 5,
            weekEnd: 5,
            dayStart: 29,
            dayEnd: 35,
            luxMin: 10,
            luxMax: 10,
            lightHours: 14.5,
        },
        {
            weekStart: 6,
            weekEnd: 6,
            dayStart: 36,
            dayEnd: 42,
            luxMin: 10,
            luxMax: 10,
            lightHours: 13,
        },
        {
            weekStart: 7,
            weekEnd: 7,
            dayStart: 43,
            dayEnd: 49,
            luxMin: 10,
            luxMax: 10,
            lightHours: 11,
        },
        {
            weekStart: 8,
            weekEnd: 15,
            dayStart: 50,
            dayEnd: 105,
            luxMin: 10,
            luxMax: 10,
            lightHours: 9,
        },
        {
            weekStart: 16,
            weekEnd: 16,
            dayStart: 106,
            dayEnd: 112,
            luxMin: 10,
            luxMax: 10,
            lightHours: 11,
        },
        {
            weekStart: 17,
            weekEnd: 17,
            dayStart: 113,
            dayEnd: 119,
            luxMin: 15,
            luxMax: 15,
            lightHours: 12,
        },
        {
            weekStart: 18,
            weekEnd: 18,
            dayStart: 120,
            dayEnd: 126,
            luxMin: 15,
            luxMax: 15,
            lightHours: 13,
        },
        {
            weekStart: 19,
            dayEnd: undefined,
            weekEnd: undefined,
            dayStart: 127,
            luxMin: 15,
            luxMax: 15,
            lightHours: 15,
        },
    ]);

    await lightProgramStageRepository.upsert(lightProgramStages, ["uid"]);
}
