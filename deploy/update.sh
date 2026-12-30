#!/bin/sh
# Zet de nieuwste versie van master live. Draait vanzelf via GitHub Actions, of met de hand:
#   sh /opt/visionarypartners/deploy/update.sh
# Alles staat in main(), zodat de shell het hele script heeft gelezen voordat git het eventueel vervangt.
set -eu

main() {
  cd "$(dirname "$0")/.."
  exec 9> /tmp/visionarypartners-update.lock
  flock -w 600 9
  GIT_TERMINAL_PROMPT=0 git pull --ff-only --quiet
  echo "== versie: $(git log -1 --format='%h %s')"
  docker compose up -d --build
}

main "$@"
exit
