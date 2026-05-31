#!/usr/bin/env bash
set -euo pipefail

APP_NAME="${1:-bee-you-skincare}"
GITHUB_REPO="${GITHUB_REPO:-$APP_NAME}"
GITHUB_VISIBILITY="${GITHUB_VISIBILITY:-public}"
VERCEL_PROJECT="${VERCEL_PROJECT:-$APP_NAME}"

case "$GITHUB_VISIBILITY" in
  public) VISIBILITY_FLAG="--public" ;;
  private) VISIBILITY_FLAG="--private" ;;
  internal) VISIBILITY_FLAG="--internal" ;;
  *)
    echo "GITHUB_VISIBILITY must be public, private, or internal."
    exit 1
    ;;
esac

if ! command -v git >/dev/null 2>&1; then
  echo "git is required."
  exit 1
fi

if ! command -v gh >/dev/null 2>&1; then
  echo "GitHub CLI is required. Install it, then run: gh auth login"
  exit 1
fi

if ! gh auth status >/dev/null 2>&1; then
  echo "GitHub CLI is not authenticated. Run: gh auth login"
  exit 1
fi

if ! command -v vercel >/dev/null 2>&1; then
  npm install -g vercel
fi

if ! vercel whoami >/dev/null 2>&1; then
  echo "Vercel CLI is not authenticated. Run: vercel login"
  exit 1
fi

if [ ! -d .git ]; then
  git init
fi

git add .
if ! git diff --cached --quiet; then
  git commit -m "Initial BEE YOU storefront"
else
  echo "No changes to commit."
fi

git branch -M main

if ! git remote get-url origin >/dev/null 2>&1; then
  gh repo create "$GITHUB_REPO" "$VISIBILITY_FLAG" --source=. --remote=origin --push
else
  git push -u origin main
fi

SCOPE_ARGS=()
if [ -n "${VERCEL_SCOPE:-}" ]; then
  SCOPE_ARGS=(--scope "$VERCEL_SCOPE")
fi

vercel link --yes --project "$VERCEL_PROJECT" "${SCOPE_ARGS[@]}"
vercel pull --yes --environment=production "${SCOPE_ARGS[@]}"
DEPLOYMENT_URL="$(vercel deploy --prod --yes "${SCOPE_ARGS[@]}")"

echo "Production deployment: $DEPLOYMENT_URL"
