import { MigrationInterface, QueryRunner } from "typeorm";

export class AddUniqueWorkspaceName1795967561671 implements MigrationInterface {
    name = 'AddUniqueWorkspaceName1795967561671'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE "workspaces"
            ADD CONSTRAINT "uq_workspaces_name" UNIQUE ("name")
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE "workspaces" DROP CONSTRAINT "uq_workspaces_name"
        `);
    }

}
