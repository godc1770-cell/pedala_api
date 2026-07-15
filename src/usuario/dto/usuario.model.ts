import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

@Entity('usuarios')
export class UsuarioModel {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    nome: string;

    @Column()
    email: string;

    @Column()
    contato: string;

    @Column()
    telefone: string;

    @CreateDateColumn({ name: 'dt_criacao' })
    dataCriacao: Date;
}