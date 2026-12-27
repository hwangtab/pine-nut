#!/usr/bin/env bash
# Supabase CLI wrapper for hosted (remote) commands.
#
# The access token lives in Vercel as SUPABASE_ACCESS_TOKEN (Config, not Secret)
# so it can be pulled locally. `vercel env pull` writes values with a trailing
# literal "\n", so strip that before passing the token to the CLI.
#
# Usage:
#   npm run db:migrations              # migration list --remote
#   npm run db:push -- --dry-run       # preview pending migrations
#   npm run db:push                    # apply pending migrations
set -euo pipefail

cd "$(dirname "$0")/.."

read_token() {
  [ -f .env.local ] || return 0
  grep '^SUPABASE_ACCESS_TOKEN=' .env.local 2>/dev/null \
    | tail -1 \
    | cut -d= -f2- \
    | sed -e 's/^"//' -e 's/"$//' -e 's/\\n$//' \
    | tr -d '\r\n'
}

TOKEN="$(read_token || true)"

# Missing, or a sensitive Vercel variable pulled as "[SENSITIVE]" placeholder.
if [ -z "$TOKEN" ] || [ "$TOKEN" = "[SENSITIVE]" ]; then
  if command -v vercel >/dev/null 2>&1; then
    echo "SUPABASE_ACCESS_TOKEN not found in .env.local — pulling production env from Vercel..." >&2
    vercel env pull .env.local --environment=production --yes >&2
    TOKEN="$(read_token || true)"
  fi
fi

if [ -z "$TOKEN" ] || [ "$TOKEN" = "[SENSITIVE]" ]; then
  echo "SUPABASE_ACCESS_TOKEN is missing. Add it to Vercel as a Config (not Secret) variable and run: vercel env pull .env.local --environment=production --yes" >&2
  exit 1
fi

# Pin the CLI version so a new release cannot silently change config parsing.
SUPABASE_ACCESS_TOKEN="$TOKEN" exec npx --yes supabase@3.8.0 "$@"
