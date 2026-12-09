#!/bin/sh
# Bản demo xem trước (artifact): đường dẫn tương đối, đổi _astro -> assets.
set -e
OUT=${1:-../melissa-demo}
npx astro build
DEMO_VIEWER=xem-song-song.html node scripts/demo-relative.mjs dist "$OUT"
cp scripts/demo-viewer.html "$OUT/xem-song-song.html"
mv "$OUT/_astro" "$OUT/assets"
grep -rl "_astro/" "$OUT" | xargs -r perl -pi -e 's|_astro/|assets/|g'
