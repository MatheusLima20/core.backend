import { InventoryCategory } from "@/modules/farmora/inventory/enums/inventory-category.enum";
import { IInventoryItemRepository } from "@/modules/farmora/inventory/repositories/inventory-item-repository.interface";
import { RequestContext } from "@/shared/context/request-context";
import { PersistenceError } from "@/shared/errors/persistence.error";
import { Result } from "@/shared/result";
import { ResultFactory } from "@/shared/result/result.factory";
import { isFailure } from "@/shared/result/result.guard";

import { IFlockRepository } from "../../flock/repositories/flock-repository.interface";
import { FlockStatus } from "../../flock/enums/flock-status.enum";
import { VaccinationEntity } from "../entities/vaccination.entity";
import { VaccinationStatus } from "../enums/vaccination.enum";
import { IVaccinationRepository } from "../repositories/vaccination-repository.interface";
import { IVaccinationProtocolRepository } from "../repositories/vaccination-protocol-repository.interface";

export interface GenerateVaccinationsDTO {
    flockUID: string;
    protocolUIDs: string[];
}

export class GenerateVaccinationsUsecase {
    constructor(
        private readonly context: RequestContext,
        private readonly vaccinations: IVaccinationRepository,
        private readonly flocks: IFlockRepository,
        private readonly inventory: IInventoryItemRepository,
        private readonly protocolRepository: IVaccinationProtocolRepository
    ) {}

    async execute(data: GenerateVaccinationsDTO): Promise<Result<{ created: number; skipped: number }>> {
        const flockResult = await this.flocks.findByUID(this.context.user.platformUID, data.flockUID);
        if (isFailure(flockResult) || !flockResult.data?.arrivalDate || flockResult.data.status === FlockStatus.FINISHED) {
            return ResultFactory.failure(new PersistenceError("Lote não encontrado ou sem data de alojamento."));
        }
        const protocolResult = await this.protocolRepository.find();
        if (isFailure(protocolResult)) return protocolResult;
        const protocol = protocolResult.data;
        if (!Array.isArray(data.protocolUIDs) || data.protocolUIDs.length === 0) {
            return ResultFactory.failure(new PersistenceError("Selecione ao menos uma vacina do protocolo."));
        }
        const selected = protocol.filter((row) => data.protocolUIDs.includes(row.uid));
        if (!selected.length || selected.length !== new Set(data.protocolUIDs).size) {
            return ResultFactory.failure(new PersistenceError("Seleção inválida do protocolo de vacinação."));
        }

        const itemsResult = await this.inventory.find(this.context.user.platformUID, {
            category: InventoryCategory.VACCINE,
            page: 1,
            limit: 1000,
        });
        if (isFailure(itemsResult)) return itemsResult;
        const inventoryItems = itemsResult.data.data;
        const candidates: VaccinationEntity[] = [];
        let skipped = 0;
        const base = flockResult.data.arrivalDate;
        for (const row of selected) {
            const item = inventoryItems.find((candidate) => candidate.name.trim().toLocaleLowerCase("pt-BR") === row.vaccine.trim().toLocaleLowerCase("pt-BR"));
            if (!item) {
                skipped += 1;
                continue;
            }
            if (row.ageDays === null) {
                skipped += 1;
                continue;
            }
            const baseDate = base instanceof Date ? base : new Date(String(base));
            const date = new Date(Date.UTC(baseDate.getUTCFullYear(), baseDate.getUTCMonth(), baseDate.getUTCDate() + row.ageDays));
            const exists = await this.vaccinations.exists(this.context.user.platformUID, {
                flockUID: data.flockUID,
                itemUID: item.uid,
                applicationDate: date,
            });
            if (isFailure(exists)) return exists;
            if (exists.data) {
                skipped += 1;
                continue;
            }
            candidates.push(new VaccinationEntity({
                platformUID: this.context.user.platformUID,
                flockUID: data.flockUID,
                itemUID: item.uid,
                protocolUID: row.uid,
                ageDays: row.ageDays,
                applicationRoute: row.applicationRoute ?? undefined,
                applicationDate: date,
                status: VaccinationStatus.SCHEDULED,
                notes: [row.specialApplication, row.notes].filter(Boolean).join(". ") || undefined,
                createdBy: this.context.user.uid,
                createdAt: new Date(),
                updatedAt: new Date(),
            }));
        }
        if (!candidates.length) return ResultFactory.success({ created: 0, skipped });
        const saved = await this.vaccinations.registerMany(candidates);
        if (isFailure(saved)) return ResultFactory.failure(new PersistenceError("Falha ao gerar agendamentos de vacinação."));
        return ResultFactory.success({ created: saved.data.length, skipped });
    }
}
