import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MedicamentoEntity } from './entities/medicamento.entity';
import { FarmaciaService } from './farmacia.service';
import { FarmaciaController } from './farmacia.controller';

@Module({
  imports: [TypeOrmModule.forFeature([MedicamentoEntity])],
  controllers: [FarmaciaController],
  providers: [FarmaciaService],
  exports: [FarmaciaService],
})
export class FarmaciaModule {}
