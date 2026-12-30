<template>
  <div class="site">
    <section class="hero" data-s="top">
      <header class="kop">
        <button type="button" class="merk" aria-label="Trapgevel, naar boven" @click="naar('top')"><svg class="teken" viewBox="0 0 64 64" aria-hidden="true"><path d="M26 2h12v10h9v10h9v10h6v30H53A21 21 0 0 0 11 62H2V32h6V22h9V12h9Z"/><path d="M25.5 62a6.5 6.5 0 0 1 13 0Z"/><path d="M15.5 62a16.5 16.5 0 0 1 33 0M38.1 58.5L45.0 54.5M35.5 55.9L39.5 49.0M32.0 55.0L32.0 47.0M28.5 55.9L24.5 49.0M25.9 58.5L19.0 54.5" fill="none" stroke="currentColor" stroke-width="3"/></svg><span>Trapgevel</span></button>
        <nav aria-label="Hoofdmenu Trapgevel">
          <button v-for="n in nav" :key="n[0]" type="button" @click="naar(n[0])">{{ n[1] }}</button>
        </nav>
        <button type="button" class="knop klein" @click="naar('brengen')">Fiets brengen</button>
      </header>

      <div class="foto">
        <div class="vlak">
          <img :src="beeld.hero" width="1600" height="1000" alt="Rode stadsfiets met bruin zadel en bagagedrager, van opzij in een blauwe studio" />
          <button
            v-for="(d, k) in delen" :key="k" type="button" class="punt" :class="{ aan: deel === k, links: d.punt[0] > 74 }"
            :style="{ left: d.punt[0] + '%', top: d.punt[1] + '%' }" :aria-pressed="deel === k" @click="deel = k"
          ><span class="stip"></span><span class="label">{{ d.naam }}</span></button>
        </div>
      </div>

      <div class="inhoud">
        <div class="kreet">
          <h2>Lopend gebracht, fietsend naar huis</h2>
          <p>Fietsenmaker in Haarlem met vaste prijzen. Wijs op de fiets aan wat er stuk is.</p>
        </div>
        <div class="paneel">
          <fieldset class="soort">
            <legend>Soort fiets</legend>
            <label v-for="(s, i) in soorten" :key="s"><input type="radio" name="trapgevel-hero" :value="i" v-model="soort" /><span>{{ s }}</span></label>
          </fieldset>
          <div class="uitkomst" aria-live="polite">
            <h3>{{ huidig.naam }}</h3>
            <p class="klacht">{{ huidig.klacht }}</p>
            <p class="werk">{{ huidig.werk }}</p>
            <div class="bedrag"><strong>€ {{ huidig.prijs[soort] }}</strong><span>{{ huidig.duur }}</span></div>
          </div>
        </div>
      </div>
    </section>

    <section class="prijzen" data-s="prijzen">
      <div class="prijzen-kop">
        <h2>De prijs staat vast voordat we beginnen</h2>
        <p>Onderdelen, arbeid en btw zitten erin. Vinden we meer dan je dacht, dan bellen we voordat we verder sleutelen.</p>
        <fieldset class="soort">
            <legend>Soort fiets</legend>
            <label v-for="(s, i) in soorten" :key="s"><input type="radio" name="trapgevel-prijs" :value="i" v-model="soort" /><span>{{ s }}</span></label>
          </fieldset>
        <img :src="beeld.zadel" width="1200" height="1050" alt="Bruin leren zadel op een verchroomde zadelpen" loading="lazy" />
      </div>
      <table :class="'kies-' + soort">
        <thead><tr><th scope="col">Reparatie</th><th v-for="s in soorten" :key="s" scope="col">{{ s }}</th></tr></thead>
        <tbody>
          <tr v-for="r in lijst" :key="r[0]">
            <th scope="row">{{ r[0] }}<span>{{ r[1] }}</span></th><td>€ {{ r[2] }}</td><td>€ {{ r[3] }}</td><td>€ {{ r[4] }}</td>
          </tr>
        </tbody>
      </table>
    </section>

    <section class="beurt" data-s="beurt">
      <div class="beurt-kop">
        <h2>Wat er gebeurt bij een grote beurt</h2>
        <p>Je fiets staat een dag bij ons op de brug. Voor een {{ soorten[soort].toLowerCase() }} kost dat € {{ lijst[7][2 + soort] }}, versleten blokjes en kabels inbegrepen.</p>
      </div>
      <ul>
        <li v-for="c in controles" :key="c.naam">
          <img :src="c.src" width="960" height="1200" :alt="c.alt" loading="lazy" />
          <div><h3>{{ c.naam }}</h3><p>{{ c.tekst }}</p></div>
        </li>
      </ul>
    </section>

    <section class="tweedehands" data-s="tweedehands">
      <div class="th-kop">
        <h2>Tweedehands, wel nagekeken</h2>
        <p>Elke fiets krijgt eerst een grote beurt in onze werkplaats. Rij gerust een blokje om voordat je beslist.</p>
      </div>
      <ul>
        <li v-for="f in fietsen" :key="f.naam">
          <img :src="f.src" width="1200" height="900" :alt="f.alt" loading="lazy" />
          <div class="regel"><h3>{{ f.naam }}</h3><strong>€ {{ f.prijs }}</strong></div>
          <p>{{ f.info }}</p>
        </li>
      </ul>
    </section>

    <section class="brengen" data-s="brengen">
      <div class="zo">
        <h2>Zo breng je je fiets</h2>
        <ol>
          <li v-for="(s, i) in stappen" :key="s[0]"><b aria-hidden="true">{{ i + 1 }}</b><div><h3>{{ s[0] }}</h3><p>{{ s[1] }}</p></div></li>
        </ol>
      </div>
      <div class="open" data-s="tijden">
        <h3>Openingstijden</h3>
        <p class="nu">{{ nu }}</p>
        <dl>
          <div v-for="(t, i) in tijden" :key="t[0]" :class="{ vandaag: i === dag }"><dt>{{ t[0] }}</dt><dd>{{ t[1] ? t[1] + ' tot ' + t[2] : 'gesloten' }}</dd></div>
        </dl>
        <p>Wachten kan tot een uur voor sluitingstijd. De koffie staat aan.</p>
      </div>
    </section>

    <footer>
      <div class="merk"><svg class="teken" viewBox="0 0 64 64" aria-hidden="true"><path d="M26 2h12v10h9v10h9v10h6v30H53A21 21 0 0 0 11 62H2V32h6V22h9V12h9Z"/><path d="M25.5 62a6.5 6.5 0 0 1 13 0Z"/><path d="M15.5 62a16.5 16.5 0 0 1 33 0M38.1 58.5L45.0 54.5M35.5 55.9L39.5 49.0M32.0 55.0L32.0 47.0M28.5 55.9L24.5 49.0M25.9 58.5L19.0 54.5" fill="none" stroke="currentColor" stroke-width="3"/></svg><span>Trapgevel</span></div>
      <p>Fietsenmaker in Haarlem. Reparatie, onderhoud en tweedehands fietsen.</p>
      <nav aria-label="Voetmenu Trapgevel">
        <button v-for="n in nav" :key="n[0]" type="button" @click="naar(n[0])">{{ n[1] }}</button>
      </nav>
    </footer>
  </div>
