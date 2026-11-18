#!/usr/bin/env bash
set -euo pipefail

IMAGE=nestnepaldev/nestsms-repository
VPS=adminuser@5.223.43.229
PORT=2222
DEPLOY_DIR=/home/adminuser/nestsms
BRANCH=development

# ---------- local checks ----------
[ "$(git rev-parse --abbrev-ref HEAD)" = "$BRANCH" ] || { echo "Not on $BRANCH"; exit 1; }
[ -z "$(git status --porcelain)" ] || { echo "Uncommitted changes. Commit or stash first."; exit 1; }
git pull --ff-only
SHA=$(git rev-parse HEAD)
echo "Deploying commit $SHA"

grep -q '"https://index.docker.io/v1/"' ~/.docker/config.json 2>/dev/null || docker login -u nestnepaldev

# ---------- build and push (amd64 for the VPS) ----------
docker buildx build \
  --platform linux/amd64 \
  -f ./Dockerfile \
  -t "$IMAGE:landing-dev" \
  -t "$IMAGE:landing-dev-sha-$SHA" \
  --push .

# ---------- deploy on the VPS (one SSH session, one password prompt) ----------
ssh -p "$PORT" "$VPS" bash -s -- "$IMAGE" "$SHA" "$DEPLOY_DIR" <<'REMOTE'
set -euo pipefail
IMAGE=$1; SHA=$2; DIR=$3
PROD=$IMAGE:landing-dev
PREV=$IMAGE:landing-dev-previous
NEW=$IMAGE:landing-dev-sha-$SHA

cd "$DIR"

# same lock as the CI workflows; released automatically when this session ends
exec 9>/tmp/nestsms-deploy.lock
echo "Waiting for deploy lock..."
flock -w 600 9

docker pull "$NEW" || { echo "Pull failed. Run 'docker login -u nestnepaldev' on the VPS once."; exit 1; }

# keep the current image for rollback
if docker image inspect "$PROD" >/dev/null 2>&1; then docker tag "$PROD" "$PREV"; fi

docker tag "$NEW" "$PROD"
docker rmi "$NEW" >/dev/null

if ! docker compose up -d --no-build --no-deps --force-recreate --wait --wait-timeout 300 landing; then
  echo "Deploy failed. Logs:"
  docker compose logs --tail 100 landing || true
  echo "Rolling back..."
  docker tag "$PREV" "$PROD"
  docker compose up -d --no-build --no-deps --force-recreate --wait --wait-timeout 120 landing
  echo "Rolled back to the previous image."
  exit 1
fi

docker compose ps landing
docker image prune -f >/dev/null
echo "Landing deployed: $SHA"
REMOTE
