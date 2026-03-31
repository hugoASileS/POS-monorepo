import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import {
  GrupoModificadorEntity,
  ModificadorEntity,
  MesaEntity,
} from './entities/menu.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      GrupoModificadorEntity,
      ModificadorEntity,
      MesaEntity,
    ]),
  ],
  providers: [],
  exports: [],
})
export class ComidaModule {}
