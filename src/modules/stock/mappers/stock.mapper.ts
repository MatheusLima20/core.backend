import { CreateStockResponseDTO } from "../dtos/create-stock.dto";
import { StockListResponseDTO } from "../dtos/stock-list-response.dto";
import { StockResponseDTO } from "../dtos/stock-response.dto";
import { UpdateStockResponseDTO } from "../dtos/update-stock.dto";
import { StockEntity } from "../entities/stock.entity";
import { StockWithItem } from "../types/stock-with-item";

export type StockStatus = "NORMAL" | "LOW" | "OUT_OF_STOCK";

export function stockStatus(quantity: number, minimumStock: number): StockStatus {
    if (quantity <= 0) return "OUT_OF_STOCK";
    if (quantity <= minimumStock) return "LOW";
    return "NORMAL";
}

export const StockMapper = {
    toResponseDTO: (stock: StockEntity): StockResponseDTO => ({
        uid: stock.uid,
        platformUID: stock.platformUID,
        itemUID: stock.itemUID,
        quantity: stock.quantity,
        createdAt: stock.createdAt,
        updatedAt: stock.updatedAt,
        createdBy: stock.createdBy,
        updatedBy: stock.updatedBy,
    }),

    toListResponseDTO: ({ stock, item, referenceType }: StockWithItem): StockListResponseDTO => {
        if (!item || !referenceType) {
            throw new Error("Cannot map unresolved stock reference.");
        }
        const minimumStock = item ? Number(item.minimumStock) : 0;
        const quantity = Number(stock.quantity);

        return {
            uid: stock.uid,
            platformUID: stock.platformUID,
            itemUID: stock.itemUID,
            quantity,
            createdAt: stock.createdAt,
            updatedAt: stock.updatedAt,
            createdBy: stock.createdBy,
            updatedBy: stock.updatedBy,
            item: {
                uid: item.uid,
                name: item.name,
                description: item.description,
                category: item.category,
                unit: item.unit,
                minimumStock,
            },
            referenceType,
            status: stockStatus(quantity, minimumStock),
        };
    },

    toCreatedResponseDTO: (stock: StockEntity): CreateStockResponseDTO => ({
        uid: stock.uid,
        itemUID: stock.itemUID,
        quantity: stock.quantity,
        createdAt: stock.createdAt,
        createdBy: stock.createdBy,
    }),

    toUpdatedResponseDTO: (stock: StockEntity): UpdateStockResponseDTO => ({
        uid: stock.uid,
        itemUID: stock.itemUID,
        quantity: stock.quantity,
        updatedAt: stock.updatedAt,
        updatedBy: stock.updatedBy,
    }),
};
