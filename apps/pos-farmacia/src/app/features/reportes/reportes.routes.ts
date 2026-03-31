import { Routes } from '@angular/router';

export const REPORTES_ROUTES: Routes = [
  { path: '', loadComponent: () => import('./reportes.component').then(m => m.ReportesComponent) },
  { path: 'ventas', loadComponent: () => import('./ventas/reporte-ventas.component').then(m => m.ReporteVentasComponent) },
  { path: 'inventario', loadComponent: () => import('./inventario/reporte-inventario.component').then(m => m.ReporteInventarioComponent) },
  { path: 'clientes', loadComponent: () => import('./clientes/reporte-clientes.component').then(m => m.ReporteClientesComponent) },
];
