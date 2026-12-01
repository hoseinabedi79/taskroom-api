import { MigrationInterface, QueryRunner } from "typeorm";

export class AddProjectStatus1796057233188 implements MigrationInterface {
    name = 'AddProjectStatus1796057233188'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TYPE "public"."projects_status_enum" AS ENUM('active', 'completed', 'archived')
        `);
        await queryRunner.query(`
            ALTER TABLE "projects"
            ADD "status" "public"."projects_status_enum" NOT NULL DEFAULT 'active'
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE "projects" DROP COLUMN "status"
        `);
        await queryRunner.query(`
            DROP TYPE "public"."projects_status_enum"
        `);
    }

}
