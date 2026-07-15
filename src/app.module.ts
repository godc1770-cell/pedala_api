import { Module } from '@nestjs/common';
import { AppService } from './app.service';
import { UsuarioModule } from './usuario/usuario.module';
import { MarcaController } from './marca/marca.controller';
import { MarcaService } from './marca/marca.service';
import { ModeloModule } from './modelo/modelo.module';

@Module({
  imports: [UsuarioModule, ModeloModule],
  providers: [AppService, MarcaService],
  controllers: [MarcaController],
})
export class AppModule {}
