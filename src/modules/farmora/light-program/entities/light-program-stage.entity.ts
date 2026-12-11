import { Column, CreateDateColumn, Entity, PrimaryColumn, UpdateDateColumn } from "typeorm";

import { BaseEntity } from "@/shared/entities/base.entity";

import { LightProgramStageProps } from "./light-program-stage.props";

@Entity("light_program_stages")
export class LightProgramStageEntity extends BaseEntity implements LightProgramStageProps {
    static prefix = "lps";

    @PrimaryColumn({
        type: "varchar",
        length: 40,
    })
    uid!: string;

    @Column({
        type: "int",
    })
    weekStart!: number;

    @Column({
        type: "int",
        nullable: true,
    })
    weekEnd?: number;

    @Column({
        type: "int",
    })
    dayStart!: number;

    @Column({
        type: "int",
        nullable: true,
    })
    dayEnd?: number;

    @Column({
        type: "int",
    })
    luxMin!: number;

    @Column({
        type: "int",
    })
    luxMax!: number;

    @Column({
        type: "float",
    })
    lightHours!: number;

    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;

    constructor(props?: LightProgramStageProps) {
        super({
            uid: props?.uid,
            prefix: LightProgramStageEntity.prefix,
        });

        if (props) {
            Object.assign(this, props);
        }
    }
}
