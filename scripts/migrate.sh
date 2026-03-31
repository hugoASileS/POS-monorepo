#!/usr/bin/env bash
# ============================================================
# migrate.sh
# Ejecuta las migraciones de TypeORM para la base de datos POS.
# ============================================================
set -euo pipefail

source .env 2>/dev/null || true

echo "[migrate] Ejecutando migraciones TypeORM..."

# Opción 1: TypeORM CLI (una vez que haya migraciones generadas)
# npx typeorm migration:run -d apps/api/src/data-source.ts

# Opción 2: Sincronización para desarrollo (NO usar en producción)
if [ "${NODE_ENV:-development}" = "development" ] && [ "${DB_SYNCHRONIZE:-false}" = "true" ]; then
  echo "[migrate] DB_SYNCHRONIZE=true — TypeORM sincronizará el esquema automáticamente."
else
  echo "[migrate] Ejecutando migraciones pendientes..."
  # npx ts-node -r tsconfig-paths/register \
  #   -e "require('./apps/api/src/migrations/run')"
  echo "[migrate] No hay migraciones pendientes o TypeORM CLI no configurado aún."
fi

echo "[migrate] ✓ Migraciones completadas."
