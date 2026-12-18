import { InventoryCategory } from "@/modules/farmora/inventory/enums/inventory-category.enum";
import { InventoryUnit } from "@/modules/farmora/inventory/enums/inventory-unit.enum";

import { StockReferenceType } from "../enums/stock-reference-type.enum";
import { StockResponseDTO } from "./stock-response.dto";

export interface StockListResponseDTO extends StockResponseDTO {
    item: {
        uid: string;
        name: string;
        description?: string;
        category: InventoryCategory | string;
        unit: InventoryUnit | string;
        minimumStock: number;
    };
    referenceType: StockReferenceType;
    status: "NORMAL" | "LOW" | "OUT_OF_STOCK";
}
