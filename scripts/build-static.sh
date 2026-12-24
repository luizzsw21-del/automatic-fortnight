#!/bin/sh
set -eu

# Monta somente os arquivos necessários para publicar o site estático.
# Não copia backups, testes, documentação ou arquivos internos do repositório.
rm -rf dist
mkdir -p dist
python3 scripts/check-app.py
cp index.html manifest.webmanifest icon.svg sw.js dist/
cat > dist/_headers <<'HEADERS'
/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()

/index.html
  Cache-Control: no-cache

/sw.js
  Cache-Control: no-cache

/manifest.webmanifest
  Cache-Control: public, max-age=0, must-revalidate
HEADERS

for file in index.html manifest.webmanifest icon.svg sw.js; do
  test -s "dist/$file"
done

printf '%s\n' "Pacote estático criado em dist/."
