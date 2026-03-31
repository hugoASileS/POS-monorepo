# POS Monorepo

Template fuente: `/home/hugo/Claude/Projects/template POS/`

## Comandos
```
npx nx serve pos-farmacia --configuration=development --host=0.0.0.0  # http://192.168.1.33:4201
npx nx serve api                                                        # http://localhost:3000
npx nx build pos-farmacia
```

## Regla de imports (CRÍTICO)
Componentes a 4 niveles de profundidad en `features/` (ej. `features/auth/signin/signin/`) usan `../../../../core/` — el template original los tenía a 3 niveles (`../../../core/`). Siempre contar desde el archivo hasta `src/app/`.

## Auth
- Guard: `AuthGuard` (clase), verifica `localStorage.getItem('authorized')`, redirige a `/signin`
- Service: `core/services/auth.service.ts` — usa `pos_access_token`, `pos_refresh_token`, y setea `authorized`
- Interceptor: adjunta Bearer token, reintenta con refresh en 401

## Assets
- SCSS template → `src/assets/scss/` (importado en `styles.scss` con `@import 'assets/scss/main'`)
- Imágenes → `src/assets/img/` + `public/assets/img/` (resuelve paths `../../../../public/assets/img/` desde SCSS)

## Estado de pantallas

### ✅ Con UI real del template + conectadas al backend
| Ruta | Componente |
|---|---|
| `/signin` | SigninComponent — **pendiente conectar al backend** |
| `/register` | RegisterComponent — **conectado**, crea rol `admin` |
| `/dashboard/index` | AdminDashboardComponent — lee JSON estáticos |
| `/ventas/pos` | PosComponent — lee JSON estáticos |

### 🔴 Stubs vacíos (ruta existe, componente es placeholder)
`/productos`, `/productos/nuevo`, `/productos/:id/editar`, `/inventario`, `/clientes`, `/clientes/nuevo`, `/reportes`, `/reportes/ventas`, `/reportes/inventario`, `/reportes/clientes`, `/configuracion`, `/configuracion/perfil`, `/configuracion/usuarios`, `/farmacia/caducidad`, `/farmacia/lotes`, `/farmacia/alertas`

### ❌ Rutas faltantes (404 desde sidebar)
`/forgot-password`, `/ventas/devoluciones`, `/ventas/facturas`, `/compras`, `/proveedores`, `/gastos`, `/inventario/categorias`, `/inventario/stock-bajo`, `/inventario/vencidos`, `/reportes/vencimientos`, `/configuracion/roles`, `/configuracion/pos`, `/configuracion/impuestos`

## Procedimiento para implementar una pantalla
1. Copiar `.ts/.html/.scss` del template a `features/`
2. Ajustar import paths según profundidad (ver regla arriba)
3. Reemplazar uso de `DataService` (JSON estático) por llamada real a `environment.apiBaseUrl`
4. Usar `signal()` para estado, `ReactiveFormsModule` para formularios, `inject()` para DI
5. Agregar ruta en el archivo lazy correspondiente
6. `npx nx build pos-farmacia`

## Template → App: mapeo de componentes relevantes
```
template: features/sales/sales-list/        → app: features/ventas/lista/
template: features/sales/invoice/           → app: features/ventas/facturas/
template: features/inventory/product/product-list/ → app: features/productos/lista/
template: features/inventory/product/add-product/  → app: features/productos/form/
template: features/inventory/stock/stock/   → app: features/inventario/
template: features/inventory/stock/low-stocks/ → app: features/inventario/stock-bajo/
template: features/inventory/product/expired-products/ → app: features/farmacia/caducidad/
template: features/people/customers/        → app: features/clientes/lista/
template: features/people/suppliers/        → app: features/proveedores/
template: features/purchase/purchase-list/  → app: features/compras/
template: features/reports/sales-report/    → app: features/reportes/ventas/
template: features/reports/inventory-report/ → app: features/reportes/inventario/
template: features/reports/profit-and-loss/ → app: features/reportes/ganancias/
template: features/reports/product/product-expiry-report/ → app: features/reportes/vencimientos/
template: features/settings/general-settings/profile/ → app: features/configuracion/perfil/
template: features/settings/app-settings/pos-settings/ → app: features/configuracion/pos/
template: features/settings/financial-settings/tax-rates/ → app: features/configuracion/impuestos/
template: features/user-management/users/   → app: features/configuracion/usuarios/
template: features/user-management/roles-permissions/ → app: features/configuracion/roles/
```

## Testing

```bash
npx nx test api                                                      # backend
npx nx test pos-farmacia                                             # frontend
npx nx run-many --target=test --projects=api,pos-farmacia            # ambos
```

Patrones no obvios → ver memoria `feedback_testing_angular_nestjs.md`.
Tests existentes: `apps/api/src/app/auth/` (3 archivos) · `apps/pos-farmacia/src/app/…/auth/` (3 archivos).

## Reglas de negocio
- `/register` público → siempre rol `admin` (primer usuario del sistema)
- Usuarios adicionales con roles → desde `/configuracion/usuarios` por un admin autenticado
- API base: `environment.apiBaseUrl` = `http://localhost:3000/api`
- IVA: 16% calculado en backend (`sales.service.ts`)
