#!/bin/sh
# Run a pipeline script with the project venv if present, else a working python3.
# (On this machine /usr/bin/python3 may be blocked by an unaccepted Xcode licence; fall back to CommandLineTools.)
DIR="$(cd "$(dirname "$0")/.." && pwd)"
if [ -x "$DIR/.venv/bin/python" ]; then PY="$DIR/.venv/bin/python"
elif [ -x /Library/Developer/CommandLineTools/usr/bin/python3 ]; then PY=/Library/Developer/CommandLineTools/usr/bin/python3
else PY=python3; fi
exec "$PY" "$@"
