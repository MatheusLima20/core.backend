import { FeedCompositionDTO, ResponseFeedItemDTO } from "../dtos/response-feed.dto";

export const FeedCompositionCalculator = {
    calculate(items: ResponseFeedItemDTO[]): FeedCompositionDTO {
        const totalInclusion = items.reduce(
            (total, item) => total + Number(item.inclusionPercentage),
            0
        );

        const itemsWithoutProtein = items.filter(
            (feedItem) => feedItem.item.crudeProtein == undefined
        );

        const crudeProtein = items.reduce((total, feedItem) => {
            const protein = feedItem.item.crudeProtein;

            if (protein == null) {
                return total;
            }

            return total + (Number(protein) * Number(feedItem.inclusionPercentage)) / 100;
        }, 0);

        return {
            totalInclusion,
            crudeProtein,
            proteinCalculationComplete: itemsWithoutProtein.length === 0,
        };
    },
};
