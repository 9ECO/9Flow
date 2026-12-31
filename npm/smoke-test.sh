#!/bin/sh
# Installs the packed packages the way a person would and starts the app through them. Needs a Mac with a screen session.
set -eu
packs=$(cd "$(dirname "$0")/../target/npm" && pwd)
dir=$(mktemp -d)
cd "$dir"
# Both by file, because this version is not on npm yet.
npm install --no-audit --no-fund --prefix "$dir" "$packs"/9eco-9flow-darwin-*.tgz "$packs"/9flow-*.tgz
codesign --verify --strict node_modules/@9eco/9flow-darwin-*/9Flow.app
flow=node_modules/.bin/9flow
"$flow" help | grep -q "9flow list_flows"
code=0; "$flow" click >/dev/null 2>&1 || code=$?
[ "$code" = 2 ] || { echo "expected exit code 2 for wrong use, got $code"; exit 1; }

# The app itself, started in the background by its MCP command, in a home folder of its own.
mkdir home
hello='{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"smoke-test","version":"1"}}}'
{ echo "$hello"; sleep 45; } | "$flow" mcp --home "$dir/home" > answer.txt 2> errors.txt &
tries=0
until grep -q '"serverInfo"' answer.txt; do
  tries=$((tries + 1))
  [ "$tries" -lt 45 ] || { echo "9Flow did not answer"; cat answer.txt errors.txt; exit 1; }
  sleep 1
done
pkill -f "$dir/home" || true
echo "ok: installed, signed, commands and MCP answer"
