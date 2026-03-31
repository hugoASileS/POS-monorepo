import { Routes } from '@angular/router';

export const VENTAS_ROUTES: Routes = [
  {
    path: '',
    redirectTo: 'pos',
    pathMatch: 'full',
  },
  {
    path: 'pos',
    loadComponent: () =>
      import('./pos/pos.component').then((m) => m.PosComponent),
  },
  {
    path: 'lista',
    loadComponent: () =>
      import('./lista/ventas-lista.component').then(
        (m) => m.VentasListaComponent
      ),
  },
  {
    path: ':id',
    loadComponent: () =>
      import('./detalle/venta-detalle.component').then(
        (m) => m.VentaDetalleComponent
      ),
  },
];
