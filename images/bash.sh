#!/usr/bin/env bash
set -euo pipefail

BACKUP_DIR="./_placeholders_backup"
mkdir -p "$BACKUP_DIR"

# Format: ["filename"]="search query|crop_gravity"
declare -A TARGETS=(
  ["teacher-1.jpg"]="male professor portrait headshot|North"
  ["teacher-2.jpg"]="female teacher portrait smiling|North"
  ["teacher-3.jpg"]="man lecturer portrait|North"
  ["course-1.jpg"]="software programming code screen|Center"
  ["course-2.jpg"]="ui ux design sketch workspace|Center"
  ["course-3.jpg"]="data science analytics laptop|Center"
  ["auth.jpg"]="college student studying library|Center"
  ["banner.jpg"]="modern university campus library|Center"
  ["video-preview.jpg"]="online course video lecture laptop|Center"
)

get_dimensions() {
  local img="$1"
  if command -v identify >/dev/null 2>&1; then
    identify -format "%wx%h" "$img"
  else
    python3 -c '
import struct, sys
with open(sys.argv[1], "rb") as f: data = f.read()
i = 2
while i < len(data):
    while data[i] == 0xFF: i += 1
    marker = data[i]; i += 1
    if marker in (0xC0, 0xC1, 0xC2):
        h, w = struct.unpack(">HH", data[i+3:i+7])
        print(f"{w}x{h}"); break
    i += struct.unpack(">H", data[i:i+2])[0]
' "$img"
  fi
}

resize_and_crop() {
  local src="$1" dst="$2" dims="$3" gravity="$4"
  if command -v magick >/dev/null 2>&1; then
    magick "$src" -resize "${dims}^" -gravity "$gravity" -extent "$dims" -quality 90 "$dst"
  elif command -v convert >/dev/null 2>&1; then
    convert "$src" -resize "${dims}^" -gravity "$gravity" -extent "$dims" -quality 90 "$dst"
  else
    python3 -c '
from PIL import Image, ImageOps
import sys
w, h = map(int, sys.argv[3].split("x"))
centering = (0.5, 0.2) if sys.argv[4] == "North" else (0.5, 0.5)
img = Image.open(sys.argv[1]).convert("RGB")
ImageOps.fit(img, (w, h), method=Image.Resampling.LANCZOS, centering=centering).save(sys.argv[2], "JPEG", quality=90)
' "$src" "$dst" "$dims" "$gravity"
  fi
}

for file in "${!TARGETS[@]}"; do
  if [[ ! -f "$file" ]]; then
    echo "Skipping $file (not found)"
    continue
  fi

  IFS='|' read -r query gravity <<< "${TARGETS[$file]}"
  dims=$(get_dimensions "$file")
  width="${dims%x*}"
  height="${dims#*x}"

  if (( width > height )); then
    aspect="wide"
  elif (( height > width )); then
    aspect="tall"
  else
    aspect="square"
  fi

  cp -n "$file" "$BACKUP_DIR/$file"
  echo "Searching '$query' -> $file ($dims, $aspect)..."

  encoded_q=$(python3 -c "import urllib.parse, sys; print(urllib.parse.quote(sys.argv[1]))" "$query")
  api_url="https://api.openverse.org/v1/images/?q=${encoded_q}&aspect_ratio=${aspect}&extension=jpg&page_size=10"

  # Try candidate URLs until one downloads cleanly
  candidates=$(curl -fsSL -A "Mozilla/5.0 (WebsiteAssetFetcher/1.0)" "$api_url" | python3 -c '
import sys, json
data = json.load(sys.stdin)
for item in data.get("results", []):
    if item.get("url"):
        print(item["url"])
')

  success=0
  tmp_file=$(mktemp /tmp/asset_XXXXXX.jpg)

  while IFS= read -r img_url; do
    [[ -z "$img_url" ]] && continue
    if curl -fsSL -m 15 -A "Mozilla/5.0" "$img_url" -o "$tmp_file" && [[ -s "$tmp_file" ]]; then
      if resize_and_crop "$tmp_file" "$file" "$dims" "$gravity" 2>/dev/null; then
        echo "  -> Replaced $file"
        success=1
        break
      fi
    fi
  done <<< "$candidates"

  rm -f "$tmp_file"

  if [[ $success -eq 0 ]]; then
    echo "  -> Warning: Could not fetch a valid image for $file, kept original."
  fi

  sleep 1 # Respect Openverse anonymous rate limit
done

echo "Done! Originals backed up in $BACKUP_DIR/"
