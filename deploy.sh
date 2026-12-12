#!/usr/bin/env bash
# Build local do front e envio do dist/ para a VPS (servido pelo Caddy em app.<dominio>).
#
# Uso:
#   DEPLOY_HOST=usuario@IP_DA_VPS ./deploy.sh
#
# Variáveis opcionais:
#   DEPLOY_PATH   destino na VPS (padrão: /opt/shortener/front)
#   DEPLOY_PORT   porta SSH (padrão: 22)
#   CHECK_URL     URL para checar após o envio (ex.: https://app.wittho.com)
set -euo pipefail

cd "$(dirname "$0")"

: "${DEPLOY_HOST:?Defina DEPLOY_HOST, ex.: DEPLOY_HOST=usuario@IP ./deploy.sh}"
DEPLOY_PATH="${DEPLOY_PATH:-/opt/shortener/front}"
DEPLOY_PORT="${DEPLOY_PORT:-22}"

if [[ ! -f .env.production ]]; then
  echo "Erro: .env.production não encontrado. Copie de .env.production.example." >&2
  exit 1
fi

echo "==> Instalando dependências"
npm ci

echo "==> Build de produção"
npm run build

if [[ ! -f dist/index.html ]]; then
  echo "Erro: dist/index.html não foi gerado." >&2
  exit 1
fi

echo "==> Enviando para ${DEPLOY_HOST}:${DEPLOY_PATH}"
ssh -p "$DEPLOY_PORT" "$DEPLOY_HOST" "mkdir -p '$DEPLOY_PATH'"
rsync -avz --delete -e "ssh -p $DEPLOY_PORT" dist/ "${DEPLOY_HOST}:${DEPLOY_PATH}/"

if [[ -n "${CHECK_URL:-}" ]]; then
  echo "==> Verificando ${CHECK_URL}"
  code=$(curl -s -o /dev/null -w '%{http_code}' "$CHECK_URL" || true)
  if [[ "$code" != "200" ]]; then
    echo "Aviso: ${CHECK_URL} respondeu HTTP ${code}" >&2
    exit 1
  fi
fi

echo "==> Deploy concluído"
