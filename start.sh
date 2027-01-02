#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$PROJECT_DIR"

PORT="${PORT:-3000}"
export PORT

DEPLOY_FILE="/content/omgithub/8179888189346736/home/.cache/act/67a738f6c3bf8e9f/tmp/omgithub-web/deployment-output.json"
WEB_DIR="${OPENCODE_WEB_DIR:-$(dirname "$DEPLOY_FILE")}"

echo "[start] project=$PROJECT_DIR port=$PORT"

if [[ ! -f node_modules/vite/bin/vite.js ]]; then
  echo "[start] installing dependencies"
  /usr/bin/time -p npm ci --no-audit --no-fund
fi

echo "[start] building production bundle"
/usr/bin/time -p npm run build
test -f dist/index.html

echo "[start] writing deployment metadata"
/usr/bin/time -p node --input-type=module - "$PROJECT_DIR" "$PROJECT_DIR/dist" "$DEPLOY_FILE" "$WEB_DIR" <<'NODE'
import fs from 'node:fs'
import path from 'node:path'
const [project, directory, deployFile, webDir] = process.argv.slice(2)
const payload = JSON.stringify({ project, directory })
for (const dir of new Set([path.dirname(deployFile), webDir])) {
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, 'deployment-output.json'), payload)
}
NODE

echo "[start] serving dist on 0.0.0.0:$PORT"
exec /usr/bin/time -p node node_modules/vite/bin/vite.js preview --host 0.0.0.0 --port "$PORT" --strictPort
