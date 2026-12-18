import { Repository } from "typeorm";

import { PersistenceError } from "@/shared/errors/persistence.error";
import { Result } from "@/shared/result";
import { ResultFactory } from "@/shared/result/result.factory";

import { VaccinationProtocolEntity } from "../../entities/vaccination-protocol.entity";
import { IVaccinationProtocolRepository } from "../vaccination-protocol-repository.interface";

export class TypeORMVaccinationProtocolRepository implements IVaccinationProtocolRepository {
    constructor(private readonly repository: Repository<VaccinationProtocolEntity>) {}

    async find(): Promise<Result<VaccinationProtocolEntity[]>> {
        try {
            return ResultFactory.success(await this.repository.find({ order: { order: "ASC" } }));
        } catch {
            return ResultFactory.failure(new PersistenceError("Failed to fetch vaccination protocol."));
        }
    }
}
