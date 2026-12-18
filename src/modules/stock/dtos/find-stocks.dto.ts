import { StockEntity } from "../entities/stock.entity";

export interface FindStocksDTO {
    itemUID?: string;

    page?: number;
    limit?: number;

    orderBy?: keyof Pick<StockEntity, "quantity" | "createdAt">;

    order?: "asc" | "desc";
}
