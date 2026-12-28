#!/usr/bin/env bash
set -euo pipefail

PORT=8765
URL="http://localhost:${PORT}"

echo "========================================"
echo "  EduFlix 3D PWA — Server Locale"
echo "========================================"
echo "Avvio server su ${URL} ..."

read -r -p "Vuoi aprire automaticamente EduFlix nel browser predefinito? [s/N] " REPLY
if [[ "${REPLY:-}" =~ ^[SsYy]$ ]]; then
  if command -v open >/dev/null 2>&1; then
    open "${URL}" &
  elif command -v xdg-open >/dev/null 2>&1; then
    xdg-open "${URL}" &
  else
    echo "Apri manualmente: ${URL}"
  fi
fi

if command -v python3 >/dev/null 2>&1; then
  exec python3 -m http.server "${PORT}"
elif command -v python >/dev/null 2>&1; then
  exec python -m http.server "${PORT}"
elif command -v npx >/dev/null 2>&1; then
  exec npx --yes serve -l "${PORT}" .
else
  echo "[ERRORE] Nessun server HTTP trovato (python3/python/npx)." >&2
  exit 1
fi
