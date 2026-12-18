import { InventoryItemEntity } from "../entities/inventory-item.entity";

export type ResponseInventoryItemDTO = Pick<
    InventoryItemEntity,
    | "uid"
    | "platformUID"
    | "name"
    | "category"
    | "unit"
    | "trackStock"
    | "minimumStock"
    | "crudeProtein"
    | "crudeFiber"
    | "metabolizableEnergy"
    | "calcium"
    | "description"
    | "createdBy"
    | "updatedBy"
    | "createdAt"
    | "updatedAt"
>;
