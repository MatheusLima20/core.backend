import { VaccinationStatus } from "../enums/vaccination.enum";

export interface VaccinationProps {
    uid?: string;

    platformUID?: string;

    flockUID: string;

    itemUID: string;

    protocolUID?: string;
    ageDays?: number;
    applicationRoute?: string;

    applicationDate: Date;

    status: VaccinationStatus;

    dose?: string;

    batch?: string;

    nextDoseDate?: Date;

    notes?: string;

    createdBy?: string;
    updatedBy?: string;

    createdAt: Date;
    updatedAt: Date;
}
