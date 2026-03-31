#!/usr/bin/env bash
# ============================================================
# seed.sh
# Carga datos iniciales en la base de datos POS.
# ============================================================
set -euo pipefail

source .env 2>/dev/null || true

DB_HOST="${DB_HOST:-localhost}"
DB_PORT="${DB_PORT:-5432}"
DB_USERNAME="${DB_USERNAME:-pos_user}"
DB_PASSWORD="${DB_PASSWORD:-pos_password}"
DB_DATABASE="${DB_DATABASE:-pos_db}"

export PGPASSWORD="$DB_PASSWORD"

echo "[seed] Cargando datos iniciales..."

psql -h "$DB_HOST" -p "$DB_PORT" -U "$DB_USERNAME" -d "$DB_DATABASE" <<'SQL'
-- ============================================================
-- Seed: Usuario administrador inicial
-- ============================================================
INSERT INTO usuarios (id, nombre, apellido, email, password, rol, activo)
VALUES (
  gen_random_uuid(),
  'Administrador',
  'Sistema',
  'admin@pos.local',
  -- password: Admin123! (bcrypt hash)
  '$2b$10$YourHashHere',
  'admin',
  true
)
ON CONFLICT (email) DO NOTHING;

-- ============================================================
-- Seed: Categorías base
-- ============================================================
INSERT INTO categorias (id, nombre, descripcion, activo)
VALUES
  (gen_random_uuid(), 'General', 'Categoría general', true),
  (gen_random_uuid(), 'Sin categoría', 'Productos sin categoría', true)
ON CONFLICT DO NOTHING;

-- ============================================================
-- Seed: Producto demo
-- ============================================================
-- Los productos específicos por vertical se insertan
-- desde seeds/farmacia.sql, seeds/comida.sql, etc.

SQL

echo "[seed] ✓ Datos iniciales cargados."
echo ""
echo "Credenciales del administrador:"
echo "  Email:    admin@pos.local"
echo "  Password: Admin123!"
echo ""
echo "⚠️  Cambia la contraseña inmediatamente en producción."