</template>

<script>
import hero from './img/trapgevel/hero.webp'
import zadel from './img/trapgevel/zadel.webp'
import band from './img/trapgevel/band.webp'
import naaf from './img/trapgevel/naaf.webp'
import ketting from './img/trapgevel/ketting.webp'
import rem from './img/trapgevel/rem.webp'
import licht from './img/trapgevel/licht.webp'
import omafiets from './img/trapgevel/omafiets.webp'
import herenfiets from './img/trapgevel/herenfiets.webp'
import ebike from './img/trapgevel/ebike.webp'

export default {
  name: 'TrapgevelSite',
  data() {
    return {
      nav: [['prijzen', 'Prijzen'], ['beurt', 'Grote beurt'], ['tweedehands', 'Tweedehands'], ['tijden', 'Openingstijden']],
      beeld: { hero, zadel },
      soorten: ['Stadsfiets', 'E-bike', 'Bakfiets'],
      soort: 0,
      deel: 'ketting',
      /* punt: plek op de foto in procenten, berekend uit het 3D-model */
      delen: {
        band: { naam: 'Banden', klacht: 'Je band is na een nacht weer plat', werk: 'We zoeken eerst de oorzaak: vaak zit er nog glas in de buitenband. Daarna gaat er een nieuwe binnenband in.', prijs: ['22,50', '27,50', '32,50'], duur: 'Klaar in 20 minuten, je kunt erop wachten.', punt: [96.7, 68] },
        wiel: { naam: 'Spaken en velg', klacht: 'Je wiel slingert of er tikt iets', werk: 'We vervangen de gebroken spaak en spannen het wiel tot het weer recht loopt.', prijs: ['29,50', '34,50', '39,50'], duur: 'Klaar in 40 minuten, je kunt erop wachten.', punt: [84.25, 74] },
        ketting: { naam: 'Ketting', klacht: 'De ketting slaat door als je aanzet', werk: 'De ketting is dan uitgerekt en heeft de tandwielen meegenomen. We vervangen ketting, voorblad en achtertandwiel samen.', prijs: ['64,50', '84,50', '94,50'], duur: 'Voor 11.00 gebracht, dezelfde dag klaar.', punt: [56.6, 66.9] },
        trap: { naam: 'Trappers', klacht: 'Het kraakt bij elke omwenteling', werk: 'Meestal zijn de lagers van de trapas op. We zetten er een nieuwe trapas in en draaien de cranks vast.', prijs: ['54,50', '69,50', '69,50'], duur: 'Voor 11.00 gebracht, dezelfde dag klaar.', punt: [67.35, 70] },
        rem: { naam: 'Remmen', klacht: 'Je remt laat of het piept', werk: 'We stellen de remmen af en vervangen de kabel en de blokjes als die versleten zijn.', prijs: ['19,50', '24,50', '29,50'], duur: 'Klaar in 20 minuten, je kunt erop wachten.', punt: [80.8, 50.6] },
        licht: { naam: 'Verlichting', klacht: 'Je lamp doet het soms wel, soms niet', werk: 'Vaak is het een los draadje. Is de lamp op, dan zetten we er een ledlamp voor in de plaats.', prijs: ['24,50', '29,50', '29,50'], duur: 'Klaar in 15 minuten, je kunt erop wachten.', punt: [80.4, 39] },
        zadel: { naam: 'Zadel', klacht: 'Je zadel zakt onder het fietsen', werk: 'We maken de zadelpen schoon, zetten er een nieuwe klem op en stellen de hoogte op je beenlengte af.', prijs: ['14,50', '14,50', '14,50'], duur: 'Klaar in 10 minuten, je kunt erop wachten.', punt: [56.9, 28.6] },
        stuur: { naam: 'Stuur', klacht: 'Je stuur rammelt of draait zwaar', werk: 'Het balhoofd heeft speling of loopt droog. We vetten de lagers in en stellen ze opnieuw af.', prijs: ['17,50', '22,50', '27,50'], duur: 'Klaar in 25 minuten, je kunt erop wachten.', punt: [75.4, 30.2] }
      },
      lijst: [
        ['Lekke band voor', 'nieuwe binnenband', '17,50', '19,50', '22,50'],
        ['Lekke band achter', 'nieuwe binnenband', '22,50', '27,50', '32,50'],
        ['Buitenband achter', 'met anti-leklaag', '47,50', '57,50', '69,50'],
        ['Remmen', 'afstellen, kabel en blokjes', '19,50', '24,50', '29,50'],
        ['Spaak en wiel richten', 'per wiel', '29,50', '34,50', '39,50'],
        ['Ketting en tandwielen', 'voor en achter', '64,50', '84,50', '94,50'],
        ['Kleine beurt', 'nalopen, smeren, afstellen', '39,50', '54,50', '64,50'],
        ['Grote beurt', 'ook lagers, wielen en kabels', '79,50', '109,50', '129,50']
      ],
      controles: [
        { naam: 'Banden', src: band, alt: 'Buitenband met profiel, van dichtbij', tekst: 'We zoeken naar scheurtjes en glas en brengen de band op druk.' },
        { naam: 'Naaf en spaken', src: naaf, alt: 'Voornaaf met spaken en rode vork', tekst: 'De lagers krijgen nieuw vet, de spaken weer gelijke spanning.' },
        { naam: 'Ketting', src: ketting, alt: 'Kettingblad, crank en ketting', tekst: 'We meten de rek. Is hij 0,75 procent langer dan nieuw, dan gaat hij eraf.' },
        { naam: 'Remmen', src: rem, alt: 'Voorrem op een rode vork', tekst: 'Blokjes recht op de velg, kabels gesmeerd of vervangen.' },
        { naam: 'Verlichting', src: licht, alt: 'Verchroomde koplamp aan het balhoofd', tekst: 'Draden, contacten en lampen getest, voor en achter.' }
      ],
      fietsen: [
        { naam: 'Omafiets', prijs: '165', src: omafiets, alt: 'Donkergroene omafiets met bruin zadel en dichte kettingkast', info: 'Framemaat 53, 3 versnellingen, handremmen. Nieuwe banden.' },
        { naam: 'Herenfiets', prijs: '240', src: herenfiets, alt: 'Donkerblauwe herenfiets met zwart zadel', info: 'Framemaat 59, 3 versnellingen, handremmen. Nieuwe ketting.' },
        { naam: 'E-bike', prijs: '1.150', src: ebike, alt: 'Crèmekleurige e-bike met accu op de schuine buis', info: 'Framemaat 55, middenmotor, 8 versnellingen. Accu getest.' }
      ],
      stappen: [
        ['Loop binnen met je fiets', 'Een afspraak is niet nodig. Voor een grote beurt houden we graag een plek vrij, vraag er even naar in de winkel.'],
        ['We kijken samen', 'Je staat erbij terwijl we de fiets nalopen. Je hoort de prijs voordat we iets losdraaien.'],
        ['Wacht of kom terug', 'Kleine reparaties zijn binnen drie kwartier klaar. Duurt het langer, dan krijg je een bericht zodra je hem kunt halen.']
      ],
      tijden: [['Maandag'], ['Dinsdag', '8.30', '18.00'], ['Woensdag', '8.30', '18.00'], ['Donderdag', '8.30', '18.00'], ['Vrijdag', '8.30', '18.00'], ['Zaterdag', '9.30', '17.00'], ['Zondag']],
      tijd: new Date()
    }
  },
  computed: {
    huidig() { return this.delen[this.deel] },
    dag() { return (this.tijd.getDay() + 6) % 7 },
    nu() {
      const min = (s) => { const [u, m] = s.split('.'); return u * 60 + +m }
      const t = this.tijden[this.dag], n = this.tijd.getHours() * 60 + this.tijd.getMinutes()
      if (t[1] && n < min(t[1])) return `Vandaag open vanaf ${t[1]}`
      if (t[1] && n < min(t[2])) return `Nu open, tot ${t[2]}`
      for (let i = 1; i < 8; i++) {
        const v = this.tijden[(this.dag + i) % 7]
        if (v[1]) return `Nu gesloten, ${i === 1 ? 'morgen' : v[0].toLowerCase()} open vanaf ${v[1]}`
      }
      return ''
    }
  },
  methods: {
    naar(s) {
      const rustig = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      this.$el.querySelector(`[data-s="${s}"]`).scrollIntoView({ behavior: rustig ? 'auto' : 'smooth', block: s === 'tijden' ? 'center' : 'start' })
    }
  }
}
</script>

