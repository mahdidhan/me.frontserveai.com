#!/usr/bin/env bash
# Builds both documents into cv/build/. Needs LuaLaTeX (TeX Live 2023+) and the
# Source Sans 3 fonts from cv/fonts installed on the system (see README.md).
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p build
for doc in resume cv; do
  lualatex -interaction=nonstopmode -halt-on-error -output-directory=build "$doc.tex" >/dev/null
done
cp build/resume.pdf build/Mahdi-Hamed-Resume.pdf
cp build/cv.pdf build/Mahdi-Hamed-CV.pdf
echo "Built cv/build/Mahdi-Hamed-Resume.pdf and cv/build/Mahdi-Hamed-CV.pdf"
