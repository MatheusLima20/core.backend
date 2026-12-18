import { PlatformCategory } from "@/modules/platform/enum/platform.category-enum";

import { StockReferenceType } from "../enums/stock-reference-type.enum";

const ORIGIN_BY_PLATFORM_CATEGORY: Partial<
    Record<PlatformCategory, StockReferenceType | null>
> = {
    [PlatformCategory.GYM]: StockReferenceType.PRODUCT,
    [PlatformCategory.FARMORA]: StockReferenceType.INVENTORY_ITEM,
    [PlatformCategory.POULTRY_FARMING]: StockReferenceType.INVENTORY_ITEM,
    [PlatformCategory.AGRICULTURE]: StockReferenceType.INVENTORY_ITEM,
    [PlatformCategory.CATTLE_FARMING]: StockReferenceType.INVENTORY_ITEM,
    [PlatformCategory.PIG_FARMING]: StockReferenceType.INVENTORY_ITEM,
    [PlatformCategory.ONBOARDLY]: null,
};

export function getStockReferenceOrigin(
    category: PlatformCategory
): StockReferenceType | null {
    return ORIGIN_BY_PLATFORM_CATEGORY[category] ?? null;
}
