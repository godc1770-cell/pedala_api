import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UsuarioRequestDto } from './dto/usuario_request.dto';
import { UsuarioModel } from './dto/usuario.model';

@Injectable()
export class UsuarioService {
    constructor(
        @InjectRepository(UsuarioModel)
        private readonly usuarioRepository: Repository<UsuarioModel>
    ) {}

    async todosUsuarios(): Promise<UsuarioModel[]> {
        return await this.usuarioRepository.find();
    }

    async buscarUsuarioPorEmail(email: string): Promise<UsuarioModel> {
        const usuario = await this.usuarioRepository.findOne({ where: { email } });
        if (!usuario) throw new NotFoundException('Usuário não encontrado');
        return usuario;
    }

    async novoUsuario(request: UsuarioRequestDto): Promise<UsuarioModel> {
        const usuarioExistente = await this.usuarioRepository.findOne({ where: { email: request.email } });
        if (usuarioExistente) throw new BadRequestException('Usuário já cadastrado');
        const novoUsuario = this.usuarioRepository.create(request);
        return await this.usuarioRepository.save(novoUsuario);
    }
}
