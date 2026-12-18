import { InventoryItemEntity } from "../entities/inventory-item.entity";

export type CreateInventoryItemDTO = Pick<
    InventoryItemEntity,
    | "name"
    | "category"
    | "unit"
    | "crudeProtein"
    | "crudeFiber"
    | "metabolizableEnergy"
    | "calcium"
    | "description"
> &
    Partial<Pick<InventoryItemEntity, "createdAt" | "trackStock" | "minimumStock">>;

export type CreateInventoryItemResponseDTO = Pick<
    InventoryItemEntity,
    "uid" | "platformUID" | "name" | "category" | "unit" | "description" | "createdBy" | "createdAt"
    | "trackStock"
    | "minimumStock"
>;
