import { Column, Entity, PrimaryColumn } from "typeorm";

@Entity("vaccination_protocol")
export class VaccinationProtocolEntity {
    @PrimaryColumn({ type: "varchar", length: 40 }) uid!: string;
    @Column({ type: "varchar", length: 40 }) stageUID!: string;
    @Column({ type: "integer" }) order!: number;
    @Column({ type: "integer", nullable: true }) ageDays!: number | null;
    @Column({ type: "varchar", length: 100 }) vaccine!: string;
    @Column({ type: "varchar", length: 100, nullable: true }) applicationRoute!: string | null;
    @Column({ type: "text", nullable: true }) notes!: string | null;
    @Column({ type: "varchar", length: 100, nullable: true }) specialApplication!: string | null;
}
