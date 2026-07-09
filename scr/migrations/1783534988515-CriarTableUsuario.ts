import { MigrationInterface, QueryRunner } from "typeorm";

export class CriarTableUsuario1783534988515 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE usuarios (
                id UUID PRIMARY KEY, gen_random_uuid(),
                nome VARCHAR(255) NOT NULL,
                email VARCHAR(255)  UNIQUE NOT NULL,
                telefone CHAR(20) NOT NULL,
                dt_criacao TIMESTAMP NOT NULL DEFAULT now()
        )

        `);
    
    }


    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropTable("usuarios");
    }

}
