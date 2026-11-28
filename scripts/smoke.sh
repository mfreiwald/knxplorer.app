#!/usr/bin/env bash
# Smoke test against a deployed site: ./scripts/smoke.sh https://knxplorer.app
set -euo pipefail
base=${1:?usage: smoke.sh <base-url>}
c() { curl -sS --retry 5 --retry-delay 3 --retry-all-errors "$@"; }

# Pages the app links to.
ok() { # ok <accept-language> <path>
  code=$(c -o /dev/null -w '%{http_code}' -H "Accept-Language: $1" -A 'Mozilla/5.0' "$base$2")
  [ "$code" = 200 ] || { echo "$2 ($1) returned $code"; exit 1; }
}
for p in / /privacy /support /legal; do ok 'en-US,en;q=0.9' "$p"; done
for p in /de /de/privacy /de/support /de/impressum; do ok 'de-DE,de;q=0.9' "$p"; done

# Language follows the system: German browser on / → /de, English browser on /de → /.
loc=$(c -o /dev/null -w '%{redirect_url}' -H 'Accept-Language: de-DE,de;q=0.9' -A 'Mozilla/5.0' "$base/")
case "$loc" in */de) ;; *) echo "de redirect wrong: '$loc'"; exit 1;; esac
loc=$(c -o /dev/null -w '%{redirect_url}' -H 'Accept-Language: en-US,en;q=0.9' -A 'Mozilla/5.0' "$base/de/privacy")
case "$loc" in */privacy) ;; *) echo "en redirect wrong: '$loc'"; exit 1;; esac

# Crawlers are never redirected (both languages stay indexable).
code=$(c -o /dev/null -w '%{http_code}' -H 'Accept-Language: de-DE' -A 'Googlebot/2.1' "$base/")
[ "$code" = 200 ] || { echo "bot got $code"; exit 1; }

# Imprint is served.
c -o /tmp/impressum.html -H 'Accept-Language: de-DE' -A 'Mozilla/5.0' "$base/de/impressum"
grep -q 'DDG' /tmp/impressum.html
echo "smoke ok: $base"
