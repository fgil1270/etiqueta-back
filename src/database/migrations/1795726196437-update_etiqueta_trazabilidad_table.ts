import { MigrationInterface, QueryRunner } from "typeorm";

export class UpdateEtiquetaTrazabilidadTable1795726196437 implements MigrationInterface {
    name = 'UpdateEtiquetaTrazabilidadTable1795726196437'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "etiqueta_trazabilidad" ALTER COLUMN "modelo" varchar(255)`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "etiqueta_trazabilidad" ALTER COLUMN "modelo" varchar(255) NOT NULL`);
    }

}
