#!/usr/bin/env bash
# Fails if the build output lost something the app or the law depends on.
set -euo pipefail
d=${1:-dist}
test -f "$d/_worker.js/index.js"
# The app links to these two; they must never disappear.
for p in privacy support de/privacy de/support legal; do test -f "$d/$p/index.html"; done
# Provider identification (§ 5 DDG) is a legal requirement.
grep -q 'DDG' "$d/de/impressum/index.html"
grep -q 'DE350246630' "$d/de/impressum/index.html"
echo "build output ok"
