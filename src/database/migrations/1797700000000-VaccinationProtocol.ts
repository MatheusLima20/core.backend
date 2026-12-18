import { MigrationInterface, QueryRunner } from "typeorm";

export class VaccinationProtocol1797700000000 implements MigrationInterface {
    name = "VaccinationProtocol1797700000000";

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "vaccination_protocol" ("uid" character varying(40) NOT NULL, "stageUID" character varying(40) NOT NULL, "order" integer NOT NULL, "ageDays" integer, "vaccine" character varying(100) NOT NULL, "applicationRoute" character varying(100), "notes" text, "specialApplication" character varying(100), CONSTRAINT "PK_vaccination_protocol_uid" PRIMARY KEY ("uid"))`);
        await queryRunner.query(`ALTER TABLE "vaccinations" ADD "protocolUID" character varying(40)`);
        await queryRunner.query(`ALTER TABLE "vaccinations" ADD "ageDays" integer`);
        await queryRunner.query(`ALTER TABLE "vaccinations" ADD "applicationRoute" character varying(100)`);
        await queryRunner.query(`CREATE INDEX "IDX_vaccination_protocol_stage_order" ON "vaccination_protocol" ("stageUID", "order")`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_vaccinations_platform_flock_protocol" ON "vaccinations" ("platformUID", "flockUID", "protocolUID")`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX "IDX_vaccinations_platform_flock_protocol"`);
        await queryRunner.query(`DROP INDEX "IDX_vaccination_protocol_stage_order"`);
        await queryRunner.query(`ALTER TABLE "vaccinations" DROP COLUMN "applicationRoute"`);
        await queryRunner.query(`ALTER TABLE "vaccinations" DROP COLUMN "ageDays"`);
        await queryRunner.query(`ALTER TABLE "vaccinations" DROP COLUMN "protocolUID"`);
        await queryRunner.query(`DROP TABLE "vaccination_protocol"`);
    }
}
