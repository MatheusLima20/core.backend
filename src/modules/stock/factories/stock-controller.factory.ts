import { InventoryItemEntity } from "@/modules/farmora/inventory/entities/inventory-item.entity";
import { TypeORMInventoryItemRepository } from "@/modules/farmora/inventory/repositories/implementations/typeorm-inventory-item.repository";
import { PlatformEntity } from "@/modules/platform/entities/platform.entity";
import { TypeORMPlatformRepository } from "@/modules/platform/repositories/implementations/type-orm-platform.repository";
import { ProductEntity } from "@/modules/product/entities/product.entity";
import { TypeORMProductRepository } from "@/modules/product/repositories/implementations/type-orm-product.repository";
import { dataSource } from "@/services/database/database";
import { RequestContext } from "@/shared/context/request-context";

import { StockController } from "../controller/stock.controller";
import { StockEntity } from "../entities/stock.entity";
import { TypeORMStockRepository } from "../repositories/implementations/type-orm-product.repository";
import { StockUsecase } from "../usecases/stock.usecase";

export function makeStockController(context: RequestContext) {
    const stockRepository = new TypeORMStockRepository(dataSource.getRepository(StockEntity));

    const inventoryItemRepository = new TypeORMInventoryItemRepository(
        dataSource.getRepository(InventoryItemEntity)
    );

    const productRepository = new TypeORMProductRepository(dataSource.getRepository(ProductEntity));
    const platformRepository = new TypeORMPlatformRepository(
        dataSource.getRepository(PlatformEntity)
    );

    const usecase = new StockUsecase(
        context,
        stockRepository,
        inventoryItemRepository,
        productRepository,
        platformRepository,
        dataSource
    );

    return new StockController(usecase);
}
