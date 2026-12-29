<template>
  <div class="site" @keydown.esc="mandOpen = false">
    <header class="kop">
      <button type="button" class="merk" aria-label="Lommerd, naar boven" @click="ga('.held')">
        <svg viewBox="0 0 64 64" aria-hidden="true"><path fill-rule="evenodd" :d="merk[0]" /><path :d="merk[1]" /></svg>
        <span>Lommerd</span>
      </button>
      <nav aria-label="Hoofdmenu">
        <button v-for="n in nav" :key="n[1]" type="button" @click="ga(n[1])">{{ n[0] }}</button>
      </nav>
      <div class="mand">
        <button type="button" class="mandknop" :aria-expanded="mandOpen ? 'true' : 'false'" @click="mandOpen = !mandOpen">
          Winkelmand<span class="tel" :class="{ vol: aantal }">{{ aantal }}</span>
        </button>
        <div v-if="mandOpen" class="mandpaneel">
          <p v-if="!mand.length" class="leeg">Er ligt nog niets in je winkelmand. Kies een meubel uit de collectie.</p>
          <template v-else>
            <ul>
              <li v-for="(m, i) in mand" :key="m.sleutel">
                <span><b>{{ m.naam }}</b><small>{{ m.uitleg }}</small></span>
                <span class="bedrag">{{ m.n > 1 ? m.n + ' x ' : '' }}{{ euro(m.prijs) }}</span>
                <button type="button" :aria-label="m.naam + ' verwijderen'" @click="mand.splice(i, 1)">Verwijder</button>
              </li>
            </ul>
            <p class="totaal"><span>Totaal zonder bezorging</span><b>{{ euro(totaal) }}</b></p>
          </template>
        </div>
      </div>
      <p class="stil" aria-live="polite">{{ melding }}</p>
    </header>

    <section class="held">
      <svg class="toneel" viewBox="0 0 1440 824" preserveAspectRatio="xMaxYMax slice" role="img" aria-label="Eettafel, bank en twee stoelen van massief hout op een terras, met bladschaduw op de muur">
        <defs>
          <filter id="lommerd-z2" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="2.2" /></filter>
          <filter id="lommerd-z1" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="1.1" /></filter>
        </defs>
        <path :d="held.w[1] + held.w[0]" fill="#bac58f" filter="url(#lommerd-z2)" />
        <rect :y="held.vloerY" width="1440" height="400" fill="#eceddc" />
        <path :d="held.g[1]" fill="#b7c1aa" filter="url(#lommerd-z1)" />
        <path :d="held.g[0]" fill="#b7c1aa" />
        <path :d="held.voeg" class="voeg" />
        <g v-html="heldHout" />
      </svg>
      <svg class="blad" viewBox="0 0 520 400" aria-hidden="true" v-html="blad" />
      <div class="heldtekst">
        <h2>Lange middagen in de lommer</h2>
        <p>Tuinmeubelen van massief hout, gemaakt om buiten te blijven staan. Bestel online of kom proefzitten in Apeldoorn.</p>
        <div class="knoppen">
          <button type="button" class="knop" @click="ga('.collectie')">Bekijk de collectie</button>
          <button type="button" class="tekstknop" @click="ga('.showroom')">Plan een bezoek</button>
        </div>
      </div>
    </section>

    <section class="collectie">
      <div class="inleiding">
        <h3>Zes meubels, op dezelfde schaal getekend</h3>
        <p>Zo zie je meteen hoe ze zich tot elkaar verhouden. De prijzen gelden voor teak.</p>
      </div>
      <div class="opstelling">
        <article v-for="p in producten" :key="p.id" :class="['stuk', p.id]">
          <div class="tekening">
            <svg :viewBox="p.t.kader" :style="{ '--b': p.t.b / 2, '--v': p.t.b / p.t.h }" role="img" :aria-label="p.soort + ' ' + p.naam">
              <path :d="p.t.schaduw" fill="#d5dac3" />
              <g v-html="p.svg" />
            </svg>
          </div>
          <div class="onderschrift">
            <h4>{{ p.naam }}</h4>
            <p>{{ p.soort }}<br>{{ p.maat }}</p>
            <p class="prijs">{{ euro(p.prijs) }}</p>
            <button type="button" class="tekstknop" :aria-label="p.naam + ' in winkelmand'" @click="leg(p.naam, p.soort + ', teak', p.prijs)">In winkelmand</button>
          </div>
        </article>
      </div>
    </section>

    <section class="hout">
      <div class="proef">
        <svg viewBox="0 0 760 800" preserveAspectRatio="xMidYMax slice" role="img" :aria-label="'Loungestoel Luwte in ' + gekozen.naam + ' met kussens in ' + stof.naam + ', ' + zomerTekst">
          <path :d="keuze.w[1] + keuze.w[0]" fill="#bac58f" filter="url(#lommerd-z2)" />
          <rect :y="keuze.vloerY" x="-400" width="1600" height="600" fill="#eceddc" />
          <path :d="keuze.g[1]" fill="#b7c1aa" filter="url(#lommerd-z1)" />
          <path :d="keuze.g[0]" fill="#b7c1aa" />
          <path :d="keuze.voeg" class="voeg" />
          <g v-html="keuzeHout" />
        </svg>
      </div>
      <div class="keuzes">
        <h3>Kies je hout en kijk hoe het verkleurt</h3>
        <p class="lees">Onbehandeld hout wordt buiten langzaam grijs. Schuif door de zomers om te zien hoe loungestoel Luwte er later uitziet.</p>

        <fieldset>
          <legend>Hout</legend>
          <div class="houtrij">
            <label v-for="h in houtsoorten" :key="h.id">
              <input v-model="houtId" type="radio" name="lommerd-hout" :value="h.id">
              <span class="staal" :style="{ background: kleurVan(h) }" aria-hidden="true"><svg viewBox="0 0 100 60" preserveAspectRatio="none"><path d="M0 9C30 6 60 13 100 8M0 18C40 15 55 23 100 17M100 24C60 23 34 26 34 31S60 39 100 38M100 28C70 27 50 29 50 31S70 35 100 34M0 46C30 42 66 50 100 45M0 54C40 51 70 57 100 53M0 28C10 28 20 30 22 32S10 37 0 37" /></svg></span>
              <span>{{ h.naam }}</span>
            </label>
          </div>
        </fieldset>
        <p class="uitleg">{{ gekozen.tekst }}</p>

        <div class="schuif">
          <label for="lommerd-zomers">Tijd buiten</label>
          <output for="lommerd-zomers">{{ zomerTekst }}</output>
          <input id="lommerd-zomers" v-model.number="zomers" type="range" min="0" max="4" step="0.5" :aria-valuetext="zomerTekst">
        </div>

        <fieldset>
          <legend>Kussens</legend>
          <div class="stofrij">
            <label v-for="s in stoffen" :key="s.id">
              <input v-model="stofId" type="radio" name="lommerd-stof" :value="s.id">
              <span class="rond" :style="{ background: s.kleur }" aria-hidden="true" />
              <span>{{ s.naam }}</span>
            </label>
          </div>
        </fieldset>

        <div class="bestel">
          <p><b>{{ euro(gekozen.prijs) }}</b> <span>Luwte in {{ gekozen.naam.toLowerCase() }}, inclusief kussens</span></p>
          <button type="button" class="knop" @click="leg('Luwte', gekozen.naam + ', kussens ' + stof.naam.toLowerCase(), gekozen.prijs)">In winkelmand</button>
        </div>
      </div>
    </section>

    <section class="bezorging">
      <div class="btekst">
        <h3>We zetten je tafel neer waar hij hoort te staan</h3>
        <p class="lees">Grote meubels brengen we met twee mensen. Tafel Linde komt in vier delen door de poort: het blad, twee onderstellen en een ligger. In de tuin zetten we hem in elkaar en nemen we de verpakking mee.</p>
        <table>
          <thead><tr><th scope="col">Bezorging</th><th scope="col">Levertijd</th><th scope="col">Kosten</th></tr></thead>
          <tbody>
            <tr><th scope="row">Bijzettafel en stoel</th><td>2 tot 4 werkdagen</td><td>€ 15</td></tr>
            <tr><th scope="row">Tafel, bank, loungestoel en parasol</th><td>5 tot 10 werkdagen</td><td>€ 59</td></tr>
            <tr><th scope="row">Tafel op maat</th><td>6 tot 8 weken</td><td>€ 59</td></tr>
            <tr><th scope="row">Zelf ophalen in Apeldoorn</th><td>Op afspraak</td><td>Gratis</td></tr>
          </tbody>
        </table>
        <p class="klein">Niet tevreden? Meubels uit voorraad mag je binnen 30 dagen terugsturen. Op de Waddeneilanden bezorgen we in overleg.</p>
      </div>
      <svg class="delen" :viewBox="delen.kader" role="img" aria-label="Tafel Linde in losse delen: blad, twee onderstellen en een ligger">
        <path :d="delen.schaduw" fill="#bfc8ae" />
        <g v-html="delenHout" />
      </svg>
    </section>

    <section class="showroom">
      <svg class="tuin" viewBox="0 0 860 780" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Twee loungestoelen en een bijzettafel onder een parasol">
        <path :d="tuin.w[1] + tuin.w[0]" fill="#4a2234" filter="url(#lommerd-z2)" />
        <rect :y="tuin.vloerY" x="-600" width="2060" height="600" fill="#a98691" />
        <path :d="tuin.g[1]" fill="#79515f" filter="url(#lommerd-z1)" />
        <path :d="tuin.g[0]" fill="#79515f" />
        <path :d="tuin.voeg" class="voeg" />
        <g v-html="tuinHout" />
      </svg>
      <div class="bezoek">
        <h3>Kom proefzitten in Apeldoorn</h3>
        <p class="lees">In de showroom staan alle meubels opgesteld, met stalen van elk hout, nieuw en verweerd. Neem de maten van je terras mee, dan tekenen we het samen uit.</p>
        <form @submit.prevent="gevraagd = true">
          <fieldset>
            <legend>Welke dag komt je uit?</legend>
            <div class="dagen">
              <label v-for="d in dagen" :key="d.naam">
                <input v-model="dag" type="radio" name="lommerd-dag" :value="d.naam" @change="gevraagd = false">
                <span>{{ d.naam }}<small>{{ d.open }}</small></span>
              </label>
            </div>
          </fieldset>
          <div class="tijd">
            <label for="lommerd-tijd">Tijd</label>
            <select id="lommerd-tijd" v-model="tijd" @change="gevraagd = false">
              <option v-for="t in tijden" :key="t">{{ t }}</option>
            </select>
            <button type="submit" class="knop licht">Bezoek aanvragen</button>
          </div>
          <p class="status" aria-live="polite">{{ gevraagd ? `We houden ${dag.toLowerCase()} om ${tijd} uur voor je vrij.` : 'Op maandag en dinsdag zijn we gesloten.' }}</p>
        </form>
      </div>
    </section>

    <footer class="voet">
      <div class="merk groot">
        <svg viewBox="0 0 64 64" aria-hidden="true"><path fill-rule="evenodd" :d="merk[0]" /><path :d="merk[1]" /></svg>
        <span>Lommerd</span>
      </div>
      <p>Lommer is een oud woord voor de schaduw van bomen. Daar zit je op een warme dag het best.</p>
      <nav aria-label="Voetmenu">
        <button v-for="n in nav" :key="n[1]" type="button" @click="ga(n[1])">{{ n[0] }}</button>
      </nav>
    </footer>
  </div>
