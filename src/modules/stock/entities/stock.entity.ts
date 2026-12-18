import { Column, CreateDateColumn, Entity, Index, PrimaryColumn } from "typeorm";

import { BaseEntity } from "@/shared/entities/base.entity";

import { StockReferenceType } from "../enums/stock-reference-type.enum";
import { StockProps } from "./stock.props";

@Entity("stocks")
@Index(["platformUID", "itemUID"], { unique: true })
export class StockEntity extends BaseEntity implements StockProps {
    private static prefix = "stk";

    @PrimaryColumn()
    uid!: string;

    @Column()
    platformUID!: string;

    @Column()
    itemUID!: string;

    @Column({
        type: "enum",
        enum: StockReferenceType,
        enumName: "stock_reference_type_enum",
        nullable: true,
    })
    referenceType?: StockReferenceType;

    @Column({
        type: "varchar",
        length: 40,
        nullable: true,
    })
    referenceUID?: string;

    @Column({
        type: "decimal",
        precision: 12,
        scale: 3,
        default: 0,
    })
    quantity!: number;

    @Column()
    createdBy!: string;

    @Column({ nullable: true })
    updatedBy?: string;

    @CreateDateColumn()
    createdAt!: Date;

    @Column()
    updatedAt!: Date;

    constructor(props?: StockProps) {
        super({
            uid: props?.uid,
            prefix: StockEntity.prefix,
        });

        if (props) {
            Object.assign(this, props);
        }
    }
}
