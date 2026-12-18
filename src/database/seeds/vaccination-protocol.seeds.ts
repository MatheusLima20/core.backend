import { DataSource } from "typeorm";

import { VaccinationProtocolEntity } from "@/modules/farmora/vaccination/entities/vaccination-protocol.entity";

const rows = [
    [1, 1, 1, "Marek", "Subcutânea", "Incubatório", "Incubatório"],
    [2, 2, 7, "New Castle HB1", "Ocular, água ou spray", null, null],
    [3, 3, 35, "Bouba Forte", "Membrana da asa", null, null],
    [4, 3, 35, "New Castle", "Ocular, água ou spray", null, null],
    [5, 3, 35, "Bronquite H-120", null, null, null],
    [6, 3, 35, "Gumboro", null, null, null],
    [7, 4, 50, "Coriza", "Injetada no peito", null, null],
    [8, 4, 50, "Pneumovírus", "Ocular, água ou spray", null, null],
    [9, 5, 70, "New Castle", "Ocular, água ou spray", null, null],
    [10, 5, 70, "Bronquite H-120", null, null, null],
    [11, 5, 70, "Gumboro", null, null, null],
    [12, 5, 70, "Pneumovírus", "Ocular, água ou spray", null, null],
    [13, 6, 80, "Pneumovírus", "Ocular, água ou spray", null, null],
    [14, 7, 100, "Encefalos", "Água", null, null],
    [15, 7, 100, "Bouba", "Água", null, null],
    [16, 8, 120, "Coriza", "Injetada no peito", null, null],
    [17, 9, 140, "Salmonela", "Água", null, null],
    [18, 9, 140, "Pneumovírus", null, null, null],
] as const;

export async function seedVaccinationProtocol(dataSource: DataSource): Promise<void> {
    const repository = dataSource.getRepository(VaccinationProtocolEntity);
    await repository.upsert(rows.map(([order, stage, ageDays, vaccine, route, notes, special]) => ({
        uid: `vpr${String(order).padStart(3, "0")}`,
        stageUID: `vps${String(stage).padStart(3, "0")}`,
        order,
        ageDays,
        vaccine,
        applicationRoute: route,
        notes,
        specialApplication: special,
    })), ["uid"]);
}
