<template>
  <section id="pakketten" class="pakketten">
    <div class="wrap">
      <h2 class="kop-l">Wat heb je nodig?</h2>
      <p class="intro">
        Kies wat het dichtst bij je plan ligt, van een basissite tot een uitgebreide webshop.
        24/7 support zit overal bij.
      </p>

      <ul class="lijst">
        <li v-for="p in pakketten" :id="p.id" :key="p.naam" class="pakket" :class="{ 'pakket--doorlopend': p.id }">
          <div class="wat">
            <h3>{{ p.naam }}</h3>
            <p>{{ p.voor }}</p>
          </div>
          <ul class="punten">
            <li v-for="punt in p.punten" :key="punt">
              {{ punt }}
            </li>
          </ul>
          <a href="#contact" class="knop vraag">{{ p.actie }}</a>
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
.pakketten { background: var(--papier); color: var(--inkt); padding-block: 0; }
.pakketten :focus-visible { outline-color: #000; }
.intro { margin-top: 1.5rem; }

.lijst { margin-top: clamp(2.5rem, 5vw, 4.5rem); }
.pakket {
  display: grid; gap: 1.5rem;
  padding-block: clamp(2rem, 3.5vw, 3.25rem);
  border-top: 2px solid #000;
}
h3 {
  font-family: var(--kop); font-weight: 700; letter-spacing: -.02em;
  font-size: clamp(1.7rem, 2.7vw, 2.4rem); line-height: 1.1;
}
.wat p { margin-top: .8rem; max-width: 24em; font-size: 1.125rem; line-height: 1.45; }

.punten { display: grid; gap: .5rem 1.5rem; align-content: start; }
.punten li { display: flex; gap: .6rem; line-height: 1.4; }
/* de punt uit het logo als opsommingsteken */
.punten li::before { content: ''; flex: none; width: .7rem; height: .7rem; margin-top: .38em; border-radius: 50%; background: var(--merk); box-shadow: 0 0 0 1.5px var(--inkt); }
.pakket--doorlopend .punten li::before { box-shadow: none; }

.vraag { justify-self: start; background: var(--inkt); border-color: var(--inkt); color: #fff; }
.vraag:hover { background: var(--merk); border-color: var(--inkt); color: var(--inkt); }

/* hosting is geen bouwproject maar loopt door, dus een eigen vlak */
.pakket--doorlopend {
  border-top: 0;
  background: var(--antraciet);
  color: #fff;
  padding-bottom: clamp(3.5rem, 6vw, 5.5rem);
  /* kleur loopt door tot de schermrand, ook op brede schermen */
  box-shadow: 0 0 0 100vmax var(--antraciet);
  clip-path: inset(0 -100vmax);
}
.pakket--doorlopend .vraag { background: var(--merk); border-color: var(--merk); color: var(--inkt); }
.pakket--doorlopend .vraag:hover { background: #fff; border-color: #fff; }
.pakket--doorlopend :focus-visible { outline-color: #fff; }

@media (min-width: 30rem) {
  .punten { grid-template: repeat(3, auto) / 1fr 1fr; grid-auto-flow: column; }
}
@media (min-width: 48rem) {
  .pakket { grid-template-columns: 5fr 6fr; column-gap: 2.5rem; }
  .vraag { grid-column: 2; }
}
@media (min-width: 75rem) {
  .pakket { grid-template-columns: 4.5fr 6.5fr 15rem; align-items: start; }
  .punten { padding-top: .5rem; }
  .vraag { grid-column: 3; justify-self: stretch; padding-inline: 1rem; }
}
</style>
