<template>
  <section id="pakketten" class="pakketten">
    <div class="wrap">
      <h2 class="kop-l"><span class="groen">Onze</span> pakketten</h2>
      <p class="intro">Kies wat het dichtst bij je plan ligt, van een basissite tot een uitgebreide webshop. 24/7 support zit overal bij.</p>
      <ul class="kaarten">
        <li v-for="p in pakketten" :id="p.id" :key="p.naam" class="kaart">
          <h3 class="kop-m">{{ p.naam }}</h3>
          <p class="kaart__voor">{{ p.voor }}</p>
          <ul class="punten">
            <li v-for="punt in p.punten" :key="punt">{{ punt }}</li>
          </ul>
          <a href="#contact" class="knop kaart__knop">{{ p.actie }}</a>
        </li>
      </ul>
    </div>
  </section>
</template>

<script>
export default {
  name: "Pakketten",
  data() {
    return {
      pakketten: [
        {
          naam: "E-commerce",
          voor: "Je wilt producten verkopen via je eigen webshop.",
          punten: ["CMS-systeem", "Adminpaneel", "Statistieken", "Koppeling met bezorgdiensten", "Gericht op conversie", "24/7 support"],
          actie: "Vraag een webshop aan"
        },
        {
          naam: "Website",
          voor: "Je wilt online laten zien wat je doet en gevonden worden.",
          punten: ["Zakelijke mail", "Geoptimaliseerd voor mobiel", "Koppeling met social media", "Geoptimaliseerd voor Google", "24/7 support"],
          actie: "Vraag een website aan"
        },
        {
          naam: "App",
          voor: "Je hebt een idee dat op de telefoon van je klant hoort.",
          punten: ["Maatwerk", "Voor elk apparaat", "Optimale snelheid", "In de Play Store en App Store", "24/7 support"],
          actie: "Vraag een app aan"
        },
        {
          id: "hosting",
          naam: "Hosting en onderhoud",
          voor: "Je site staat er al en moet veilig en snel blijven draaien.",
          punten: ["99,9% uptime", "Onbeperkt dataverkeer", "SSL-certificaat", "Maandelijkse back-ups", "Google-optimalisatie", "24/7 support"],
          actie: "Vraag hosting aan"
        }
      ]
    }
  }
}
</script>

<style scoped>
.pakketten { position: relative; padding-block: clamp(3rem, 6vw, 5rem) var(--sectie); }
.intro { margin-top: 1.25rem; }
.kaarten { display: grid; gap: 1.25rem; margin-top: clamp(2.5rem, 4vw, 3.5rem); }
.kaart { display: flex; flex-direction: column; padding: 1.75rem; border: 1px solid rgba(24, 199, 41, .35); border-radius: 1.5rem; background: #000; }
.kaart__voor { margin-top: .6rem; color: var(--grijs); line-height: 1.45; }
.punten { flex: 1; display: grid; gap: .8rem; align-content: start; margin: 1.5rem 0 1.75rem; padding-top: 1.5rem; border-top: 1px solid var(--lijn); }
.punten li { display: flex; gap: .8rem; line-height: 1.4; }
.punten li::before { content: ''; flex: none; width: .85rem; height: .85rem; margin-top: .28em; border: 2px solid var(--ring); border-radius: 50%; }
.kaart__knop { padding-inline: 1rem; text-align: center; }
@media (min-width: 40rem) { .kaarten { grid-template-columns: 1fr 1fr; } }
@media (min-width: 75rem) { .kaarten { grid-template-columns: repeat(4, 1fr); } .kaart .kop-m { min-height: 2.5em; } .kaart__voor { min-height: 3em; } }
</style>
