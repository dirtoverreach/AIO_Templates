#!/usr/bin/env bash
# deploy/deploy.sh
# Builds and deploys any or all template sites to the Linode server.
#
# Usage:
#   ./deploy/deploy.sh              # deploy everything
#   ./deploy/deploy.sh hub          # deploy only the hub
#   ./deploy/deploy.sh realtor      # deploy only the realtor template
#
# Requirements: rsync, SSH key access to the Linode server.
# On Windows: run from Git Bash or WSL.
#
# ─── TO ADD A NEW TEMPLATE ──────────────────────────────────────────────────
#  1. Add one entry to SITES below  (["name"]="/local/path")
#  2. Add one entry to templates.js in the hub src/config/
#  3. Copy deploy/sites/_template.conf.example → deploy/sites/<name>.conf
#     and fill in SUBDOMAIN + REMOTE_DIR
# ────────────────────────────────────────────────────────────────────────────

set -euo pipefail

LINODE_USER="jdiveley"
LINODE_HOST="172.233.208.84"
REMOTE_BASE="/var/www/templates"

declare -A SITES=(
  ["hub"]="D:/github/Templates/AIO_Templates"
  ["foodtruck"]="D:/github/Templates/foodtruck-template"
  ["lawyer"]="D:/github/Templates/lawyer"
  ["realtor"]="D:/github/Templates/realtor-template"
)

deploy_site() {
  local name="$1"
  local local_path="${SITES[$name]}"

  if [[ ! -d "$local_path" ]]; then
    echo "ERROR: Directory not found: $local_path"
    exit 1
  fi

  echo ""
  echo "==> [$name] Building..."
  (cd "$local_path" && npm run build)

  echo "==> [$name] Syncing to $LINODE_HOST:$REMOTE_BASE/$name/ ..."
  rsync -avz --delete \
    "$local_path/dist/" \
    "$LINODE_USER@$LINODE_HOST:$REMOTE_BASE/$name/"

  echo "==> [$name] Done."
}

TARGET="${1:-all}"

if [[ "$TARGET" == "all" ]]; then
  for name in "${!SITES[@]}"; do
    deploy_site "$name"
  done
else
  if [[ -z "${SITES[$TARGET]+x}" ]]; then
    echo "Unknown target: '$TARGET'"
    echo "Available targets: all ${!SITES[*]}"
    exit 1
  fi
  deploy_site "$TARGET"
fi

echo ""
echo "======================================"
echo "  Deploy complete."
echo "  If nginx config changed, reload it:"
echo "  ssh $LINODE_USER@$LINODE_HOST 'sudo nginx -t && sudo systemctl reload nginx'"
echo "======================================"