<style scoped>
@font-face {
  font-family: 'Trapgevel Mona';
  src: url('./fonts/trapgevel-mona-sans.woff2') format('woff2');
  font-weight: 200 900;
  font-stretch: 75% 125%;
  font-display: swap;
}
.site {
  --inkt: #0e2135;
  --rood: #c8240a;
  --lucht: #b1c8da;
  --mist: #eaf0f4;
  --lijn: #c6d3dd;
  --grijs: #4b5e70;
  --rand: clamp(20px, 3.9cqi, 72px);
  container-type: inline-size;
  background: #fff;
  color: var(--inkt);
  font: 400 17px/1.55 'Trapgevel Mona', system-ui, sans-serif;
  text-align: left;
  -webkit-font-smoothing: antialiased;
}
.site *, .site *::before, .site *::after { box-sizing: border-box; }
h2, h3, p, ul, ol, dl, dd, fieldset, table { margin: 0; padding: 0; }
ul, ol { list-style: none; }
fieldset { border: 0; min-width: 0; }
img { display: block; max-width: none; }
h2 { font-size: clamp(32px, 3.35cqi, 54px); line-height: 1.06; font-weight: 640; font-stretch: 112%; letter-spacing: -.028em; text-wrap: balance; color: inherit; }
h3 { font-size: 20px; line-height: 1.3; font-weight: 640; letter-spacing: -.01em; color: inherit; }
button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; }
button:focus-visible, label:has(input:focus-visible) { outline: 3px solid var(--inkt); outline-offset: 3px; }

