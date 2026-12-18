import { PaginationResult } from "@/shared/pagination/pagination.result";
import { Result } from "@/shared/result";
import { ResultFactory } from "@/shared/result/result.factory";
import { DateUtil } from "@/shared/utils/date/date.util";
import { SortUtil } from "@/shared/utils/sort/sort.util";
import { StringUtil } from "@/shared/utils/string/string.util";

import { FindVaccinationsDTO } from "../../dtos/find-vaccination.dto";
import { VaccinationEntity } from "../../entities/vaccination.entity";
import { IVaccinationRepository } from "../vaccination-repository.interface";

export class InMemoryVaccinationRepository implements IVaccinationRepository {
    private vaccinations: VaccinationEntity[] = [];

    async findByUID(platformUID: string, uid: string): Promise<Result<VaccinationEntity | null>> {
        const vaccination =
            this.vaccinations.find(
                (vaccination) =>
                    StringUtil.equals(vaccination.platformUID!, platformUID) &&
                    StringUtil.equals(vaccination.uid, uid)
            ) ?? null;

        return ResultFactory.success(vaccination);
    }

    async find(
        platformUID: string,
        filters?: FindVaccinationsDTO
    ): Promise<Result<PaginationResult<VaccinationEntity>>> {
        let vaccinations = this.vaccinations.filter((vaccination) =>
            StringUtil.equals(vaccination.platformUID!, platformUID)
        );

        if (filters?.itemUID) {
            vaccinations = vaccinations.filter((vaccination) =>
                StringUtil.equals(vaccination.itemUID, filters.itemUID!)
            );
        }

        if (filters?.flockUID) {
            vaccinations = vaccinations.filter((vaccination) =>
                StringUtil.equals(vaccination.flockUID, filters.flockUID!)
            );
        }

        if (filters?.status) {
            vaccinations = vaccinations.filter((vaccination) =>
                StringUtil.equals(vaccination.status, filters.status!)
            );
        }

        if (filters?.applicationDate) {
            vaccinations = vaccinations.filter((vaccination) =>
                DateUtil.isSameDay(vaccination.applicationDate, filters.applicationDate!)
            );
        }

        if (filters?.startDate) {
            vaccinations = vaccinations.filter(
                (vaccination) => vaccination.applicationDate >= filters.startDate!
            );
        }

        if (filters?.endDate) {
            vaccinations = vaccinations.filter(
                (vaccination) => vaccination.applicationDate <= filters.endDate!
            );
        }

        if (filters?.nextDoseDate) {
            vaccinations = vaccinations.filter((vaccination) =>
                DateUtil.isSameDay(vaccination.nextDoseDate!, filters.nextDoseDate!)
            );
        }

        if (filters?.batch) {
            vaccinations = vaccinations.filter((vaccination) =>
                StringUtil.equals(vaccination.batch!, filters.batch!)
            );
        }

        if (filters?.orderBy) {
            vaccinations = SortUtil.sort({
                items: vaccinations,
                orderBy: filters.orderBy,
                order: filters.order,
            });
        }

        const page = filters?.page ?? 1;
        const limit = filters?.limit ?? 10;

        const total = vaccinations.length;
        const totalPages = Math.ceil(total / limit);

        const start = (page - 1) * limit;

        const data = vaccinations.slice(start, start + limit);

        return ResultFactory.success({
            data,
            page,
            limit,
            total,
            totalPages,
        });
    }

    async exists(
        platformUID: string,
        data: {
            flockUID: string;
            itemUID: string;
            applicationDate: Date;
            ignoreUID?: string;
        }
    ): Promise<Result<boolean>> {
        const exists = this.vaccinations.some(
            (vaccination) =>
                StringUtil.equals(vaccination.platformUID!, platformUID) &&
                StringUtil.equals(vaccination.flockUID, data.flockUID) &&
                StringUtil.equals(vaccination.itemUID, data.itemUID) &&
                DateUtil.isSameDay(vaccination.applicationDate, data.applicationDate) &&
                (!data.ignoreUID || !StringUtil.equals(vaccination.uid, data.ignoreUID))
        );

        return ResultFactory.success(exists);
    }

    async register(vaccination: VaccinationEntity): Promise<Result<VaccinationEntity>> {
        this.vaccinations.push(vaccination);

        return ResultFactory.success(vaccination);
    }

    async registerMany(vaccinations: VaccinationEntity[]): Promise<Result<VaccinationEntity[]>> {
        this.vaccinations.push(...vaccinations);
        return ResultFactory.success(vaccinations);
    }

    async update(vaccination: VaccinationEntity): Promise<Result<VaccinationEntity>> {
        const index = this.vaccinations.findIndex((item) =>
            StringUtil.equals(item.uid, vaccination.uid)
        );

        this.vaccinations[index] = vaccination;

        return ResultFactory.success(vaccination);
    }

    async delete(uid: string): Promise<Result<void>> {
        const index = this.vaccinations.findIndex((item) => StringUtil.equals(item.uid, uid));

        if (index !== -1) {
            this.vaccinations.splice(index, 1);
        }

        return ResultFactory.success(undefined);
    }
}
