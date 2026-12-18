import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1797617366259 implements MigrationInterface {
    name = 'Migration1797617366259'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."stock_reference_type_enum" AS ENUM('PRODUCT', 'INVENTORY_ITEM')`);
        await queryRunner.query(`CREATE TABLE "stocks" ("uid" character varying NOT NULL, "platformUID" character varying NOT NULL, "itemUID" character varying NOT NULL, "referenceType" "public"."stock_reference_type_enum", "referenceUID" character varying(40), "quantity" numeric(12,3) NOT NULL DEFAULT '0', "createdBy" character varying NOT NULL, "updatedBy" character varying, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL, CONSTRAINT "PK_014b241a98be9a7aeca0a5f7de4" PRIMARY KEY ("uid"))`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_039b4b293a266e5fba442e549c" ON "stocks" ("platformUID", "itemUID") `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX "public"."IDX_039b4b293a266e5fba442e549c"`);
        await queryRunner.query(`DROP TABLE "stocks"`);
        await queryRunner.query(`DROP TYPE "public"."stock_reference_type_enum"`);
    }

}
