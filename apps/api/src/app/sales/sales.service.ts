import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { SaleEntity, LineaVentaEntity, EstadoVenta } from './entities/sale.entity';
import { CreateSaleDto } from './dto/create-sale.dto';
import { ProductsService } from '../products/products.service';

@Injectable()
export class SalesService {
  constructor(
    @InjectRepository(SaleEntity)
    private readonly saleRepo: Repository<SaleEntity>,
    @InjectRepository(LineaVentaEntity)
    private readonly lineaRepo: Repository<LineaVentaEntity>,
    private readonly productsService: ProductsService,
    private readonly dataSource: DataSource
  ) {}

  async create(dto: CreateSaleDto, cajeroId: string): Promise<SaleEntity> {
    return this.dataSource.transaction(async (manager) => {
      // Calcular totales y ajustar stock
      let subtotal = 0;

      const lineas: LineaVentaEntity[] = [];
      for (const l of dto.lineas) {
        const product = await this.productsService.findOne(l.productoId);

        if (product.stock < l.cantidad) {
          throw new BadRequestException(
            `Stock insuficiente para: ${product.nombre}`
          );
        }

        const descuentoLinea = l.descuento ?? 0;
        const lineaSubtotal =
          l.cantidad * l.precioUnitario - descuentoLinea;
        subtotal += lineaSubtotal;

        lineas.push(
          manager.create(LineaVentaEntity, {
            productoId: l.productoId,
            varianteId: l.varianteId,
            cantidad: l.cantidad,
            precioUnitario: l.precioUnitario,
            descuento: descuentoLinea,
            subtotal: lineaSubtotal,
            metadata: l.metadata ?? {},
          })
        );

        // Reducir stock
        await manager
          .getRepository(await import('../products/entities/product.entity').then(m => m.ProductEntity))
          .decrement({ id: l.productoId }, 'stock', l.cantidad);
      }

      const descuentoGlobal = dto.descuento ?? 0;
      const baseImponible = subtotal - descuentoGlobal;
      const impuestos = +(baseImponible * 0.16).toFixed(2); // IVA 16%
      const total = +(baseImponible + impuestos).toFixed(2);

      const folio = `VTA-${Date.now()}`;

      const sale = manager.create(SaleEntity, {
        folio,
        clienteId: dto.clienteId,
        cajeroId,
        lineas,
        subtotal: +subtotal.toFixed(2),
        descuento: descuentoGlobal,
        impuestos,
        total,
        metodoPago: dto.metodoPago,
        estado: EstadoVenta.COMPLETADA,
        notas: dto.notas,
      });

      return manager.save(SaleEntity, sale);
    });
  }

  async findAll(page = 1, limit = 20) {
    const [data, total] = await this.saleRepo.findAndCount({
      relations: ['cajero', 'lineas'],
      order: { createdAt: 'DESC' },
      skip: (page - 1) * limit,
      take: limit,
    });
    return { data, total, page, limit, pages: Math.ceil(total / limit) };
  }

  async findOne(id: string): Promise<SaleEntity> {
    const sale = await this.saleRepo.findOne({
      where: { id },
      relations: ['cajero', 'lineas'],
    });
    if (!sale) throw new NotFoundException(`Venta ${id} no encontrada`);
    return sale;
  }

  async cancel(id: string): Promise<SaleEntity> {
    const sale = await this.findOne(id);
    if (sale.estado !== EstadoVenta.COMPLETADA) {
      throw new BadRequestException('Solo se pueden cancelar ventas completadas');
    }
    sale.estado = EstadoVenta.CANCELADA;
    return this.saleRepo.save(sale);
  }
}
