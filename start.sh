#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$PROJECT_DIR"

PORT="${PORT:-3000}"
export PORT

: "${OPENCODE_WEB_DIR:?OPENCODE_WEB_DIR is required}"
DEPLOY_FILE="$OPENCODE_WEB_DIR/deployment-output.json"

echo "[start] project=$PROJECT_DIR port=$PORT"

if [[ ! -f node_modules/vite/bin/vite.js ]]; then
  echo "[start] installing dependencies"
  /usr/bin/time -p npm ci --no-audit --no-fund
fi

echo "[start] building production bundle"
/usr/bin/time -p npm run build
/usr/bin/time -p test -f dist/index.html

echo "[start] writing deployment metadata"
/usr/bin/time -p node --input-type=module - "$PROJECT_DIR" "$PROJECT_DIR/dist" "$DEPLOY_FILE" <<'NODE'
import fs from 'node:fs'
import path from 'node:path'
const [project, directory, deployFile] = process.argv.slice(2)
const payload = JSON.stringify({ project, directory })
fs.mkdirSync(path.dirname(deployFile), { recursive: true })
fs.writeFileSync(deployFile, payload)
NODE

echo "[start] serving dist on 0.0.0.0:$PORT"
exec /usr/bin/time -p node node_modules/vite/bin/vite.js preview --host 0.0.0.0 --port "$PORT" --strictPort
