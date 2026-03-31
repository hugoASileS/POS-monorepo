#!/usr/bin/env bash
# ============================================================
# setup-local.sh
# Configura el entorno de desarrollo local del monorepo POS.
# ============================================================
set -euo pipefail

RESET="\033[0m"; BOLD="\033[1m"; GREEN="\033[32m"; YELLOW="\033[33m"; RED="\033[31m"
info()  { echo -e "${GREEN}[INFO]${RESET} $1"; }
warn()  { echo -e "${YELLOW}[WARN]${RESET} $1"; }
error() { echo -e "${RED}[ERROR]${RESET} $1"; exit 1; }

info "${BOLD}=== POS Monorepo - Setup Local ===${RESET}"

# ---- 1. Verificar dependencias ----
info "Verificando dependencias..."
command -v node  >/dev/null 2>&1 || error "Node.js no encontrado. Instalar v20+."
command -v npm   >/dev/null 2>&1 || error "npm no encontrado."
command -v psql  >/dev/null 2>&1 || warn "psql no encontrado. PostgreSQL es necesario para el API."
command -v nx    >/dev/null 2>&1 || warn "nx no instalado globalmente. Se usará npx nx."

NODE_VER=$(node -e "process.stdout.write(process.versions.node.split('.')[0])")
if [ "$NODE_VER" -lt 20 ]; then
  error "Node.js v20+ requerido. Versión actual: $(node -v)"
fi
info "Node.js $(node -v) ✓"

# ---- 2. Variables de entorno ----
if [ ! -f ".env" ]; then
  info "Creando .env desde .env.example..."
  cp .env.example .env
  warn "Revisa y ajusta las variables en .env antes de continuar."
fi

# ---- 3. Instalar dependencias npm ----
info "Instalando dependencias npm..."
npm install

# ---- 4. Base de datos ----
info "Configurando base de datos..."
source .env 2>/dev/null || true

DB_HOST="${DB_HOST:-localhost}"
DB_PORT="${DB_PORT:-5432}"
DB_USERNAME="${DB_USERNAME:-pos_user}"
DB_PASSWORD="${DB_PASSWORD:-pos_password}"
DB_DATABASE="${DB_DATABASE:-pos_db}"

# Crear usuario y BD si no existen
if command -v psql >/dev/null 2>&1; then
  info "Creando usuario y base de datos en PostgreSQL..."
  psql -U postgres -c "CREATE USER ${DB_USERNAME} WITH PASSWORD '${DB_PASSWORD}';" 2>/dev/null || warn "El usuario ${DB_USERNAME} ya existe."
  psql -U postgres -c "CREATE DATABASE ${DB_DATABASE} OWNER ${DB_USERNAME};" 2>/dev/null || warn "La BD ${DB_DATABASE} ya existe."
  psql -U postgres -c "GRANT ALL PRIVILEGES ON DATABASE ${DB_DATABASE} TO ${DB_USERNAME};" 2>/dev/null || true
  info "Base de datos configurada ✓"
else
  warn "psql no disponible. Asegúrate de crear manualmente:"
  warn "  Usuario: ${DB_USERNAME} / BD: ${DB_DATABASE}"
fi

# ---- 5. Migraciones ----
info "Ejecutando migraciones..."
bash scripts/migrate.sh || warn "Migraciones fallaron. Verifica la conexión a PostgreSQL."

# ---- 6. Seeds ----
info "Cargando datos iniciales (seed)..."
bash scripts/seed.sh || warn "Seed falló. Puedes ejecutarlo manualmente: npm run seed:run"

# ---- 7. Mensaje final ----
echo ""
echo -e "${BOLD}${GREEN}✅ Setup completado.${RESET}"
echo ""
echo "Para iniciar los servidores:"
echo "  Backend API:        npm run start:api"
echo "  Frontend Farmacia:  npm run start:farmacia   → http://localhost:4201"
echo "  Frontend Abarrotes: npm run start:abarrotes  → http://localhost:4202"
echo "  Frontend Ferretería:npm run start:ferreteria → http://localhost:4203"
echo "  Frontend Comida:    npm run start:comida     → http://localhost:4204"
echo "  Frontend Ropa:      npm run start:ropa       → http://localhost:4205"
echo "  Frontend Zapatos:   npm run start:zapatos    → http://localhost:4206"
echo "  Swagger/API Docs:   http://localhost:3000/api/docs"
echo ""
