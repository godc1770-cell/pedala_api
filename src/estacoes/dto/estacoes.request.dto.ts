import { IsBoolean , IsNotEmpity, IsNumber , Minlenght,  } from "class-validator"


export class EstacoesRequestDto {
    @IsNotEmpity()
    @Minlenght(6)
    nomeEstacao:string

    @IsNumber()
    @IsNotEmpity()
    capacidade: number

    @isBooleanObject()
    ativa: boolean
}