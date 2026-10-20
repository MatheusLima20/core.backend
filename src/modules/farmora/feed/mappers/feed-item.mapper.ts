import { ResponseInventoryItemDTO } from "../../inventory/dtos/inventory-item-response.dto";
import { ResponseFeedItemDTO } from "../dtos/response-feed.dto";
import { FeedItemEntity } from "../entities/feed-item.entity";

export const FeedItemMapper = {
    toResponseDTO(
        feedItem: FeedItemEntity,
        inventoryItems: Map<string, ResponseInventoryItemDTO>
    ): ResponseFeedItemDTO {
        const item = inventoryItems.get(feedItem.inventoryItemUID);

        if (!item) {
            throw new Error(`Inventory item not found for UID: ${feedItem.inventoryItemUID}`);
        }

        return {
            uid: feedItem.uid,
            inventoryItemUID: feedItem.inventoryItemUID,
            item,
            inclusionPercentage: Number(feedItem.inclusionPercentage),
        };
    },

    toResponseDTOList(
        feedItems: FeedItemEntity[],
        inventoryItems: Map<string, ResponseInventoryItemDTO>
    ): ResponseFeedItemDTO[] {
        return feedItems.map((feedItem) => FeedItemMapper.toResponseDTO(feedItem, inventoryItems));
    },

    toSimpleResponseDTOList(feedItems: FeedItemEntity[]) {
        return feedItems.map((feedItem) => ({
            uid: feedItem.uid,
            inventoryItemUID: feedItem.inventoryItemUID,
            inclusionPercentage: Number(feedItem.inclusionPercentage),
        }));
    },
};
