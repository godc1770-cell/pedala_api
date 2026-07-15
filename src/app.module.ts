import { Module } from '@nestjs/common';
import { AppService } from './app.service';
import { UsuarioModule } from './usuario/usuario.module';
import { EstacoesModule } from './estacoes/estacoes.module';

@Module({
  imports: [UsuarioModule, EstacoesModule],
  providers: [AppService],
})
export class AppModule {}
