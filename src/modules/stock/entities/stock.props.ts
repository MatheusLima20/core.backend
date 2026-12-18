import { StockReferenceType } from "../enums/stock-reference-type.enum";

export interface StockProps {
    uid?: string;

    platformUID: string;

    itemUID: string;

    referenceType?: StockReferenceType;

    referenceUID?: string;

    quantity: number;

    createdBy: string;

    updatedBy?: string;

    createdAt: Date;

    updatedAt?: Date;
}
