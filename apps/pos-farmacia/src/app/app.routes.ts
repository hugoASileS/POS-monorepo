import { Routes } from '@angular/router';
import { AuthGuard } from './core/guard/auth/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard/index',
    pathMatch: 'full',
  },

  // Auth (sin guard)
  {
    path: 'signin',
    loadComponent: () =>
      import('./features/auth/signin/signin/signin.component').then(
        (m) => m.SigninComponent
      ),
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./features/auth/register/register/register.component').then(
        (m) => m.RegisterComponent
      ),
  },

  // Área protegida — layout principal del template
  {
    path: '',
    loadComponent: () =>
      import('./features/layout/layout.component').then(
        (m) => m.LayoutComponent
      ),
    canActivate: [AuthGuard],
    children: [
      // Dashboard
      {
        path: 'dashboard',
        children: [
          {
            path: 'index',
            loadComponent: () =>
              import('./features/dashboard/admin-dashboard/admin-dashboard.component').then(
                (m) => m.AdminDashboardComponent
              ),
          },
          {
            path: '',
            redirectTo: 'index',
            pathMatch: 'full',
          },
        ],
      },

      // Ventas / POS
      {
        path: 'ventas',
        children: [
          {
            path: 'pos',
            loadComponent: () =>
              import('./features/ventas/pos/pos-terminal/pos.component').then(
                (m) => m.PosComponent
              ),
          },
          {
            path: '',
            redirectTo: 'pos',
            pathMatch: 'full',
          },
        ],
      },

      // Módulos verticales Farmacia
      {
        path: 'farmacia',
        loadChildren: () =>
          import('./features/vertical/farmacia/farmacia.routes').then(
            (m) => m.FARMACIA_ROUTES
          ),
      },

      // Stubs restantes (se implementarán con componentes del template)
      {
        path: 'productos',
        loadChildren: () =>
          import('./features/productos/productos.routes').then(
            (m) => m.PRODUCTOS_ROUTES
          ),
      },
      {
        path: 'inventario',
        loadChildren: () =>
          import('./features/inventario/inventario.routes').then(
            (m) => m.INVENTARIO_ROUTES
          ),
      },
      {
        path: 'clientes',
        loadChildren: () =>
          import('./features/clientes/clientes.routes').then(
            (m) => m.CLIENTES_ROUTES
          ),
      },
      {
        path: 'reportes',
        loadChildren: () =>
          import('./features/reportes/reportes.routes').then(
            (m) => m.REPORTES_ROUTES
          ),
      },
      {
        path: 'configuracion',
        loadChildren: () =>
          import('./features/configuracion/configuracion.routes').then(
            (m) => m.CONFIGURACION_ROUTES
          ),
      },
    ],
  },

  // Errores
  {
    path: 'error-404',
    loadComponent: () =>
      import('./features/error/error-404/error-404.component').then(
        (m) => m.Error404Component
      ),
  },
  { path: '**', redirectTo: 'error-404' },
];
