import { Result } from "@/shared/result";

import { VaccinationProtocolEntity } from "../entities/vaccination-protocol.entity";

export interface IVaccinationProtocolRepository {
    find(): Promise<Result<VaccinationProtocolEntity[]>>;
}
