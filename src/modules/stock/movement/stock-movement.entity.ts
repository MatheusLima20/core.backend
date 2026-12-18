import { Column, CreateDateColumn, Entity, PrimaryColumn } from "typeorm";

import { BaseEntity } from "@/shared/entities/base.entity";

export enum StockMovementType {
    INITIAL = "INITIAL",
    ENTRY = "ENTRY",
    EXIT = "EXIT",
    ADJUSTMENT = "ADJUSTMENT",
}

@Entity("stock_movements")
export class StockMovementEntity extends BaseEntity {
    static prefix = "stm";

    @PrimaryColumn({ type: "varchar", length: 40 })
    uid!: string;

    @Column({ type: "varchar", length: 40 })
    platformUID!: string;

    @Column({ type: "varchar", length: 40 })
    stockUID!: string;

    @Column({ type: "enum", enum: StockMovementType })
    type!: StockMovementType;

    @Column({ type: "decimal", precision: 12, scale: 3 })
    quantity!: number;

    @Column({ type: "decimal", precision: 12, scale: 3 })
    previousQuantity!: number;

    @Column({ type: "decimal", precision: 12, scale: 3 })
    resultingQuantity!: number;

    @Column({ type: "text", nullable: true })
    description?: string;

    @Column({ type: "varchar", length: 40 })
    createdBy!: string;

    @CreateDateColumn()
    createdAt!: Date;

    constructor(props?: Partial<StockMovementEntity>) {
        super({ uid: props?.uid, prefix: StockMovementEntity.prefix });
        if (props) {
            const { uid: _uid, ...data } = props;
            Object.assign(this, data);
        }
    }
}
