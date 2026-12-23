#!/bin/sh
# Starts the Next.js server on Lambda. Lambda's disk is read-only except
# /tmp, and Next.js writes its page cache into .next, so the server runs from
# a copy in /tmp. Only .next is copied (a few MB); the rest is linked.
set -eu

rm -rf /tmp/app
mkdir -p /tmp/app
cp -R /app/.next /tmp/app/.next
cp /app/server.js /app/package.json /tmp/app/
ln -s /app/node_modules /tmp/app/node_modules
ln -s /app/public /tmp/app/public

cd /tmp/app
exec node server.js
