import { InventoryItemEntity } from "../entities/inventory-item.entity";

export type UpdateInventoryItemDTO = Pick<InventoryItemEntity, "uid"> &
    Partial<
        Pick<
            InventoryItemEntity,
            | "name"
            | "category"
            | "unit"
            | "description"
            | "crudeProtein"
            | "crudeFiber"
            | "metabolizableEnergy"
            | "calcium"
        >
    >;

export type UpdateInventoryItemResponseDTO = Pick<
    InventoryItemEntity,
    "uid" | "name" | "category" | "unit" | "description" | "updatedBy" | "updatedAt"
>;
