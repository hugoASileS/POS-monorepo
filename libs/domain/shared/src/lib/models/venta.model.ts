import { EstadoVenta, MetodoPago } from '../enums';
import { Producto } from './producto.model';
import { Cliente } from './cliente.model';
import { Usuario } from './usuario.model';

export interface LineaVenta {
  id: string;
  ventaId: string;
  productoId: string;
  producto?: Producto;
  varianteId?: string;
  cantidad: number;
  precioUnitario: number;
  descuento: number;
  subtotal: number;
  // Extensible por vertical (p.ej. modificadores en comida)
  metadata?: Record<string, unknown>;
}

export interface Venta {
  id: string;
  folio: string;
  clienteId?: string;
  cliente?: Cliente;
  cajeroId: string;
  cajero?: Usuario;
  lineas: LineaVenta[];
  subtotal: number;
  descuento: number;
  impuestos: number;
  total: number;
  metodoPago: MetodoPago;
  estado: EstadoVenta;
  notas?: string;
  createdAt: Date;
  updatedAt: Date;
}
