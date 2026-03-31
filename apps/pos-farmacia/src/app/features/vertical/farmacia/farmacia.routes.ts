import { Routes } from '@angular/router';

export const FARMACIA_ROUTES: Routes = [
  {
    path: 'caducidad',
    loadComponent: () =>
      import('./caducidad/caducidad.component').then(
        (m) => m.CaducidadComponent
      ),
  },
  {
    path: 'lotes',
    loadComponent: () =>
      import('./lote/lote.component').then((m) => m.LoteComponent),
  },
  {
    path: 'alertas',
    loadComponent: () =>
      import('./alertas/alertas-vencimiento.component').then(
        (m) => m.AlertasVencimientoComponent
      ),
  },
];
