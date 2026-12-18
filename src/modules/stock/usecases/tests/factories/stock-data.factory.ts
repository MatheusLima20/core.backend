import { CreateStockDTO } from "../../../dtos/create-stock.dto";

export const dataStock1 = (productUID: string): CreateStockDTO => ({
    itemUID: productUID,
    quantity: 100,
});

export const dataStock2 = (productUID: string): CreateStockDTO => ({
    itemUID: productUID,
    quantity: 200,
});

export function makeStock(productUID: string, data?: Partial<CreateStockDTO>): CreateStockDTO {
    return {
        ...dataStock1(productUID),
        ...data,
    };
}
