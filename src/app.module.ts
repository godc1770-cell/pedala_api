import { Module } from '@nestjs/common';
import { AppService } from './app.service';
import { UsuarioModule } from './usuario/usuario.module';
<<<<<<< HEAD
import { MarcaController } from './marca/marca.controller';
import { MarcaService } from './marca/marca.service';
import { ModeloModule } from './modelo/modelo.module';

@Module({
  imports: [UsuarioModule, ModeloModule],
  providers: [AppService, MarcaService],
  controllers: [MarcaController],
=======
import { EstacoesModule } from './estacoes/estacoes.module';

@Module({
  imports: [UsuarioModule, EstacoesModule],
  providers: [AppService],
>>>>>>> feature/manter_estacao
})
export class AppModule {}
