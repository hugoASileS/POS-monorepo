import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

export interface ProductoVencido {
  id: string;
  lote: string;
  fechaCaducidad: string;
  principioActivo: string;
  productoId: string;
}

export interface DashboardStats {
  ventas: { total: number; monto: number };
  productos: { total: number };
  clientes: { total: number };
  productosRecientes: {
    id: string;
    nombre: string;
    precio: number;
    stock: number;
    sku: string;
    imagenUrl: string | null;
  }[];
  ventasPorMes: { mes: string; ventas: number; monto: number }[];
}

@Injectable({ providedIn: 'root' })
export class DashboardService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiBaseUrl}/dashboard`;

  getStats() {
    return this.http.get<DashboardStats>(`${this.apiUrl}/stats`);
  }

  getVencidos() {
    return this.http.get<ProductoVencido[]>(`${environment.apiBaseUrl}/farmacia/vencidos`);
  }
}