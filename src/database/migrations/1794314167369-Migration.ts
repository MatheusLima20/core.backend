import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1794314167369 implements MigrationInterface {
    name = 'Migration1794314167369'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "inventory_items" DROP COLUMN "trackStock"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "inventory_items" ADD "trackStock" boolean NOT NULL`);
    }

}
