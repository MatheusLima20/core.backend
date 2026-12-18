import { dataSource } from "@/services/database/database";

import { seedBreed } from "./breed.seeds";
import { seedLightProgramStage } from "./light-program-stage.seeds";
import { seedNutrition } from "./nutrition.seeds";
import { seedWeightStandard } from "./weight-standard.seeds";
import { seedVaccinationProtocol } from "./vaccination-protocol.seeds";

async function runSeeds(): Promise<void> {
    try {
        await dataSource.initialize();

        await seedNutrition(dataSource);

        await seedWeightStandard(dataSource);

        await seedBreed(dataSource);

        await seedLightProgramStage(dataSource);

        await seedVaccinationProtocol(dataSource);

        console.log("Seeds executed successfully.");
    } catch (error) {
        console.error("Failed to execute seeds:", error);
        process.exit(1);
    } finally {
        if (dataSource.isInitialized) {
            await dataSource.destroy();
        }
    }
}

runSeeds();
