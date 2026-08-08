#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"

if [[ $# -lt 1 ]]; then
  echo "usage: $0 <zip>" >&2
  exit 1
fi
ZIP="$1"

if [[ ! -f "$ZIP" ]]; then
  echo "zip not found: $ZIP" >&2
  exit 1
fi

rm -rf tampermonkey
mkdir -p tampermonkey
python3 - "$ZIP" tampermonkey <<'PY'
import sys, zipfile

zip_path, out_dir = sys.argv[1], sys.argv[2]
with zipfile.ZipFile(zip_path) as z:
    z.extractall(out_dir)
PY

git add -A tampermonkey
git commit -m "chore(tampermonkey): backup by scripts"
