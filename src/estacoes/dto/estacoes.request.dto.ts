import { IsBoolean, IsNotEmpty, IsNumber, IsString, MinLength } from 'class-validator';

export class EstacoesRequestDto {
    @IsString()
    @IsNotEmpty()
    @MinLength(6)
    nome: string;

    @IsNumber()
    capacidade: number;

    @IsBoolean()
    ativa: boolean;
}