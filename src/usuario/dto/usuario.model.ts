import { Entity, Column, PrimaryGeneratedColumn } from 'typescript-orm';

@Entity("usuarios")
export class UsuarioModel {
    @PrimaryGeneratedColumn(uuid)
    id: number;

    @Column()
    nome: string;

    @Column()
    email: string;

    @Column()
    contato: string;

    @Column()
    telefone: string;

@CreateDateColumn({name: "dt_criacao"})
    dataCriacao: Date;
}