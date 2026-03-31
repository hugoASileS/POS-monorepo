import { Module } from '@nestjs/common';
import { ProductsModule } from '../products/products.module';

/**
 * Módulo de inventario — gestiona movimientos de stock.
 * Depende de ProductsModule para acceder a productos.
 */
@Module({
  imports: [ProductsModule],
  providers: [],
  exports: [],
})
export class InventoryModule {}
