import { ResponseInventoryItemDTO } from "../../inventory/dtos/inventory-item-response.dto";
import { FeedEntity } from "../entities/feed.entity";
import { FeedItemEntity } from "../entities/feed-item.entity";

export type ResponseFeedItemDTO = Pick<
    FeedItemEntity,
    "uid" | "inventoryItemUID" | "inclusionPercentage"
> & { item: ResponseInventoryItemDTO };

export interface FeedCompositionDTO {
    totalInclusion: number;
    crudeProtein: number;
    proteinCalculationComplete: boolean;
}

export type ResponseFeedDTO = Pick<
    FeedEntity,
    | "uid"
    | "platformUID"
    | "flockUID"
    | "name"
    | "description"
    | "createdBy"
    | "updatedBy"
    | "createdAt"
    | "updatedAt"
> & {
    flockName: string;
    items: ResponseFeedItemDTO[];
    composition: FeedCompositionDTO;
};

export type ResponseFeedItemSimpleDTO = Pick<
    FeedItemEntity,
    "uid" | "inventoryItemUID" | "inclusionPercentage"
>;
