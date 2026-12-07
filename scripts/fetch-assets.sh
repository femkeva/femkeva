#!/usr/bin/env bash
# Downloads photos, videos and fonts from the old Canva site into docs/.
# Files that are already there are not downloaded again.
set -euo pipefail
BASE="https://puffin-dmskxd.my.canva.site"
DOCS="$(dirname "$0")/../docs"
grep -v '^#' "$(dirname "$0")/assets.txt" | while read -r name path; do
  [ -z "$name" ] && continue
  [ -s "$DOCS/$name" ] && continue
  mkdir -p "$(dirname "$DOCS/$name")"
  echo "fetch $name"
  curl -fsSL --retry 3 -o "$DOCS/$name" "$BASE/$path"
done
