import { Column, CreateDateColumn, CreatedateColumn, Entity, EntityMetadata, PrimaryGenereteColumn }  from "typeorm"

@Entity("estacoes")
export class EstacoesModel {
    @PrimaryGerenateColumn('uuid')
    id:string
    @Column({name: 'nm_estacao'})
    nome:string //nome_estacao

    @Column()
    capacidade:number

    @Column()
    ativa:boolean

    @CreateDateColumn({name: 'dt_criacao'})
    datecriacao: Date
}