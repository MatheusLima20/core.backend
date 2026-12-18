import { CreateInventoryItemResponseDTO } from "../dtos/create-inventory-item.dto";
import { ResponseInventoryItemDTO } from "../dtos/inventory-item-response.dto";
import { UpdateInventoryItemResponseDTO } from "../dtos/update-inventory-item.dto";
import { InventoryItemEntity } from "../entities/inventory-item.entity";

export const InventoryItemMapper = {
    toResponseDTO: (inventoryItem: InventoryItemEntity): ResponseInventoryItemDTO => {
        return {
            uid: inventoryItem.uid,
            platformUID: inventoryItem.platformUID,
            name: inventoryItem.name,
            category: inventoryItem.category,
            unit: inventoryItem.unit,
            trackStock: inventoryItem.trackStock,
            minimumStock: Number(inventoryItem.minimumStock),
            crudeProtein:
                inventoryItem.crudeProtein == null
                    ? inventoryItem.crudeProtein
                    : Number(inventoryItem.crudeProtein),

            metabolizableEnergy:
                inventoryItem.metabolizableEnergy == null
                    ? inventoryItem.metabolizableEnergy
                    : Number(inventoryItem.metabolizableEnergy),

            calcium:
                inventoryItem.calcium == null
                    ? inventoryItem.calcium
                    : Number(inventoryItem.calcium),
            crudeFiber:
                inventoryItem.crudeFiber == null
                    ? inventoryItem.crudeFiber
                    : Number(inventoryItem.crudeFiber),
            description: inventoryItem.description,
            createdBy: inventoryItem.createdBy,
            updatedBy: inventoryItem.updatedBy,
            createdAt: inventoryItem.createdAt,
            updatedAt: inventoryItem.updatedAt,
        };
    },

    toResponseDTOList: (inventoryItems: InventoryItemEntity[]): ResponseInventoryItemDTO[] => {
        return inventoryItems.map(InventoryItemMapper.toResponseDTO);
    },

    toCreateResponseDTO: (inventoryItem: InventoryItemEntity): CreateInventoryItemResponseDTO => {
        return {
            uid: inventoryItem.uid,
            platformUID: inventoryItem.platformUID,
            name: inventoryItem.name,
            category: inventoryItem.category,
            unit: inventoryItem.unit,
            trackStock: inventoryItem.trackStock,
            minimumStock: Number(inventoryItem.minimumStock),
            description: inventoryItem.description,
            createdBy: inventoryItem.createdBy,
            createdAt: inventoryItem.createdAt,
        };
    },

    toUpdatedResponseDTO: (inventoryItem: InventoryItemEntity): UpdateInventoryItemResponseDTO => {
        return {
            uid: inventoryItem.uid,
            name: inventoryItem.name,
            category: inventoryItem.category,
            unit: inventoryItem.unit,
            trackStock: inventoryItem.trackStock,
            minimumStock: Number(inventoryItem.minimumStock),
            description: inventoryItem.description,
            updatedBy: inventoryItem.updatedBy,
            updatedAt: inventoryItem.updatedAt,
            crudeProtein:
                inventoryItem.crudeProtein == null
                    ? inventoryItem.crudeProtein
                    : Number(inventoryItem.crudeProtein),
            crudeFiber:
                inventoryItem.crudeFiber == null
                    ? inventoryItem.crudeFiber
                    : Number(inventoryItem.crudeFiber),
            metabolizableEnergy:
                inventoryItem.metabolizableEnergy == null
                    ? inventoryItem.metabolizableEnergy
                    : Number(inventoryItem.metabolizableEnergy),
            calcium:
                inventoryItem.calcium == null
                    ? inventoryItem.calcium
                    : Number(inventoryItem.calcium),
        };
    },
};
