import { Routes } from '@angular/router';

export const CLIENTES_ROUTES: Routes = [
  { path: '', loadComponent: () => import('./lista/clientes-lista.component').then(m => m.ClientesListaComponent) },
  { path: 'nuevo', loadComponent: () => import('./form/cliente-form.component').then(m => m.ClienteFormComponent) },
  { path: ':id/editar', loadComponent: () => import('./form/cliente-form.component').then(m => m.ClienteFormComponent) },
];