.hero { position: relative; background: var(--lucht); overflow: hidden; }
.kop { position: absolute; z-index: 3; inset: 0 0 auto; display: flex; align-items: center; gap: 36px; padding: 22px var(--rand); }
.merk { display: inline-flex; align-items: center; gap: 11px; font-size: 22px; font-weight: 700; font-stretch: 112%; letter-spacing: -.025em; }
.teken { flex: none; width: 38px; height: 38px; fill: currentColor; color: var(--rood); }
nav { display: flex; flex-wrap: wrap; gap: 6px 30px; }
.kop nav { margin-left: auto; }
nav button { padding: 10px 0; font-size: 16px; font-weight: 500; text-decoration: underline transparent; text-underline-offset: 6px; text-decoration-thickness: 2px; transition: text-decoration-color .15s; }
nav button:hover { text-decoration-color: currentColor; }
.knop { flex: none; white-space: nowrap; background: var(--inkt); color: #fff; font-weight: 600; font-size: 16px; padding: 12px 20px; border-radius: 8px; transition: background .15s; }
.knop:hover { background: #1d3a58; }

.foto { margin-top: min(0px, calc((1600px - 100cqi) * .4)); }
.vlak { position: relative; }
.vlak img { width: 100%; height: auto; }
.punt { position: absolute; width: 44px; height: 44px; margin: -22px 0 0 -22px; display: grid; place-items: center; border-radius: 50%; z-index: 1; }
.stip { width: 20px; height: 20px; border-radius: 50%; background: #fff; border: 6px solid var(--inkt); box-shadow: 0 0 0 3px #fff; transition: transform .15s; }
.punt:hover .stip { transform: scale(1.15); }
.aan .stip { border-color: var(--rood); }
.aan { z-index: 2; }
.punt:hover, .punt:focus-visible { z-index: 3; }
.label { position: absolute; left: 42px; top: 50%; transform: translateY(-50%); white-space: nowrap; background: #fff; color: var(--inkt); font-size: 15px; font-weight: 600; line-height: 1; padding: 9px 12px; border-radius: 6px; opacity: 0; pointer-events: none; transition: opacity .15s; }
.links .label { left: auto; right: 42px; }
.punt:hover .label, .punt:focus-visible .label { opacity: 1; }
.aan .label { opacity: 1; background: var(--rood); color: #fff; }

.inhoud { position: absolute; z-index: 2; left: var(--rand); top: 112px; bottom: 40px; width: 33.5cqi; display: flex; flex-direction: column; justify-content: space-between; gap: 24px; pointer-events: none; }
.inhoud > * { pointer-events: auto; }
.kreet h2 { font-size: clamp(38px, 4.65cqi, 80px); line-height: 1; font-weight: 680; }
.kreet p { margin-top: 18px; max-width: 25em; font-size: 18px; line-height: 1.5; }
.paneel { background: #fff; border-radius: 12px; padding: 20px 24px 24px; max-width: 470px; box-shadow: 0 24px 48px -28px rgba(14, 33, 53, .55); }
.soort { display: grid; grid-template-columns: repeat(3, 1fr); background: var(--mist); border-radius: 8px; padding: 4px; }
.soort legend { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
.soort label { position: relative; border-radius: 6px; cursor: pointer; }
.soort input { position: absolute; opacity: 0; inset: 0; margin: 0; cursor: pointer; }
.soort span { display: block; text-align: center; font-size: 15px; font-weight: 600; line-height: 1; padding: 12px 6px; border-radius: 6px; color: var(--grijs); transition: background .15s, color .15s; }
.soort label:hover span { color: var(--inkt); }
.soort input:checked + span { background: #fff; color: var(--inkt); box-shadow: 0 1px 3px rgba(14, 33, 53, .28); }
.uitkomst h3 { margin-top: 20px; font-size: 26px; font-stretch: 108%; letter-spacing: -.02em; line-height: 1.2; }
.klacht { font-weight: 600; margin-top: 4px; }
.werk { margin-top: 8px; font-size: 16px; line-height: 1.5; color: var(--grijs); min-height: 4.5em; }
.bedrag { display: flex; align-items: center; justify-content: space-between; gap: 20px; margin-top: 16px; padding-top: 16px; border-top: 1px solid var(--lijn); }
.bedrag strong { font-size: 38px; line-height: 1; font-weight: 680; font-stretch: 108%; letter-spacing: -.035em; white-space: nowrap; }
.bedrag span { font-size: 15px; line-height: 1.4; max-width: 12.5em; }

.prijzen { display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 7fr); gap: 7cqi; padding: 120px var(--rand); }
.prijzen-kop p { margin: 22px 0 30px; max-width: 28em; }
.prijzen-kop { display: flex; flex-direction: column; }
.prijzen-kop img { width: 100%; height: auto; min-height: 240px; flex: 1 1 0px; margin-top: 40px; object-fit: cover; }
table { width: 100%; border-collapse: collapse; align-self: start; }
th, td { text-align: right; padding: 15px 18px; border-bottom: 1px solid var(--lijn); font-weight: 400; color: var(--grijs); transition: background .2s, color .2s; }
th:first-child { text-align: left; padding-left: 0; color: var(--inkt); font-weight: 600; }
thead th { font-weight: 600; font-size: 16px; padding-top: 14px; }
tbody th span { display: block; font-weight: 400; font-size: 15px; line-height: 1.35; color: var(--grijs); }
tbody tr:last-child > * { border-bottom: 0; }
.kies-0 :is(th, td):nth-child(2), .kies-1 :is(th, td):nth-child(3), .kies-2 :is(th, td):nth-child(4) { background: var(--mist); color: var(--inkt); font-weight: 680; }

.beurt { background: var(--inkt); color: #fff; padding: 104px var(--rand) 112px; }
.beurt-kop { display: flex; justify-content: space-between; align-items: flex-end; gap: 6cqi; }
.beurt-kop h2 { max-width: 13em; }
.beurt-kop p { max-width: 27em; color: #cbd8e3; }
.beurt ul { display: grid; grid-template: auto auto / repeat(5, 1fr); margin: 56px calc(var(--rand) * -1) 0; }
.beurt li { display: grid; grid-row: span 2; grid-template-rows: subgrid; row-gap: 28px; }
.beurt li img { align-self: end; width: 100%; height: 27cqi; object-fit: cover; }
.beurt li:nth-child(even) img { height: 32cqi; }
.beurt li:nth-child(3) img { height: 37cqi; }
.beurt li div { padding: 0 24px; }
.beurt li:first-child div { padding-left: var(--rand); }
.beurt li p { margin-top: 6px; font-size: 16px; line-height: 1.5; color: #cbd8e3; }

.tweedehands { padding: 120px var(--rand); }
.th-kop { display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 7fr); gap: 7cqi; align-items: flex-end; }
.th-kop p { max-width: 30em; justify-self: end; }
.tweedehands ul { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; margin-top: 52px; }
.tweedehands img { width: 100%; height: auto; }
.regel { display: flex; justify-content: space-between; align-items: baseline; gap: 16px; margin-top: 18px; }
.regel h3, .regel strong { font-size: 22px; font-weight: 640; letter-spacing: -.02em; }
.tweedehands li p { color: var(--grijs); font-size: 16px; max-width: 24em; margin-top: 4px; }

.brengen { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: 8cqi; background: var(--lucht); padding: 112px var(--rand); }
.zo ol { margin-top: 44px; display: grid; gap: 32px; }
.zo li { display: grid; grid-template-columns: 56px 1fr; }
.zo b { font-size: 34px; line-height: 1; font-weight: 640; font-stretch: 112%; letter-spacing: -.03em; }
.zo li p { margin-top: 4px; max-width: 32em; }
.open { background: #fff; border-radius: 12px; padding: 32px; align-self: start; }
.open h3 { font-size: 26px; font-stretch: 108%; letter-spacing: -.02em; }
.nu { color: var(--rood); font-weight: 600; }
.open dl { margin: 20px 0; }
.open dl div { display: flex; justify-content: space-between; padding: 8px 14px; margin: 0 -14px; border-radius: 6px; }
.vandaag { background: var(--mist); font-weight: 640; }
.open > p:last-child { font-size: 16px; color: var(--grijs); }

footer { display: flex; align-items: center; gap: 20px 48px; padding: 44px var(--rand); background: var(--inkt); color: #fff; }
footer p { color: #cbd8e3; font-size: 16px; max-width: 22em; }
footer nav { margin-left: auto; }
footer .teken { color: #fff; }
footer button:focus-visible { outline-color: #fff; }

@container (max-width: 1400px) {
  .inhoud { top: 98px; bottom: 28px; }
  .kreet h2 { font-size: clamp(38px, 4.2cqi, 80px); }
}
/* smal: kop, foto uitgesneden op de fiets, dan het paneel */
@container (max-width: 1239px) {
  .hero { display: flex; flex-direction: column; }
  .kop { position: relative; inset: auto; }
  .inhoud { display: contents; }
  .kreet { padding: 28px var(--rand) 0; order: 1; }
  .kreet h2 { max-width: 11em; }
  .foto { order: 2; position: relative; width: 100cqi; height: 71cqi; overflow: hidden; margin-top: 8px; mask-image: linear-gradient(transparent, #000 12%, #000 90%, transparent); }
  .vlak { position: absolute; width: 156cqi; left: -56.5cqi; top: -16cqi; }
  .paneel { order: 3; position: relative; z-index: 2; margin: 0 var(--rand) 40px; max-width: none; }
  .prijzen, .th-kop, .brengen { grid-template-columns: minmax(0, 1fr); gap: 44px; }
  .prijzen, .tweedehands, .brengen, .beurt { padding-top: 80px; padding-bottom: 80px; }
  .th-kop { gap: 18px; }
  .th-kop p { justify-self: start; }
  .prijzen-kop img { display: none; }
  .beurt-kop { flex-direction: column; align-items: start; gap: 18px; }
  footer { flex-wrap: wrap; }
  footer nav { margin-left: 0; width: 100%; }
}
@container (max-width: 999px) {
  .beurt ul { margin: 44px 0 0; grid-template: none / repeat(2, minmax(0, 1fr)); gap: 24px 32px; }
  .beurt li { grid-row: auto; grid-template: none / 38% 1fr; column-gap: 20px; align-items: center; }
  .beurt li:nth-child(n) img { height: auto; aspect-ratio: 1; align-self: center; }
  .beurt li div, .beurt li:first-child div { padding: 0; }
}
@container (max-width: 859px) {
  .kop { justify-content: space-between; }
  .kop nav { display: none; }
}
@container (max-width: 699px) {
  .kop { padding-block: 16px; gap: 12px; }
  .teken { width: 34px; height: 34px; }
  .merk { font-size: 20px; }
  .knop.klein { padding: 11px 15px; font-size: 15px; }
  .kreet { padding-top: 18px; }
  .kreet p { margin-top: 12px; font-size: 17px; }
  .paneel { margin-inline: 12px; margin-bottom: 12px; padding: 14px 18px 20px; }
  .stip { width: 17px; height: 17px; border-width: 5px; }
  .label { display: none; }
  .prijzen :is(td, thead th:not(:first-child)) { display: none; }
  .kies-0 :is(th, td):nth-child(2), .kies-1 :is(th, td):nth-child(3), .kies-2 :is(th, td):nth-child(4) { display: table-cell !important; }
  th, td { padding: 13px 14px; }
  .beurt ul, .tweedehands ul { grid-template-columns: minmax(0, 1fr); gap: 14px; }
  .tweedehands ul { gap: 40px; margin-top: 32px; }
  .open { padding: 24px; }
}
@media (prefers-reduced-motion: reduce) {
  .site * { transition: none !important; }
}
</style>
