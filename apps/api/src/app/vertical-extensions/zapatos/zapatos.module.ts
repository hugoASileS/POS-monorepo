import { Module } from '@nestjs/common';

/**
 * Módulo vertical para Zapatos.
 * Extiende el catálogo base con:
 * - Variantes por talla (numérica y europea) y color
 * - Control de inventario por modelo
 * - Marcas y temporadas
 */
@Module({
  imports: [],
  providers: [],
  exports: [],
})
export class ZapatosModule {}
