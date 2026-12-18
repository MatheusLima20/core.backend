import { StockEntity } from "../entities/stock.entity";
import { StockReferenceType } from "../enums/stock-reference-type.enum";

export interface StockReferenceItem {
    uid: string;
    name: string;
    description?: string;
    category: string;
    unit: string;
    minimumStock: number;
    trackStock?: boolean;
}

export interface StockWithItem {
    stock: StockEntity;
    item: StockReferenceItem | null;
    referenceType: StockReferenceType | null;
}
