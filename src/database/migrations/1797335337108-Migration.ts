import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1797335337108 implements MigrationInterface {
    name = 'Migration1797335337108'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "light_program_stages" ("uid" character varying(40) NOT NULL, "weekStart" integer NOT NULL, "weekEnd" integer, "dayStart" integer NOT NULL, "dayEnd" integer, "luxMin" integer NOT NULL, "luxMax" integer NOT NULL, "lightHours" double precision NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_1a9b7fb98ae0188cb1d37fe8559" PRIMARY KEY ("uid"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "light_program_stages"`);
    }

}
