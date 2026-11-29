#!/usr/bin/env bash
# Serve the curriculum locally so lesson progress is stored consistently.
set -euo pipefail
cd "$(dirname "$0")"
PORT="${1:-8000}"
echo "Foundry Foundations: http://localhost:${PORT}"
echo "Press Ctrl+C to stop."
exec python3 -m http.server "$PORT"
