#!/bin/sh
# Collects the built site into infra/.image for the Lambda container image.
# Run `pnpm build` in the repo root first.
set -eu

cd "$(dirname "$0")"
root=..

if [ ! -f "$root/.next/standalone/server.js" ]; then
  echo "No standalone build found. Run 'pnpm build' in the repo root first." >&2
  exit 1
fi

rm -rf .image
mkdir -p .image/app/.next
cp -a "$root/.next/standalone/." .image/app/
cp -a "$root/.next/static" .image/app/.next/static
cp -a "$root/public" .image/app/public
cp image/Dockerfile image/run.sh .image/

echo "Image folder ready: infra/.image"
