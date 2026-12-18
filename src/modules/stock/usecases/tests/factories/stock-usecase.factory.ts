import { InMemoryInventoryItemRepository } from "@/modules/farmora/inventory/repositories/implementations/in-memory-inventory-item.repository";
import { InMemoryPlatformRepository } from "@/modules/platform/repositories/implementations/in-memory-platform.repository";
import { InMemoryProductRepository } from "@/modules/product/repositories/implementations/in-memory-product.repository";
import { AuthUser } from "@/shared/context/auth.user";

import { InMemoryStockRepository } from "../../../repositories/implementations/in-memory-stock.repository";
import { StockUsecase } from "../../stock.usecase";

export function makeStockUsecase(
    user: AuthUser,
    stockRepository: InMemoryStockRepository,
    productRepository: InMemoryProductRepository,
    inventoryItemRepository: InMemoryInventoryItemRepository,
    platformRepository: InMemoryPlatformRepository
) {
    const context = { user };

    return {
        usecase: new StockUsecase(
            context,
            stockRepository,
            inventoryItemRepository,
            productRepository,
            platformRepository
        ),
    };
}
