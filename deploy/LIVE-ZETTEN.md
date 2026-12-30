# Live zetten op de VPS van Huizenbot

De site draait in een eigen container. De Caddy van Huizenbot ontvangt al het verkeer op de server en stuurt
`visionarypartners.nl` door naar die container. Caddy regelt ook het beveiligingscertificaat.

## 1. Domein (bij Mijndomein)

Zet de A-records van `visionarypartners.nl` en `www` op het IP-adres van de VPS, hetzelfde adres als `huizenbot.nl`.
Staan er AAAA-records, haal die dan weg, tenzij ze naar deze server wijzen. Laat de MX- en TXT-records staan, die zijn voor je mail.

## 2. Eenmalig op de server

Log in met de gebruiker waarmee Huizenbot draait en voer dit uit, als de site in `master` staat:

```bash
git clone https://github.com/iaachboun/VisionaryPartners.git /opt/visionarypartners
```

```bash
sh /opt/visionarypartners/deploy/installeer.sh
```

Huizenbot is daarbij een paar seconden niet bereikbaar. Reageert het daarna niet, dan zet het script alles vanzelf terug.

## 3. Automatisch live bij elke merge

Maak op de server een aparte sleutel, die alleen deze site mag bijwerken:

```bash
ssh-keygen -t ed25519 -N "" -C "visionarypartners-deploy" -f ~/.ssh/vp_deploy
```

```bash
echo "restrict,command=\"sh /opt/visionarypartners/deploy/update.sh\" $(cat ~/.ssh/vp_deploy.pub)" >> ~/.ssh/authorized_keys
```

Zet in [de geheimen van deze repository](https://github.com/iaachboun/VisionaryPartners/settings/secrets/actions) dezelfde
`VPS_HOST`, `VPS_USER`, `VPS_HOST_KEY` (en `VPS_PORT`, als je die gebruikt) als bij Huizenbot. `VPS_SSH_KEY` is de nieuwe sleutel:

```bash
cat ~/.ssh/vp_deploy
```

Haal het geheime deel daarna van de server:

```bash
rm ~/.ssh/vp_deploy
```

Deel die sleutel nergens anders, ook niet in een chat.

## Terugdraaien

Haal in `/opt/huizenbot/deploy` de bestanden `docker-compose.override.yml` en `Caddyfile.server` weg en draai daar
`docker compose up -d web`. Huizenbot draait dan weer precies zoals voorheen.
