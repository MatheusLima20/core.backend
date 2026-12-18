import { StockEntity } from "../entities/stock.entity";
import { StockReferenceType } from "../enums/stock-reference-type.enum";

export type CreateStockDTO = Pick<StockEntity, "itemUID" | "quantity"> &
    Partial<Pick<StockEntity, "referenceType">> & {
        referenceType?: StockReferenceType;
    };

export type CreateStockResponseDTO = Pick<
    StockEntity,
    "uid" | "itemUID" | "quantity" | "createdAt" | "createdBy"
>;
