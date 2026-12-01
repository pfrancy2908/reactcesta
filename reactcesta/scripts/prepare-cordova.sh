#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
MOBILE_DIR="${1:-${ROOT_DIR}/mobile}"

cd "$ROOT_DIR"
npm run build

if [ ! -d "$MOBILE_DIR" ]; then
  echo "No existe $MOBILE_DIR. Créalo primero con: cordova create mobile cl.reactcesta.app ReactCesta"
  exit 1
fi

cp "$ROOT_DIR/config.xml" "$MOBILE_DIR/config.xml"
rm -rf "$MOBILE_DIR/www"/*
cp -R "$ROOT_DIR/dist"/* "$MOBILE_DIR/www/"

echo "Build React copiado a $MOBILE_DIR/www"
