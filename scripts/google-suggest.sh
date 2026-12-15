#!/bin/bash
# Google autocomplete suggestions for seed keywords (free, no login).
# Aditya's rule (15 Dec 2026): before adding a keyword to the site or a blog,
# look up what Google suggests around it and work the fitting ones into the page.
# Usage: pipeline/seo/google-suggest.sh [-g us|gb] "seed one" "seed two" ...
GL=us
if [ "$1" = "-g" ]; then GL="$2"; shift 2; fi
for q in "$@"; do
  out=$(curl -s -m 15 -A "Mozilla/5.0" -G "https://suggestqueries.google.com/complete/search" \
    --data-urlencode "client=firefox" --data-urlencode "hl=en" --data-urlencode "gl=$GL" \
    --data-urlencode "q=$q" | iconv -f latin1 -t utf-8 2>/dev/null)
  list=$(printf '%s' "$out" | python3 -I -c 'import sys,json
try:
    d=json.loads(sys.stdin.read()); print("; ".join(x for x in d[1] if x!=d[0]))
except Exception as e:
    print("ERROR: no suggestions returned")')
  printf -- '- **%s** (%s): %s\n' "$q" "$GL" "$list"
done
