# POS Monorepo

Sistema de Punto de Venta multivertical construido sobre un monorepo Nx con Angular 20, NestJS y AWS CDK.

## Arquitectura General

```
pos-monorepo/
├── apps/
│   ├── pos-farmacia/        Angular 20 — Puerto 4201
│   ├── pos-abarrotes/       Angular 20 — Puerto 4202
│   ├── pos-ferreteria/      Angular 20 — Puerto 4203
│   ├── pos-comida/          Angular 20 — Puerto 4204
│   ├── pos-ropa/            Angular 20 — Puerto 4205
│   ├── pos-zapatos/         Angular 20 — Puerto 4206
│   ├── api/                 NestJS — Puerto 3000
│   └── infra/               AWS CDK
│
└── libs/
    ├── config/
    │   └── feature-flags/   Configuración por vertical + Feature Flag Service
    ├── domain/
    │   └── shared/          Modelos de dominio compartidos (TypeScript interfaces)
    ├── ui/
    │   ├── core/            Componentes de layout reutilizables
    │   └── shared/          Componentes UI compartidos
    └── data-access/
        └── api/             Servicios HTTP cliente
```

## Stack Tecnológico

| Capa | Tecnología |
|------|-----------|
| Frontend | Angular 20 (standalone components) |
| UI Base | Template POS (Bootstrap 5 + PrimeNG + ApexCharts) |
| Backend | NestJS 11 |
| Base de datos | PostgreSQL 16 via TypeORM |
| ORM | TypeORM |
| Autenticación | JWT (access + refresh tokens) |
| Monorepo | Nx 21 |
| Infraestructura | AWS CDK v2 |
| Lenguaje | TypeScript 5.5 |

## Inicio Rápido

### 1. Clonar y configurar entorno

```bash
git clone <repo>
cd pos-monorepo
npm run setup:local
```

El script `setup-local.sh`:
- Verifica Node.js v20+
- Copia `.env.example` → `.env`
- Instala dependencias
- Crea usuario y base de datos en PostgreSQL
- Ejecuta migraciones y seed inicial

### 2. Iniciar servidores

```bash
# API Backend
npm run start:api

# Frontend por vertical
npm run start:farmacia    # → http://localhost:4201
npm run start:abarrotes   # → http://localhost:4202
npm run start:ferreteria  # → http://localhost:4203
npm run start:comida      # → http://localhost:4204
npm run start:ropa        # → http://localhost:4205
npm run start:zapatos     # → http://localhost:4206

# Swagger / API Docs
# http://localhost:3000/api/docs
```

### 3. Credenciales iniciales

```
Email:    admin@pos.local
Password: Admin123!
```

## Sistema de Feature Flags

Cada vertical tiene una configuración en `libs/config/feature-flags/src/lib/verticals/`.

### Uso en templates Angular

```html
<!-- Muestra solo en Farmacia -->
<div *posFeatureFlag="'control_caducidad'">
  <app-caducidad-panel />
</div>

<!-- Con alternativa -->
<ng-container *posFeatureFlag="'mesas_y_areas'; else sinMesas">
  <app-mesas />
</ng-container>
<ng-template #sinMesas>Sin gestión de mesas</ng-template>
```

### Uso en componentes

```typescript
export class MiComponent {
  private ff = inject(FeatureFlagsService);

  mostrarLotes = this.ff.isEnabled('control_lote');
  esFarmacia = this.ff.isVertical('farmacia');
}
```

## Variaciones por Vertical

### Farmacia
- `control_caducidad` — Panel de fechas de vencimiento
- `control_lote` — Gestión de lotes por medicamento
- `alertas_vencimiento` — Dashboard de alertas
- `busqueda_rapida_medicamento` — Búsqueda por principio activo
- `recetas_medicas` — Soporte para recetas
- API: endpoints `/api/farmacia/proximos-vencer`, `/api/farmacia/alertas`

### Abarrotes
- `control_peso` — Productos vendidos por peso
- `productos_granel` — Gestión de productos a granel
- `mayoreo_menudeo` — Precios diferenciados

