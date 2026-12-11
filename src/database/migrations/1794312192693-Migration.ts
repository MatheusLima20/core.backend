import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1794312192693 implements MigrationInterface {
    name = 'Migration1794312192693'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "inventory_items" DROP COLUMN "minimumStock"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "inventory_items" ADD "minimumStock" numeric(10,2)`);
    }

}
