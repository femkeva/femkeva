#!/usr/bin/env bash
# Download media from the original Canva site into docs/assets/ (skips files already present).
set -euo pipefail
BASE="https://puffin-dmskxd.my.canva.site"
DEST="$(dirname "$0")/../docs/assets"
mkdir -p "$DEST"
grep -v '^#' "$(dirname "$0")/assets.txt" | while read -r name path; do
  [ -z "$name" ] && continue
  [ -s "$DEST/$name" ] && continue
  echo "fetch $name"
  curl -fsSL --retry 3 -o "$DEST/$name" "$BASE/$path"
done
