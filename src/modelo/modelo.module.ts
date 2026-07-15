import { Module } from '@nestjs/common';
import { ModeloService } from './modelo.service';

@Module({
  providers: [ModeloService]
})
export class ModeloModule {}
