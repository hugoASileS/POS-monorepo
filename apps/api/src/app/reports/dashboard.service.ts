import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SaleEntity, EstadoVenta } from '../sales/entities/sale.entity';
import { ProductEntity } from '../products/entities/product.entity';
import { CustomerEntity } from '../customers/entities/customer.entity';

@Injectable()
export class DashboardService {
  constructor(
    @InjectRepository(SaleEntity)
    private readonly saleRepo: Repository<SaleEntity>,
    @InjectRepository(ProductEntity)
    private readonly productRepo: Repository<ProductEntity>,
    @InjectRepository(CustomerEntity)
    private readonly customerRepo: Repository<CustomerEntity>,
  ) {}

  async getStats() {
    const [
      totalVentas,
      montoResult,
      totalProductos,
      totalClientes,
      productosRecientes,
      ventasPorMes,
    ] = await Promise.all([
      this.saleRepo.count({ where: { estado: EstadoVenta.COMPLETADA } }),
      this.saleRepo
        .createQueryBuilder('v')
        .select('COALESCE(SUM(v.total), 0)', 'monto')
        .where('v.estado = :estado', { estado: EstadoVenta.COMPLETADA })
        .getRawOne<{ monto: string }>(),
      this.productRepo.count(),
      this.customerRepo.count(),
      this.productRepo.find({
        order: { createdAt: 'DESC' },
        take: 5,
        select: ['id', 'nombre', 'precio', 'stock', 'sku', 'imagenUrl'],
      }),
      this.saleRepo
        .createQueryBuilder('v')
        .select("TO_CHAR(v.\"createdAt\", 'Mon')", 'mes')
        .addSelect("EXTRACT(MONTH FROM v.\"createdAt\")", 'numMes')
        .addSelect('COUNT(*)', 'ventas')
        .addSelect('COALESCE(SUM(v.total), 0)', 'monto')
        .where("v.\"createdAt\" >= NOW() - INTERVAL '6 months'")
        .andWhere('v.estado = :estado', { estado: EstadoVenta.COMPLETADA })
        .groupBy("TO_CHAR(v.\"createdAt\", 'Mon'), EXTRACT(MONTH FROM v.\"createdAt\")")
        .orderBy("EXTRACT(MONTH FROM v.\"createdAt\")", 'ASC')
        .getRawMany(),
    ]);

    return {
      ventas: {
        total: totalVentas,
        monto: parseFloat(montoResult?.monto ?? '0'),
      },
      productos: { total: totalProductos },
      clientes: { total: totalClientes },
      productosRecientes,
      ventasPorMes: ventasPorMes.map((v) => ({
        mes: v.mes?.trim() ?? '',
        ventas: parseInt(v.ventas ?? '0', 10),
        monto: parseFloat(v.monto ?? '0'),
      })),
    };
  }
}