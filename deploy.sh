#!/usr/bin/env bash
# Deploy estático a InsForge.
#
# Requisitos:
#   1. Una user API key con prefijo "uak_" (Dashboard → Settings → API).
#   2. Tener este repo clonado en tu máquina (no en un sandbox sin red).
#   3. La tabla quest_state creada (ver db/schema.sql).
#
# Uso:
#   ./deploy.sh uak_TU_USER_API_KEY
#
# o con la variable de entorno:
#   INSFORGE_USER_API_KEY=uak_xxx ./deploy.sh

set -euo pipefail

PROJECT_ID="812f6d80-43c3-4ef9-881c-5305954c7b11"
USER_KEY="${1:-${INSFORGE_USER_API_KEY:-}}"

if [[ -z "${USER_KEY}" ]]; then
  echo "Falta la user API key (uak_...). Uso: ./deploy.sh uak_..." >&2
  exit 1
fi

echo "→ Login en InsForge…"
npx @insforge/cli login --user-api-key "${USER_KEY}"

echo "→ Vinculando proyecto ${PROJECT_ID}…"
npx @insforge/cli link --project-id "${PROJECT_ID}"

echo "→ Aplicando esquema SQL (idempotente)…"
if npx @insforge/cli db --help 2>&1 | grep -q ' sql '; then
  npx @insforge/cli db sql < db/schema.sql || true
  npx @insforge/cli db sql < db/migrate-v2.sql || true
elif npx @insforge/cli db --help 2>&1 | grep -q ' import '; then
  npx @insforge/cli db import db/schema.sql || true
  npx @insforge/cli db import db/migrate-v2.sql || true
else
  echo "  (la CLI no expone 'db sql' ni 'db import'; corre los SQL desde el dashboard)"
fi

echo "→ Deploy frontend…"
npx @insforge/cli deployments deploy .

echo "✅ Listo. Mira la URL en la salida anterior."
