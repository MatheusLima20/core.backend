import { Result } from "@/shared/result";

import { VaccinationProtocolEntity } from "../entities/vaccination-protocol.entity";
import { IVaccinationProtocolRepository } from "../repositories/vaccination-protocol-repository.interface";

export class VaccinationProtocolUsecase {
    constructor(private readonly repository: IVaccinationProtocolRepository) {}

    find(): Promise<Result<VaccinationProtocolEntity[]>> {
        return this.repository.find();
    }
}
