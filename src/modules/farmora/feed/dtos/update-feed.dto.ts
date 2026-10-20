import { FeedEntity } from "../entities/feed.entity";
import { ResponseFeedItemSimpleDTO } from "./response-feed.dto";

export type UpdateFeedItemDTO = {
    uid?: string;

    inventoryItemUID: string;

    inclusionPercentage: number;
};

export type UpdateFeedDTO = Pick<FeedEntity, "uid"> &
    Partial<Pick<FeedEntity, "name" | "flockUID" | "description">> & {
        items?: UpdateFeedItemDTO[];
    };

export type UpdateFeedResponseDTO = Pick<
    FeedEntity,
    "uid" | "name" | "platformUID" | "description" | "updatedBy" | "updatedAt"
> & {
    items: ResponseFeedItemSimpleDTO[];
};
