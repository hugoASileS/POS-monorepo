import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, LessThanOrEqual, MoreThanOrEqual, Between } from 'typeorm';
import { MedicamentoEntity } from './entities/medicamento.entity';

@Injectable()
export class FarmaciaService {
  constructor(
    @InjectRepository(MedicamentoEntity)
    private readonly repo: Repository<MedicamentoEntity>
  ) {}

  /**
   * Medicamentos próximos a vencer en los próximos N días.
   */
  async getProximosVencer(dias = 30): Promise<MedicamentoEntity[]> {
    const hoy = new Date();
    const limite = new Date();
    limite.setDate(limite.getDate() + dias);

    return this.repo.find({
      where: {
        fechaCaducidad: Between(hoy, limite),
      },
      order: { fechaCaducidad: 'ASC' },
    });
  }

  /**
   * Medicamentos ya vencidos.
   */
  async getVencidos(): Promise<MedicamentoEntity[]> {
    const hoy = new Date();
    return this.repo.find({
      where: { fechaCaducidad: LessThanOrEqual(hoy) },
      order: { fechaCaducidad: 'ASC' },
    });
  }

  /**
   * Búsqueda rápida por nombre de medicamento (busca en productos).
   */
  async buscarMedicamento(query: string): Promise<MedicamentoEntity[]> {
    return this.repo
      .createQueryBuilder('m')
      .where('LOWER(m.principioActivo) LIKE LOWER(:q)', { q: `%${query}%` })
      .orderBy('m.fechaCaducidad', 'ASC')
      .getMany();
  }

  async getAlertasDashboard() {
    const hoy = new Date();
    const en30dias = new Date();
    en30dias.setDate(en30dias.getDate() + 30);

    const [vencidos, proximos] = await Promise.all([
      this.repo.count({ where: { fechaCaducidad: LessThanOrEqual(hoy) } }),
      this.repo.count({
        where: { fechaCaducidad: Between(hoy, en30dias) },
      }),
    ]);

    return { vencidos, proximos };
  }
}
