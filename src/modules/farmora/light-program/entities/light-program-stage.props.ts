export interface LightProgramStageProps {
    uid?: string;

    weekStart: number;
    weekEnd?: number;

    dayStart: number;
    dayEnd?: number;

    luxMin: number;
    luxMax: number;

    lightHours: number;

    createdAt: Date;
    updatedAt: Date;
}
