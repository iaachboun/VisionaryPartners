#!/bin/sh
# Eenmalig op de server: zet deze site naast Huizenbot. Zie deploy/LIVE-ZETTEN.md.
# Aan de bestanden van Huizenbot verandert niets; er komen twee bestanden bij in /opt/huizenbot/deploy.
# Werkt Huizenbot daarna niet, dan gaan die twee weer weg en start Huizenbot zoals het was.
set -eu

main() {
  hier=$(cd "$(dirname "$0")" && pwd)
  huizenbot=${HUIZENBOT_DIR:-/opt/huizenbot}/deploy

  [ -f "$huizenbot/docker-compose.yml" ] || { echo "Huizenbot niet gevonden in $huizenbot." >&2; exit 1; }
  for f in docker-compose.override.yml Caddyfile.server; do
    if [ -e "$huizenbot/$f" ] && ! cmp -s "$huizenbot/$f" "$hier/huizenbot/$f"; then
      echo "$huizenbot/$f bestaat al met een andere inhoud. Niets veranderd." >&2
      exit 1
    fi
  done

  echo "== site bouwen en starten"
  docker network inspect web > /dev/null 2>&1 || docker network create web
  (cd "$hier/.." && docker compose up -d --build)

  cd "$huizenbot"
  echo "== nieuwe Caddy-instellingen controleren"
  docker compose run --rm --no-deps -T \
    -v "$hier/huizenbot/Caddyfile.server:/etc/caddy/Caddyfile.server:ro" \
    web caddy validate --config /etc/caddy/Caddyfile.server --adapter caddyfile

  echo "== Caddy van Huizenbot opnieuw starten (Huizenbot is een paar seconden weg)"
  cp "$hier/huizenbot/docker-compose.override.yml" "$hier/huizenbot/Caddyfile.server" .
  if docker compose up -d --no-deps web && werkt; then
    echo "== klaar: Huizenbot werkt en deze site draait ernaast"
  else
    echo "Huizenbot reageert niet goed. Ik zet het terug zoals het was." >&2
    rm -f docker-compose.override.yml Caddyfile.server
    docker compose up -d --no-deps web
    exit 1
  fi
}

# Haalt Huizenbot op via de eigen server, tot 30 seconden lang.
werkt() {
  domein=$(docker compose exec -T web printenv DOMAIN) || return 1
  for _ in 1 2 3 4 5 6 7 8 9 10; do
    if curl -fsS -m 10 -o /dev/null --resolve "$domein:443:127.0.0.1" "https://$domein/"; then return 0; fi
    sleep 3
  done
  return 1
}

main "$@"
exit
