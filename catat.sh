#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

if [ $# -eq 0 ]; then
  echo 'Pakai: ./catat.sh "apa yang dikerjakan hari ini"'
  exit 1
fi

tanggal=$(date +%F)
file="catatan/$tanggal.md"
mkdir -p catatan
[ -f "$file" ] || printf '# %s\n\n' "$tanggal" > "$file"
printf -- '- %s\n' "$*" >> "$file"

git add "$file"
git commit -m "catatan $tanggal: $*"
git push