</template>

<script>
import { meng } from './lommerd/houtwerk'
import { KLEUR, heroScene, gebladerte, meubelScene, keuzeScene, tuinScene, delenScene } from './lommerd/scenes'

const TEAK = '#c08a52'
const PRODUCTEN = [
  { id: 'linde', naam: 'Linde', soort: 'Eettafel', maat: '240 x 100 cm, 75 cm hoog', prijs: 1890 },
  { id: 'twijg', naam: 'Twijg', soort: 'Armstoel', maat: '56 x 58 cm', prijs: 385 },
  { id: 'kruin', naam: 'Kruin', soort: 'Parasol met voet', maat: 'Doorsnede 300 cm', prijs: 720 },
  { id: 'berm', naam: 'Berm', soort: 'Bank', maat: '200 x 39 cm, 45 cm hoog', prijs: 695 },
  { id: 'luwte', naam: 'Luwte', soort: 'Loungestoel', maat: '84 x 88 cm', prijs: 895 },
  { id: 'stronk', naam: 'Stronk', soort: 'Bijzettafel', maat: '50 x 50 cm', prijs: 245 }
]

export default {
  name: 'LommerdSite',
  data () {
    return {
      nav: [['Collectie', '.collectie'], ['Hout en kleur', '.hout'], ['Bezorging', '.bezorging'], ['Showroom', '.showroom']],
      mand: [],
      mandOpen: false,
      melding: '',
      houtsoorten: [
        { id: 'teak', naam: 'Teak', nieuw: TEAK, oud: '#aeaba2', prijs: 895, tekst: 'Zit van nature vol olie en heeft geen onderhoud nodig. Vergrijst egaal naar zilver.' },
        { id: 'eiken', naam: 'Eiken', nieuw: '#d6b27c', oud: '#a19e94', prijs: 845, tekst: 'Hard en zwaar. Laat in het eerste jaar looizuur los, dus zet het niet meteen op lichte tegels.' },
        { id: 'iroko', naam: 'Iroko', nieuw: '#985c34', oud: '#978f84', prijs: 795, tekst: 'Donkerder dan teak en bijna even sterk. Wordt eerst honingbruin en daarna pas grijs.' },
        { id: 'douglas', naam: 'Douglas', nieuw: '#dd9f70', oud: '#8f8d87', prijs: 645, tekst: 'Licht en warm van kleur. Olie het elk voorjaar als je die kleur wilt houden.' }
      ],
      stoffen: [
        { id: 'pruim', naam: 'Pruim', kleur: '#6b3145' },
        { id: 'linnen', naam: 'Linnen', kleur: '#dcdac8' },
        { id: 'mos', naam: 'Mos', kleur: '#6c7a48' },
        { id: 'inkt', naam: 'Inkt', kleur: '#33474f' }
      ],
      houtId: 'teak',
      stofId: 'pruim',
      zomers: 0,
      dagen: [
        { naam: 'Woensdag', open: '10 tot 17 uur' },
        { naam: 'Donderdag', open: '10 tot 17 uur' },
        { naam: 'Vrijdag', open: '10 tot 17 uur' },
        { naam: 'Zaterdag', open: '10 tot 17 uur' },
        { naam: 'Zondag', open: '12 tot 17 uur' }
      ],
      dag: 'Zaterdag',
      tijd: '14.00',
      gevraagd: false
    }
  },
  computed: {
    gekozen () { return this.houtsoorten.find(h => h.id === this.houtId) },
    stof () { return this.stoffen.find(s => s.id === this.stofId) },
    zomerTekst () {
      if (!this.zomers) return 'nieuw'
      if (this.zomers === 0.5) return 'na een halve zomer'
      return `na ${String(this.zomers).replace('.', ',')} ${this.zomers < 2 || this.zomers % 1 ? 'zomer' : 'zomers'}`
    },
    keuzeHout () { return this.keuze.s.teken({ ...KLEUR, hout: this.kleurVan(this.gekozen), stof: this.stof.kleur, nerf: 1.3 + this.zomers * 0.15 }) },
    aantal () { return this.mand.reduce((n, m) => n + m.n, 0) },
    totaal () { return this.mand.reduce((n, m) => n + m.n * m.prijs, 0) },
    tijden () { return (this.dag === 'Zondag' ? [12, 13, 14, 15, 16] : [10, 11, 12, 13, 14, 15, 16]).map(u => u + '.00') }
  },
  watch: {
    tijden (t) { if (!t.includes(this.tijd)) this.tijd = t[0] }
  },
  created () {
    // vaste tekeningen, bewust niet reactief
    this.merk = [
      'M4 36.5a28 28 0 0 1 56 0ZM32 32.5c6-6 6-13 0-20-6 7-6 14 0 20ZM27.2 33.4c.2-7.6-4.4-12.8-13.6-14.2.6 9.2 5.5 14.2 13.6 14.2ZM36.8 33.4c-.2-7.6 4.4-12.8 13.6-14.2-.6 9.2-5.5 14.2-13.6 14.2Z',
      'M4 40h56v5.5H4ZM11.5 45.5h6.2L13.5 60H7.3ZM46.3 45.5h6.2L56.7 60h-6.2Z'
    ]
    const kleuren = { ...KLEUR, hout: TEAK }
    this.held = heroScene()
    this.heldHout = this.held.s.teken(kleuren)
    this.blad = gebladerte([[555, -30, 212, 300, 62, 3], [580, 120, 188, 190, 58, 9], [320, -60, 238, 170, 54, 14]])
    this.producten = PRODUCTEN.map(p => { const t = meubelScene(p.id); return { ...p, t, svg: t.s.teken({ ...kleuren, nerf: 1 }) } })
    this.keuze = keuzeScene()
    this.tuin = tuinScene()
    this.tuinHout = this.tuin.s.teken({ ...kleuren, stof: '#d9dba0' })
    this.delen = delenScene()
    this.delenHout = this.delen.s.teken(kleuren)
  },
  methods: {
    ga (doel) {
      const rustig = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      this.$el.querySelector(doel).scrollIntoView({ behavior: rustig ? 'auto' : 'smooth', block: 'start' })
    },
    euro (n) { return '€ ' + String(n).replace(/\B(?=(\d{3})+$)/g, '.') },
    kleurVan (h) { return meng(h.nieuw, h.oud, 1 - Math.pow(1 - this.zomers / 4, 1.7)) },
    leg (naam, uitleg, prijs) {
      const sleutel = naam + uitleg
      const al = this.mand.find(m => m.sleutel === sleutel)
      if (al) al.n++
      else this.mand.push({ sleutel, naam, uitleg, prijs, n: 1 })
      this.melding = `${naam} ligt in je winkelmand. Totaal ${this.euro(this.totaal)}.`
    }
  }
}
</script>

