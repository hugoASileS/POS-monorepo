import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { FarmaciaService } from './farmacia.service';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';

@ApiTags('farmacia')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('farmacia')
export class FarmaciaController {
  constructor(private readonly service: FarmaciaService) {}

  @Get('alertas')
  @ApiOperation({ summary: 'Dashboard de alertas de vencimiento' })
  getAlertas() {
    return this.service.getAlertasDashboard();
  }

  @Get('proximos-vencer')
  @ApiOperation({ summary: 'Medicamentos próximos a vencer' })
  @ApiQuery({ name: 'dias', required: false, type: Number })
  getProximosVencer(@Query('dias') dias = 30) {
    return this.service.getProximosVencer(+dias);
  }

  @Get('vencidos')
  @ApiOperation({ summary: 'Medicamentos ya vencidos' })
  getVencidos() {
    return this.service.getVencidos();
  }

  @Get('buscar')
  @ApiOperation({ summary: 'Búsqueda rápida de medicamentos' })
  @ApiQuery({ name: 'q', required: true })
  buscar(@Query('q') q: string) {
    return this.service.buscarMedicamento(q);
  }
}
