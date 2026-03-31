import { Routes } from '@angular/router';

export const INVENTARIO_ROUTES: Routes = [
  { path: '', loadComponent: () => import('./inventario.component').then(m => m.InventarioComponent) },
];
