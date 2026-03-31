# POS Monorepo — Referencia rápida

## ¿Qué es?
Sistema de Punto de Venta multivertical. Una sola base de código (Nx monorepo) genera 6 apps POS independientes según el giro del negocio: **farmacia, abarrotes, ferretería, comida, ropa, zapatos**. Cada vertical tiene su propio feature flag system que activa/desactiva funciones específicas (ej. control de caducidad solo en farmacia).

**Stack:** Angular 21 · NestJS 11 · PostgreSQL 16 · AWS CDK v2 · Bootstrap 5 + PrimeNG

---

## ¿Cómo arrancar?

```bash
# 1. Base de datos (solo la primera vez o si el contenedor no existe)
docker compose up -d

# 2. Backend API
npx nx serve api
# → http://localhost:3000/api

# 3. Frontend (disponible en red local)
npx nx serve pos-farmacia --configuration=development --host=0.0.0.0
# → http://localhost:4201  |  http://192.168.1.33:4201
```

---

## ¿Cómo configurar?

| Qué | Dónde |
|---|---|
| URL de la API | `apps/pos-farmacia/src/environments/environment.ts` → `apiBaseUrl` |
| Puerto del frontend | `apps/pos-farmacia/project.json` → `serve.options.port` (default 4201) |
| Puerto PostgreSQL | `docker-compose.yml` (5433 externo → 5432 interno) |
| Credenciales BD | `docker-compose.yml` + `apps/api/src/app/app.module.ts` o `.env` |
| Feature flags farmacia | `libs/config/feature-flags/src/lib/verticals/farmacia.config.ts` |
| JWT secrets | `.env` en raíz → `JWT_SECRET`, `JWT_REFRESH_SECRET`, `JWT_EXPIRES_IN` |
| CORS | `apps/api/src/main.ts` → `CORS_ORIGINS` env var |

---

## ¿Qué falta?

### Conectar al backend (tienen UI pero usan datos falsos)
- `/signin` — navega sin validar credenciales
- `/dashboard/index` — lee JSONs estáticos del template
- `/ventas/pos` — lee JSONs estáticos del template

### Stubs vacíos (ruta existe, pantalla en blanco)
`/productos` · `/productos/nuevo` · `/inventario` · `/clientes` · `/reportes` · `/reportes/ventas` · `/reportes/inventario` · `/configuracion` · `/configuracion/usuarios` · `/farmacia/caducidad` · `/farmacia/lotes` · `/farmacia/alertas`

### Rutas que no existen (causan 404)
`/forgot-password` · `/ventas/facturas` · `/ventas/devoluciones` · `/compras` · `/proveedores` · `/gastos` · `/inventario/categorias` · `/inventario/stock-bajo` · `/inventario/vencidos` · `/reportes/vencimientos` · `/configuracion/roles` · `/configuracion/pos` · `/configuracion/impuestos`

### Funcionalidad pendiente
- Módulo de compras a proveedores (no tiene backend)
- Gestión de usuarios desde la app (`/configuracion/usuarios`)
- Conectar los 5 verticales restantes (solo farmacia tiene UI)
- Optimización móvil del POS terminal (layout de 2 columnas apretado en pantallas chicas)
- Las otras 5 apps (pos-abarrotes, pos-ferreteria, etc.) son scaffold vacío

---

## Usuarios y acceso
- Primer usuario → registrarse en `/register` (crea cuenta admin)
- Usuarios adicionales → admin los crea desde `/configuracion/usuarios` (pendiente implementar)
- Roles disponibles: `admin`, `cajero`