<style scoped>
@font-face {
  font-family: 'Lommerd Ysabeau';
  src: url('./fonts/lommerd-ysabeau-office.woff2') format('woff2');
  font-weight: 1 1000;
  font-display: swap;
}

.site {
  --ink: #1c2f2a;
  --zon: #e5e4ad;
  --tegel: #eceddc;
  --papier: #f8f9f1;
  --pruim: #5e2c40;
  --rand: clamp(20px, 4cqi, 72px);
  container-type: inline-size;
  position: relative;
  background: var(--papier);
  color: var(--ink);
  font: 450 19px/1.5 'Lommerd Ysabeau', 'Gill Sans', sans-serif;
  text-align: left;
  overflow: clip;
}
.site *, .site *::before { box-sizing: border-box; }
.site :is(h2, h3, h4, p, ul, table, fieldset) { margin: 0; padding: 0; border: 0; color: inherit; }
.site :is(button, input, select) { font: inherit; color: inherit; }
.site button { background: none; border: 0; padding: 0; cursor: pointer; }
.site :is(button, input, select):focus-visible { outline: 3px solid var(--pruim); outline-offset: 4px; border-radius: 2px; }
.site svg { display: block; max-width: none; }
.voeg { fill: none; stroke: #1c2f2a; stroke-opacity: 0.13; }
.stil { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }

h3 { font-size: clamp(36px, 4.2cqi, 62px); line-height: 1.02; font-weight: 480; letter-spacing: -0.018em; text-wrap: balance; }
.lees { max-width: 31em; }

.site .knop { background: var(--ink); color: #f8f9f1; font-weight: 600; font-size: 19px; line-height: 1.2; padding: 18px 28px 19px; border-radius: 3px; transition: background 0.2s; }
.site .knop:hover { background: var(--pruim); }
.site .knop.licht { background: var(--zon); color: var(--ink); }
.site .knop.licht:hover { background: #f8f9f1; }
.site .tekstknop { font-weight: 600; line-height: 1.3; padding: 4px 0; white-space: nowrap; text-decoration: underline; text-decoration-thickness: 1.5px; text-underline-offset: 5px; }
.site .tekstknop:hover { color: var(--pruim); text-decoration-thickness: 3px; }

/* kop */
.kop { position: relative; z-index: 5; display: flex; align-items: center; height: 76px; padding: 0 var(--rand); background: var(--papier); }
.site .merk { display: flex; align-items: center; gap: 12px; font-size: 31px; font-weight: 620; letter-spacing: -0.015em; line-height: 1; }
.merk svg { width: 42px; height: 42px; fill: var(--ink); }
.merk span { padding-bottom: 3px; }
.kop nav { display: flex; gap: 36px; margin-left: auto; }
.kop nav button, .voet nav button { padding: 8px 0; font-weight: 520; }
.kop nav button:hover, .voet nav button:hover { text-decoration: underline; text-underline-offset: 6px; text-decoration-thickness: 1.5px; }
.mand { position: relative; margin-left: 48px; }
.site .mandknop { display: flex; align-items: center; gap: 10px; padding: 8px 0; font-weight: 600; }
.tel { min-width: 27px; padding: 0 7px; border-radius: 14px; background: #dfe2cb; font-size: 16px; line-height: 27px; text-align: center; }
.tel.vol { background: var(--pruim); color: #fff; }
.mandpaneel { position: absolute; right: 0; top: calc(100% + 10px); width: min(370px, calc(100cqi - 32px)); padding: 22px 24px; background: var(--papier); border-radius: 3px; box-shadow: 14px 22px 0 -6px rgb(28 47 42 / 0.16), 0 0 0 1px rgb(28 47 42 / 0.14); }
.mandpaneel ul { list-style: none; }
.mandpaneel li { display: grid; grid-template-columns: 1fr auto; gap: 0 16px; padding-bottom: 14px; }
.mandpaneel small { display: block; font-size: 16px; }
.mandpaneel li button { justify-self: start; font-size: 16px; text-decoration: underline; text-underline-offset: 3px; }
.totaal { display: flex; justify-content: space-between; }
.site .totaal { padding-top: 14px; border-top: 1px solid rgb(28 47 42 / 0.25); }

/* held */
.held { position: relative; height: 824px; background: var(--zon); overflow: hidden; }
.toneel { position: absolute; inset: 0; width: 100%; height: 100%; }
.blad { position: absolute; right: 0; top: 0; width: 520px; height: 400px; overflow: visible; transform-origin: 100% 0; animation: wieg 9s ease-in-out infinite alternate; will-change: transform; }
@keyframes wieg { from { transform: rotate(-0.7deg); } to { transform: rotate(1.3deg); } }
.heldtekst { position: relative; padding: 52px var(--rand) 0; }
.heldtekst h2 { max-width: 5.6em; margin-left: -0.04em; font-size: clamp(60px, 8.8cqi, 150px); line-height: 0.9; font-weight: 470; letter-spacing: -0.03em; }
.heldtekst p { max-width: 26.5em; margin-top: 30px; font-size: 21px; line-height: 1.42; font-weight: 520; }
.knoppen { display: flex; align-items: center; gap: 30px; margin-top: 32px; }

/* collectie */
.collectie { padding: 104px var(--rand) 112px; }
.inleiding { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 4fr); gap: 40px; align-items: end; }
.inleiding h3 { max-width: 11em; }
.opstelling { --cm: 0.121cqi; display: grid; grid-template-columns: auto auto auto 1fr; grid-template-areas: 'linde linde twijg kruin' 'berm luwte stronk kruin'; column-gap: 52px; row-gap: 56px; margin-top: 56px; align-items: end; }
.linde { grid-area: linde; } .twijg { grid-area: twijg; } .kruin { grid-area: kruin; justify-self: end; } .berm { grid-area: berm; } .luwte { grid-area: luwte; } .stronk { grid-area: stronk; }
.tekening svg { width: calc(var(--b) * var(--cm)); height: auto; aspect-ratio: var(--v); overflow: visible; }
.onderschrift { position: relative; margin-top: 34px; line-height: 1.35; }
.onderschrift h4 { font-size: 27px; font-weight: 600; line-height: 1.1; letter-spacing: -0.01em; }
.site .onderschrift p { margin-top: 5px; font-size: 18px; }
.site .onderschrift .prijs { font-size: 21px; font-weight: 600; margin: 8px 0 4px; }

/* hout */
.hout { display: grid; grid-template-columns: minmax(0, 11fr) minmax(0, 10fr); background: var(--papier); }
.proef { background: var(--zon); min-height: 760px; position: relative; }
.proef svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.keuzes { padding: 64px var(--rand) 64px clamp(32px, 5cqi, 84px); background: var(--tegel); }
.site .keuzes .lees { margin-top: 20px; }
.site .keuzes fieldset { margin-top: 30px; }
legend, .schuif label { padding: 0; font-weight: 650; }
.houtrij { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-top: 10px; }
.houtrij label, .stofrij label, .dagen label { position: relative; cursor: pointer; }
.site :is(.houtrij, .stofrij, .dagen) input { position: absolute; opacity: 0; inset: 0; width: 100%; height: 100%; margin: 0; cursor: pointer; }
.staal { display: block; height: 74px; margin-bottom: 7px; border-radius: 2px; }
.staal svg { width: 100%; height: 100%; fill: none; stroke: #2a1608; stroke-opacity: 0.38; }
.staal path { vector-effect: non-scaling-stroke; }
input:checked + :is(.staal, .rond) { box-shadow: 0 0 0 4px var(--tegel), 0 0 0 7px var(--ink); }
input:checked ~ span:last-child { font-weight: 650; }
input:focus-visible + :is(.staal, .rond) { outline: 3px solid var(--pruim); outline-offset: 9px; }
.site .uitleg { margin-top: 10px; min-height: 3em; max-width: 30em; }
.schuif { display: grid; grid-template-columns: auto 1fr; gap: 4px 14px; margin-top: 18px; }
.site .schuif input { grid-column: 1 / -1; width: 100%; height: 32px; margin: 0; background: none; appearance: none; cursor: pointer; }
.schuif input::-webkit-slider-runnable-track { height: 8px; border-radius: 4px; background: linear-gradient(90deg, #c08a52, #a8a59b); }
.schuif input::-moz-range-track { height: 8px; border-radius: 4px; background: linear-gradient(90deg, #c08a52, #a8a59b); }
.schuif input::-webkit-slider-thumb { appearance: none; width: 28px; height: 28px; margin-top: -10px; border-radius: 50%; background: var(--ink); border: 4px solid var(--tegel); box-shadow: 0 0 0 2px var(--ink); }
.schuif input::-moz-range-thumb { width: 20px; height: 20px; border-radius: 50%; background: var(--ink); border: 4px solid var(--tegel); box-shadow: 0 0 0 2px var(--ink); }
.stofrij { display: flex; flex-wrap: wrap; gap: 14px 30px; margin-top: 12px; }
.stofrij label { display: flex; align-items: center; gap: 14px; }
.rond { width: 34px; height: 34px; border-radius: 50%; }
.bestel { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 18px 24px; margin-top: 38px; }
.bestel b { display: block; font-size: 36px; line-height: 1.1; font-weight: 600; letter-spacing: -0.01em; }

/* bezorging */
.bezorging { display: grid; grid-template-columns: minmax(0, 6fr) minmax(0, 5fr); gap: clamp(40px, 6cqi, 100px); align-items: center; padding: 112px var(--rand); }
.site .bezorging .lees { margin: 24px 0 34px; }
table { width: 100%; border-collapse: collapse; text-align: left; }
th, td { padding: 13px 16px 13px 0; vertical-align: top; font-weight: 450; }
thead th { padding-top: 0; font-weight: 650; }
tbody tr { border-top: 1px solid rgb(28 47 42 / 0.22); }
td { white-space: nowrap; }
td:last-child, th:last-child:not([scope='row']) { padding-right: 0; text-align: right; font-weight: 600; }
.site .klein { margin-top: 20px; font-size: 17px; max-width: 36em; }
.delen { width: 100%; height: auto; overflow: visible; }

/* showroom */
.showroom { display: grid; grid-template-columns: minmax(0, 10fr) minmax(0, 9fr); background: var(--pruim); color: #f8f1ee; }
.tuin { width: 100%; height: 100%; min-height: 720px; }
.bezoek { align-self: center; padding: 72px var(--rand) 72px clamp(28px, 4cqi, 72px); }
.site .bezoek .lees { margin: 22px 0 34px; }
.dagen { display: grid; grid-template-columns: repeat(auto-fill, minmax(142px, 1fr)); gap: 8px; margin-top: 12px; }
.dagen span { display: block; padding: 11px 14px 12px; border-radius: 2px; background: #733c52; font-weight: 600; line-height: 1.25; }
.dagen small { display: block; font-size: 16px; font-weight: 450; }
.dagen label:hover span { background: #7f465d; }
.site .dagen input:checked + span { background: var(--zon); color: var(--ink); }
.site .showroom :is(input:focus-visible + span, button:focus-visible, select:focus-visible) { outline: 3px solid #fff; outline-offset: 3px; }
.tijd { display: flex; flex-wrap: wrap; align-items: center; gap: 14px; margin-top: 26px; }
.tijd label { font-weight: 650; }
.site .tijd select { height: 60px; padding: 0 14px; background: var(--pruim); border: 1.5px solid #d7b9c4; border-radius: 3px; }
.site .status { margin-top: 18px; }

/* voet */
.voet { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: 24px clamp(40px, 7cqi, 110px); align-items: center; padding: 56px var(--rand); background: var(--zon); }
.site .merk.groot { font-size: 44px; }
.merk.groot svg { width: 62px; height: 62px; }
.voet p { max-width: 25em; }
.voet nav { display: grid; grid-template-columns: auto auto; gap: 2px 36px; justify-items: start; }

@container (max-width: 1080px) {
  .kop nav { display: none; }
  .mand { margin-left: auto; }
  .heldtekst p { max-width: 17em; }
  .opstelling { column-gap: 28px; }
  .hout, .bezorging, .showroom { grid-template-columns: minmax(0, 1fr); }
  .proef { min-height: 0; height: 640px; }
  .tuin { height: 88cqi; min-height: 0; }
  .knoppen { flex-direction: column; align-items: flex-start; gap: 18px; }
  .voet { grid-template-columns: 1fr; }
}
@container (max-width: 820px) {
  .kop { height: 66px; }
  .site .merk { font-size: 27px; }
  .merk svg { width: 36px; height: 36px; }
  .held { height: auto; min-height: 0; padding-bottom: 108cqi; }
  .toneel { inset: auto auto 0 auto; right: -2cqi; width: 214cqi; height: 122.5cqi; mask-image: linear-gradient(transparent, #000 34%); }
  .blad { width: 54cqi; height: 41.5cqi; }
  .heldtekst { padding-top: 21cqi; }
  .heldtekst h2 { font-size: clamp(58px, 17cqi, 120px); }
  .heldtekst p { max-width: 21em; margin-top: 22px; font-size: 20px; }
  .knoppen { flex-flow: row wrap; align-items: center; gap: 24px; margin-top: 26px; }
  .collectie { padding-block: 68px 76px; }
  .inleiding { grid-template-columns: 1fr; gap: 16px; }
  .opstelling { --cm: 0.272cqi; grid-template-columns: minmax(0, 1fr); grid-template-areas: 'linde' 'twijg' 'kruin' 'berm' 'luwte' 'stronk'; row-gap: 52px; margin-top: 40px; }
  .kruin { justify-self: start; }
  .twijg, .luwte, .stronk { display: grid; grid-template-columns: 36cqi 1fr; align-items: end; }
  .onderschrift { margin-top: 26px; }
  .twijg .onderschrift, .luwte .onderschrift, .stronk .onderschrift { margin-top: 0; }
  .proef { height: 104cqi; }
  .keuzes { padding: 52px var(--rand) 56px; }
  .houtrij { gap: 10px; }
  .staal { height: 58px; }
  .stofrij { display: grid; grid-template-columns: 1fr 1fr; }
  .bestel .knop { width: 100%; }
  .bezorging { padding-block: 72px; }
  .bezorging { gap: 44px; }
  table { font-size: 17px; line-height: 1.35; }
  th, td { padding-right: 10px; }
  td { white-space: normal; }
  td:last-child { white-space: nowrap; }
  .tuin { height: 100cqi; }
  .bezoek { padding: 52px var(--rand) 60px; }
  .tijd .knop { flex: 1; padding-inline: 16px; }
}
@media (prefers-reduced-motion: reduce) {
  .blad { animation: none; }
  .site .knop { transition: none; }
}
</style>
