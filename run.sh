#!/usr/bin/env bash
# Launch the Tonnetz app's dev server and open it in the browser.
#   ./run.sh           dev server with hot reload (default)
#   ./run.sh build     production build, then serve dist/ locally
set -euo pipefail
cd "$(dirname "$0")"

# Install dependencies on first run, or when package-lock.json has changed.
if [ ! -d node_modules ] || [ package-lock.json -nt node_modules ]; then
  npm install
  touch node_modules
fi

case "${1:-dev}" in
  dev)   exec npx vite --open ;;
  build) npm run build && exec npx vite preview --open ;;
  *)     echo "usage: $0 [dev|build]" >&2; exit 1 ;;
esac
