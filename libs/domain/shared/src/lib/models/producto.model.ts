import { EstadoProducto } from '../enums';

export interface Categoria {
  id: string;
  nombre: string;
  descripcion?: string;
  categoriaPadreId?: string;
}

export interface Producto {
  id: string;
  nombre: string;
  descripcion?: string;
  sku: string;
  codigoBarras?: string;
  precio: number;
  costo: number;
  stock: number;
  stockMinimo: number;
  categoriaId: string;
  categoria?: Categoria;
  imagenUrl?: string;
  estado: EstadoProducto;
  createdAt: Date;
  updatedAt: Date;
  // Extensible por vertical via metadata
  metadata?: Record<string, unknown>;
}

export interface VarianteProducto {
  id: string;
  productoId: string;
  atributos: Record<string, string>; // { talla: 'M', color: 'Rojo' }
  sku: string;
  precio?: number;
  stock: number;
}
