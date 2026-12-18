import { InMemoryFlockRepository } from "@/modules/farmora/flock/repositories/implementations/in-memory-flock.repository";
import { FlockEntity } from "@/modules/farmora/flock/entities/flock.entity";
import { FlockStatus } from "@/modules/farmora/flock/enums/flock-status.enum";
import { InMemoryInventoryItemRepository } from "@/modules/farmora/inventory/repositories/implementations/in-memory-inventory-item.repository";
import { InventoryCategory } from "@/modules/farmora/inventory/enums/inventory-category.enum";
import { InventoryUnit } from "@/modules/farmora/inventory/enums/inventory-unit.enum";
import { InventoryItemEntity } from "@/modules/farmora/inventory/entities/inventory-item.entity";
import { MembershipRole } from "@/modules/membership/enums/membership-role.enum";
import { ResultFactory } from "@/shared/result/result.factory";
import { VaccinationStatus } from "../../enums/vaccination.enum";

import { InMemoryVaccinationRepository } from "../../repositories/implementations/in-memory-vaccination.repository";
import { VaccinationProtocolEntity } from "../../entities/vaccination-protocol.entity";
import { GenerateVaccinationsUsecase } from "../generate-vaccinations.usecase";

describe("GenerateVaccinationsUsecase", () => {
  it("generates selected entries using UTC day arithmetic and skips repeat entries", async () => {
    const context = { user: { uid: "user-a", platformUID: "platform-a", membershipUID: "member-a", role: MembershipRole.OWNER } };
    const flocks = new InMemoryFlockRepository();
    const inventory = new InMemoryInventoryItemRepository();
    const vaccinations = new InMemoryVaccinationRepository();
    await flocks.register(new FlockEntity({ uid: "flock-a", platformUID: "platform-a", name: "Lote A", status: FlockStatus.GROWING, arrivalDate: new Date("2026-12-09T00:00:00.000Z"), createdAt: new Date(), updatedAt: new Date() }));
    await inventory.register(new InventoryItemEntity({ uid: "item-a", platformUID: "platform-a", name: "Vacina A", category: InventoryCategory.VACCINE, unit: InventoryUnit.DOSE, trackStock: true, minimumStock: 0, createdAt: new Date(), updatedAt: new Date() }));
    const rows = [
      { uid: "proto-7", stageUID: "stage-7", order: 1, ageDays: 7, vaccine: "Vacina A", applicationRoute: "Água", notes: null, specialApplication: null },
      { uid: "proto-35", stageUID: "stage-35", order: 2, ageDays: 35, vaccine: "Vacina ausente", applicationRoute: null, notes: null, specialApplication: null },
    ] as VaccinationProtocolEntity[];
    const usecase = new GenerateVaccinationsUsecase(context, vaccinations, flocks, inventory, { find: async () => ResultFactory.success(rows) });

    const result = await usecase.execute({ flockUID: "flock-a", protocolUIDs: ["proto-7", "proto-35"] });
    expect(result.success).toBe(true);
    if (!result.success) return;
    expect(result.data).toEqual({ created: 1, skipped: 1 });
    const stored = await vaccinations.find("platform-a", { flockUID: "flock-a" });
    expect(stored.success).toBe(true);
    if (!stored.success) return;
    expect(stored.data.data[0].applicationDate.toISOString().slice(0, 10)).toBe("2026-12-16");
    expect(stored.data.data[0].ageDays).toBe(7);
    expect(stored.data.data[0].applicationRoute).toBe("Água");

    stored.data.data[0].status = VaccinationStatus.COMPLETED;
    await vaccinations.update(stored.data.data[0]);

    const repeated = await usecase.execute({ flockUID: "flock-a", protocolUIDs: ["proto-7"] });
    expect(repeated.success && repeated.data).toEqual({ created: 0, skipped: 1 });
    const afterRepeat = await vaccinations.find("platform-a", { flockUID: "flock-a" });
    expect(afterRepeat.success && afterRepeat.data.data[0].status).toBe(VaccinationStatus.COMPLETED);

    const otherTenantUsecase = new GenerateVaccinationsUsecase(
      { user: { ...context.user, platformUID: "platform-b" } }, vaccinations, flocks, inventory,
      { find: async () => ResultFactory.success(rows) },
    );
    const otherTenantResult = await otherTenantUsecase.execute({ flockUID: "flock-a", protocolUIDs: ["proto-7"] });
    expect(otherTenantResult.success).toBe(false);
  });
});
