import { ResponseNutritionDTO } from "../dtos/response-nutrition.dto";
import { NutritionEntity } from "../entities/nutrition.entity";

export const NutritionMapper = {
    toResponseDTO: (nutrition: NutritionEntity): ResponseNutritionDTO => {
        return {
            uid: nutrition.uid,

            name: nutrition.name,

            startWeek: nutrition.startWeek,
            endWeek: nutrition.endWeek,

            minimumCrudeProtein: Number(nutrition.minimumCrudeProtein),
            maximumCrudeProtein: Number(nutrition.maximumCrudeProtein),

            metabolizableEnergy: nutrition.metabolizableEnergy,
            crudeFiber: nutrition.crudeFiber,

            calcium: nutrition.calcium,
            phosphorus: nutrition.phosphorus,
            sodium: nutrition.sodium,

            lysine: nutrition.lysine,
            methionine: nutrition.methionine,

            createdAt: nutrition.createdAt,
            updatedAt: nutrition.updatedAt,
        };
    },

    toResponseDTOList: (nutritious: NutritionEntity[]): ResponseNutritionDTO[] => {
        return nutritious.map(NutritionMapper.toResponseDTO);
    },
};