### Ferretería
- `sku_tecnico` — SKU extendido con código técnico
- `categorias_jerarquicas` — Árbol de categorías ilimitado
- `cotizaciones` — Cotizaciones previas a venta
- `fichas_tecnicas` — Documentos técnicos por producto
- `equivalencias_productos` — Productos equivalentes/alternativos

### Comida
- `productos_tipo_menu` — Platillos con tiempo de preparación
- `modificadores_producto` — "Sin cebolla", "Extra queso", etc.
- `impresion_ticket_cocina` — Ticket separado para cocina
- `mesas_y_areas` — Gestión de mesas y áreas del local
- `propinas` — Cálculo automático de propina

### Ropa
- `variantes_talla` + `variantes_color` — Inventario por combinación
- `temporadas` — Colecciones por temporada
- `fotos_producto` — Galería de imágenes

### Zapatos
- `variantes_talla` — Tallas numéricas y europeas
- `control_inventario_por_modelo` — Seguimiento por modelo/color/talla
- `marcas` — Catálogo de marcas

## API REST — Endpoints Base

```
POST   /api/auth/login          Iniciar sesión
POST   /api/auth/register       Registrar usuario
POST   /api/auth/refresh        Refrescar token

GET    /api/products            Listar productos (paginado)
POST   /api/products            Crear producto
PUT    /api/products/:id        Actualizar producto
DELETE /api/products/:id        Eliminar (soft delete)
GET    /api/products/barcode/:code  Buscar por código de barras

POST   /api/sales               Crear venta (POS)
GET    /api/sales               Listar ventas
GET    /api/sales/:id           Detalle de venta
PATCH  /api/sales/:id/cancel    Cancelar venta

# Farmacia
GET    /api/farmacia/alertas           Dashboard alertas
GET    /api/farmacia/proximos-vencer   Próximos a vencer (param: dias)
GET    /api/farmacia/vencidos          Medicamentos vencidos
GET    /api/farmacia/buscar?q=...      Búsqueda de medicamentos
```

## Roles de Usuario

| Rol | Permisos |
|-----|----------|
| `admin` | CRUD completo, usuarios, configuración |
| `supervisor` | CRUD productos e inventario, reportes |
| `cajero` | Ventas, consulta de productos y clientes |

## Infraestructura AWS (MVP)

```bash
# Sintetizar CloudFormation
npm run infra:synth

# Desplegar
npm run infra:deploy
```

Stacks:
1. **PosNetworkStack** — VPC, subnets, security groups
2. **PosDataStack** — RDS PostgreSQL 16
3. **PosBackendStack** — EC2 t3.medium para NestJS API
4. **PosFrontendStack** — EC2 t3.medium con Nginx para frontends

## Comandos Nx Útiles

```bash
# Ver grafo de dependencias
npm run graph

# Construir todo
npm run build:all

# Tests
npm run test:all

# Lint
npm run lint:all

# Ejecutar solo lo afectado por cambios
npx nx affected:build
npx nx affected:test

# Generar nuevo componente
npx nx g @nx/angular:component mi-componente --project=pos-farmacia --standalone

# Generar nueva librería
npx nx g @nx/angular:library nueva-lib --directory=libs/feature/nueva-lib
```

## Convenciones de Código

### Tags Nx (para boundary enforcement)
```
scope:app       — Aplicación deployable
scope:api       — Backend
scope:config    — Configuración
scope:infra     — Infraestructura
type:app        — Aplicación
type:lib        — Librería
vertical:*      — Vertical específica
```

### Estructura de un componente
```typescript
@Component({
  selector: 'pos-mi-componente',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  // ...
})
export class MiComponente {
  // inject() en lugar de constructor injection
  private readonly service = inject(MiService);
  private readonly ff = inject(FeatureFlagsService);
}
```

## Agregar una Nueva Vertical

1. Crear config en `libs/config/feature-flags/src/lib/verticals/nueva-vertical.config.ts`
2. Exportar desde `libs/config/feature-flags/src/index.ts`
3. Generar app Angular: `npx nx g @nx/angular:app pos-nueva-vertical`
4. Crear módulo vertical en `apps/api/src/app/vertical-extensions/nueva-vertical/`
5. Registrar módulo en `apps/api/src/app/app.module.ts`
