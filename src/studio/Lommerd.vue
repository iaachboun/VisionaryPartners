<template>
  <div class="site" @keydown.esc="sluit">
    <header class="kop">
      <button type="button" class="merk" aria-label="Lommerd, naar boven" @click="ga('.held')">
        <svg viewBox="0 0 64 64" aria-hidden="true"><path :d="merk" /></svg>
        <span>Lommerd</span>
      </button>
      <nav aria-label="Hoofdmenu">
        <button v-for="n in nav" :key="n[1]" type="button" @click="ga(n[1])">{{ n[0] }}</button>
      </nav>
      <button ref="mandknop" type="button" class="mandknop" :aria-expanded="mandOpen ? 'true' : 'false'" :aria-label="`Winkelmand, ${aantal} ${aantal === 1 ? 'artikel' : 'artikelen'}`" @click="mandOpen = !mandOpen">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h16l-1.2 12H5.200ZM8.5 10.500V7a3.5 3.5 0 0 1 7 0v3.5" /></svg>
        <span class="woord">Winkelmand</span>
        <span v-if="aantal" :key="aantal" class="tel">{{ aantal }}</span>
      </button>

      <div v-if="mandOpen" class="mandpaneel" role="region" aria-label="Winkelmand">
        <p v-if="!mand.length">Je winkelmand is leeg. Voeg een meubel toe uit de collectie.</p>
        <template v-else>
          <ul>
            <li v-for="(m, i) in mand" :key="m.sleutel">
              <img :src="m.beeld" alt="" width="72" height="72">
              <div class="regel">
                <b>{{ m.naam }}</b>
                <small>{{ m.uitleg }}</small>
                <span class="stap">
                  <button type="button" :aria-label="`Eén ${m.naam} minder`" @click="minder(i)"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10" /></svg></button>
                  <span>{{ m.n }}</span>
                  <button type="button" :aria-label="`Eén ${m.naam} meer`" @click="m.n++"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M8 3v10" /></svg></button>
                </span>
              </div>
              <span class="bedrag">{{ euro(m.prijs * m.n) }}</span>
            </li>
          </ul>
          <p class="totaal"><span>Totaal, zonder bezorging</span><b>{{ euro(totaal) }}</b></p>
        </template>
      </div>
      <p class="stil" aria-live="polite">{{ melding }}</p>
    </header>

    <section class="held">
      <picture>
        <source media="(max-width: 760px)" :srcset="beeld.herom" width="900" height="1800">
        <img :src="beeld.hero" width="1600" height="1000" alt="Teakhouten eettafel met bank en armstoelen op een terras. Laag zonlicht werpt de schaduw van een boom op de muur.">
      </picture>
      <div class="heldtekst">
        <h2>Lange middagen in de lommer</h2>
        <p>Tuinmeubelen van massief hout, gemaakt om buiten te blijven staan. Bestel online of kom proefzitten in Apeldoorn.</p>
        <div class="knoppen">
          <button type="button" class="knop" @click="ga('.collectie')">Bekijk de collectie</button>
          <button type="button" class="knop stil2" @click="ga('.showroom')">Plan een bezoek</button>
        </div>
      </div>
      <div v-for="s in stippen" :key="s.id" :class="['stip', s.id, { open: stip === s.id }]">
        <button type="button" class="punt" :aria-expanded="stip === s.id ? 'true' : 'false'" :aria-label="`${s.p.soort} ${s.p.naam} bekijken`" @click="stip = stip === s.id ? '' : s.id">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M8 3v10" /></svg>
        </button>
        <div v-if="stip === s.id" class="kaartje">
          <b>{{ s.p.naam }}</b><span>{{ s.p.soort }}</span><span class="bedrag">{{ euro(s.p.prijs) }}</span>
          <button type="button" class="knop klein" @click="legProduct(s.p)">In winkelmand</button>
        </div>
      </div>
    </section>

    <section class="collectie">
      <div class="inleiding">
        <h3>Zes meubels die bij elkaar horen</h3>
        <p>Bij de tafels, de bank en de loungestoel loopt de poot door tot in het blad. Aan het kopse hout zie je hoe het in elkaar zit. De prijzen gelden voor teak.</p>
      </div>
      <div class="rooster">
        <article v-for="p in producten" :key="p.id" :class="p.id">
          <img :src="beeld[p.id]" :width="p.w" :height="p.h" :alt="`${p.soort} ${p.naam} in teak`" loading="lazy">
          <div class="onder">
            <h4>{{ p.naam }}</h4>
            <p class="bedrag">{{ euro(p.prijs) }}</p>
            <p class="maat">{{ p.soort }}<br>{{ p.maat }}</p>
            <button type="button" class="plus" :aria-label="`${p.naam} in winkelmand`" @click="legProduct(p)">
              <svg v-if="net === p.id" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.500l3.3 3.300L13 4.8" /></svg>
              <svg v-else viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M8 3v10" /></svg>
            </button>
          </div>
        </article>
      </div>
    </section>

    <section class="stel">
      <div class="podium">
        <img v-for="v in gezien" :key="v" :class="{ aan: v === variant }" :src="stoelen[v]" width="1000" height="1000" :alt="v === variant ? `Loungestoel Luwte in ${hout.naam.toLowerCase()} met kussens in ${stof.naam.toLowerCase()}` : ''" :aria-hidden="v === variant ? null : 'true'" loading="lazy">
      </div>
      <div class="keuzes">
        <h3>Loungestoel Luwte, in jouw kleuren</h3>
        <fieldset>
          <legend>Hout</legend>
          <div class="houtrij">
            <label v-for="h in houtsoorten" :key="h.id">
              <input v-model="houtId" type="radio" name="lommerd-hout" :value="h.id">
              <span class="vak"><img :src="beeld['staal_' + h.id]" width="240" height="120" alt="" loading="lazy"><span>{{ h.naam }}</span><small>{{ euro(h.prijs) }}</small></span>
            </label>
          </div>
        </fieldset>
        <p class="uitleg">{{ hout.tekst }}</p>
        <fieldset>
          <legend>Kussens</legend>
          <div class="stofrij">
            <label v-for="s in stoffen" :key="s.id">
              <input v-model="stofId" type="radio" name="lommerd-stof" :value="s.id">
              <span class="vak"><i :style="{ background: s.kleur }" aria-hidden="true" />{{ s.naam }}</span>
            </label>
          </div>
        </fieldset>
        <div class="bestel">
          <p><b>{{ euro(hout.prijs) }}</b><span>Inclusief zit- en rugkussen</span></p>
          <button type="button" class="knop" @click="leg('Luwte', `${hout.naam}, kussens ${stof.naam.toLowerCase()}`, hout.prijs, stoelen[variant])">In winkelmand</button>
        </div>
      </div>
    </section>

    <section class="grijs">
      <div class="inleiding">
        <h3>Zo ziet teak er na twee zomers uit</h3>
        <p>Buiten wordt onbehandeld hout langzaam zilvergrijs. Het blijft even sterk. Wil je de warme kleur houden, zet het dan elk voorjaar in de olie.</p>
      </div>
      <div class="vergelijk" :style="{ '--x': schuif + '%' }">
        <img :src="beeld.oud" width="1600" height="1000" alt="Hoek van tafel Linde, zilvergrijs verweerd" loading="lazy">
        <img class="nieuw" :src="beeld.nieuw" width="1600" height="1000" alt="Dezelfde hoek in nieuw teak, met de poot zichtbaar in het blad" loading="lazy">
        <span class="etiket links">Nieuw</span><span class="etiket rechts">Na twee zomers</span>
        <input v-model.number="schuif" type="range" min="0" max="100" aria-label="Vergelijk nieuw teak met verweerd teak" :aria-valuetext="`${schuif} procent nieuw`">
        <span class="greep" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9 6l-5 6 5 6M15 6l5 6-5 6" /></svg></span>
      </div>
    </section>

    <section class="bezorging">
      <div>
        <h3>We zetten hem neer waar hij hoort te staan</h3>
        <p>Grote meubels brengen we met twee mensen. Tafel Linde gaat in delen door de poort. In de tuin zetten we hem in elkaar en we nemen de verpakking mee.</p>
      </div>
      <div>
        <table>
          <thead><tr><th scope="col">Wat</th><th scope="col">Levertijd</th><th scope="col">Kosten</th></tr></thead>
          <tbody>
            <tr><th scope="row">Bijzettafel en armstoel</th><td>2 tot 4 werkdagen</td><td>€ 15</td></tr>
            <tr><th scope="row">Tafel, bank, loungestoel en parasol</th><td>5 tot 10 werkdagen</td><td>€ 59</td></tr>
            <tr><th scope="row">Tafel op maat</th><td>6 tot 8 weken</td><td>€ 59</td></tr>
            <tr><th scope="row">Zelf ophalen in Apeldoorn</th><td>Op afspraak</td><td>Gratis</td></tr>
          </tbody>
        </table>
        <p class="noot">Niet tevreden? Meubels uit voorraad mag je binnen 30 dagen terugsturen.</p>
      </div>
    </section>

    <section class="showroom">
      <img :src="beeld.zit" width="1400" height="1400" alt="Twee loungestoelen met lichte kussens en een ronde bijzettafel onder een parasol, voor een donkergroene muur" loading="lazy">
      <div class="bezoek">
        <h3>Kom proefzitten in Apeldoorn</h3>
        <p>In de showroom staat de hele collectie opgesteld, met stalen van elk hout, nieuw en verweerd. Neem de maten van je terras mee, dan kijken we samen wat past.</p>
        <form @submit.prevent="gevraagd = true">
          <fieldset>
            <legend>Dag</legend>
            <div class="dagen">
              <label v-for="d in dagen" :key="d.naam">
                <input v-model="dag" type="radio" name="lommerd-dag" :value="d.naam" @change="gevraagd = false">
                <span class="vak">{{ d.naam }}<small>{{ d.open }}</small></span>
              </label>
            </div>
          </fieldset>
          <fieldset>
            <legend>Tijd</legend>
            <div class="tijden">
              <label v-for="t in tijden" :key="t">
                <input v-model="tijd" type="radio" name="lommerd-tijd" :value="t" @change="gevraagd = false">
                <span class="vak">{{ t }}</span>
              </label>
            </div>
          </fieldset>
          <button type="submit" class="knop licht">Bezoek aanvragen</button>
          <p class="status" aria-live="polite">{{ gevraagd ? `We houden ${dag.toLowerCase()} om ${tijd} uur voor je vrij.` : 'Op maandag en dinsdag zijn we gesloten.' }}</p>
        </form>
      </div>
    </section>

    <footer class="voet">
      <div class="merk">
        <svg viewBox="0 0 64 64" aria-hidden="true"><path :d="merk" /></svg>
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
const laad = require.context('./img/lommerd', false, /\.webp$/)
const beeld = Object.fromEntries(laad.keys().map(k => [k.slice(2, -5), laad(k)]))
const stoelen = Object.fromEntries(Object.keys(beeld).filter(k => k.startsWith('luwte_')).map(k => [k.slice(6), beeld[k]]))

const PRODUCTEN = [
  { id: 'linde', naam: 'Linde', soort: 'Eettafel', maat: '240 x 100 cm', prijs: 1890, w: 1200, h: 800 },
  { id: 'twijg', naam: 'Twijg', soort: 'Armstoel', maat: '56 x 56 cm', prijs: 385, w: 900, h: 900 },
  { id: 'kruin', naam: 'Kruin', soort: 'Parasol met voet', maat: 'Doorsnede 300 cm', prijs: 720, w: 900, h: 2100 },
  { id: 'luwte', naam: 'Luwte', soort: 'Loungestoel', maat: '80 x 84 cm', prijs: 895, w: 900, h: 900 },
  { id: 'stronk', naam: 'Stronk', soort: 'Bijzettafel', maat: 'Doorsnede 50 cm', prijs: 245, w: 900, h: 900 },
  { id: 'berm', naam: 'Berm', soort: 'Bank', maat: '200 x 39 cm', prijs: 695, w: 900, h: 900 }
]

export default {
  name: 'LommerdSite',
  data () {
    return {
      nav: [['Collectie', '.collectie'], ['Samenstellen', '.stel'], ['Onderhoud', '.grijs'], ['Bezorging', '.bezorging'], ['Showroom', '.showroom']],
      mand: [],
      mandOpen: false,
      melding: '',
      stip: 'linde',
      net: '',
      houtsoorten: [
        { id: 'teak', naam: 'Teak', prijs: 895, tekst: 'Zit van nature vol olie en heeft geen onderhoud nodig. Vergrijst egaal.' },
        { id: 'eiken', naam: 'Eiken', prijs: 845, tekst: 'Hard en zwaar. Laat in het eerste jaar looizuur los, dus zet het niet meteen op lichte tegels.' },
        { id: 'iroko', naam: 'Iroko', prijs: 795, tekst: 'Donkerder dan teak en bijna even sterk. Wordt eerst honingbruin en daarna pas grijs.' }
      ],
      stoffen: [
        { id: 'linnen', naam: 'Linnen', kleur: '#d9d8d0' },
        { id: 'mos', naam: 'Mos', kleur: '#66683f' },
        { id: 'inkt', naam: 'Inkt', kleur: '#2b3c46' }
      ],
      houtId: 'teak',
      stofId: 'mos',
      gezien: ['teak_mos'],
      schuif: 52,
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
    hout () { return this.houtsoorten.find(h => h.id === this.houtId) },
    stof () { return this.stoffen.find(s => s.id === this.stofId) },
    variant () { return `${this.houtId}_${this.stofId}` },
    aantal () { return this.mand.reduce((n, m) => n + m.n, 0) },
    totaal () { return this.mand.reduce((n, m) => n + m.n * m.prijs, 0) },
    tijden () { return (this.dag === 'Zondag' ? [12, 13, 14, 15, 16] : [10, 11, 12, 13, 14, 15, 16]).map(u => u + '.00') }
  },
  watch: {
    variant (v) { if (!this.gezien.includes(v)) this.gezien.push(v) },
    tijden (t) { if (!t.includes(this.tijd)) this.tijd = t[0] }
  },
  created () {
    this.merk = 'M30.5 33H4C4 17 14 7 30.5 5ZM33.5 33V5C50 7 60 17 60 33ZM4 38h56v6H4ZM10 44h6.500v16H10ZM47.5 44H54v16h-6.500Z'
    this.beeld = beeld
    this.stoelen = stoelen
    this.producten = PRODUCTEN
    this.stippen = ['linde', 'berm', 'twijg'].map(id => ({ id, p: PRODUCTEN.find(p => p.id === id) }))
  },
  mounted () { if (this.$el.offsetWidth <= 760) this.stip = '' },
  beforeUnmount () { clearTimeout(this.klok) },
  methods: {
    ga (doel) {
      const rustig = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      this.$el.querySelector(doel).scrollIntoView({ behavior: rustig ? 'auto' : 'smooth', block: 'start' })
    },
    euro (n) { return '€ ' + String(n).replace(/\B(?=(\d{3})+$)/g, '.') },
    sluit (e) {
      if (!this.mandOpen && !this.stip) return
      e.stopPropagation()
      if (this.mandOpen) this.$refs.mandknop.focus()
      this.mandOpen = false
      this.stip = ''
    },
    minder (i) { if (--this.mand[i].n < 1) this.mand.splice(i, 1) },
    legProduct (p) {
      this.leg(p.naam, `${p.soort}, teak`, p.prijs, beeld[p.id])
      this.net = p.id
      clearTimeout(this.klok)
      this.klok = setTimeout(() => { this.net = '' }, 1600)
    },
    leg (naam, uitleg, prijs, plaat) {
      const sleutel = naam + uitleg
      const al = this.mand.find(m => m.sleutel === sleutel)
      if (al) al.n++
      else this.mand.push({ sleutel, naam, uitleg, prijs, beeld: plaat, n: 1 })
      this.melding = `${naam} ligt in je winkelmand. Totaal ${this.euro(this.totaal)}.`
    }
  }
}
</script>

<style scoped>
@font-face {
  font-family: 'Lommerd Albert';
  src: url('./fonts/lommerd-albert-sans.woff2') format('woff2');
  font-weight: 100 900;
  font-display: swap;
}

.site {
  --ink: #16241d;
  --groen: #1f3a2e;
  --zacht: #56635b;
  --steen: #eceeeb;
  --lijn: #d3d8d2;
  --pruim: #7a2342;
  --rand: clamp(20px, 4cqi, 64px);
  container-type: inline-size;
  position: relative;
  background: #fff;
  color: var(--ink);
  font: 400 17px/1.55 'Lommerd Albert', 'Helvetica Neue', Arial, sans-serif;
  text-align: left;
  overflow: clip;
}
.site *, .site *::before { box-sizing: border-box; }
.site :is(h2, h3, h4, p, ul, table, fieldset) { margin: 0; padding: 0; border: 0; min-width: 0; color: inherit; }
.site ul { list-style: none; }
.site :is(button, input) { font: inherit; color: inherit; }
.site button { background: none; border: 0; padding: 0; cursor: pointer; }
.site :is(button, input):focus-visible { outline: 2px solid var(--ink); outline-offset: 3px; }
.site img { display: block; max-width: none; }
.site svg { display: block; max-width: none; }
.stil { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
.bedrag { font-variant-numeric: tabular-nums; white-space: nowrap; }

h3 { font-size: clamp(32px, 3.4cqi, 50px); line-height: 1.08; font-weight: 500; letter-spacing: -0.025em; text-wrap: balance; }
legend { padding: 0; font-weight: 600; }

.site .knop { height: 54px; min-height: 0; padding: 0 26px; border-radius: 4px; background: var(--groen); color: #fff; font-weight: 600; white-space: nowrap; transition: background 0.18s; }
.site .knop:hover { background: #0f2019; }
.site .knop.stil2 { background: rgb(255 255 255 / 0.72); color: var(--ink); }
.site .knop.stil2:hover { background: #fff; }
.site .knop.licht { background: #fff; color: var(--ink); }
.site .knop.licht:hover { background: #dfe5dc; }
.site .knop.klein { height: 42px; padding: 0 16px; font-size: 15px; }

/* keuzevakken */
label { position: relative; display: block; cursor: pointer; }
.site label input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
.vak { display: block; border-radius: 4px; box-shadow: inset 0 0 0 1px var(--lijn); transition: box-shadow 0.15s; }
label:hover .vak { box-shadow: inset 0 0 0 1px var(--zacht); }
input:checked + .vak { box-shadow: inset 0 0 0 2px var(--ink); }
input:focus-visible + .vak { outline: 2px solid var(--ink); outline-offset: 3px; }

/* kop */
.kop { position: absolute; z-index: 5; inset: 0 0 auto; display: flex; align-items: center; height: 88px; padding: 0 var(--rand); }
.site .merk { display: flex; align-items: center; gap: 11px; font-size: 25px; font-weight: 600; letter-spacing: -0.03em; line-height: 1; }
.merk svg { width: 34px; height: 34px; fill: var(--groen); }
.kop nav { display: flex; gap: 32px; margin-left: 64px; }
nav button { padding: 8px 0; font-weight: 500; }
nav button:hover { text-decoration: underline; text-underline-offset: 6px; }
.site .mandknop { display: flex; align-items: center; gap: 10px; height: 46px; margin-left: auto; padding: 0 16px 0 14px; border-radius: 4px; background: rgb(255 255 255 / 0.72); font-weight: 600; }
.site .mandknop:hover { background: #fff; }
.mandknop svg { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linejoin: round; }
.tel { min-width: 23px; padding: 0 6px; border-radius: 12px; background: var(--pruim); color: #fff; font-size: 14px; line-height: 23px; text-align: center; animation: tik 0.25s ease-out; }
@keyframes tik { from { transform: scale(1.5); } }
.mandpaneel { position: absolute; right: var(--rand); top: 80px; width: min(400px, calc(100cqi - 2 * var(--rand))); padding: 22px; border-radius: 6px; background: #fff; box-shadow: 0 18px 50px -12px rgb(22 36 29 / 0.38); }
.mandpaneel li { display: grid; grid-template-columns: 72px 1fr auto; gap: 14px; padding-bottom: 18px; }
.mandpaneel img { width: 72px; height: 72px; object-fit: cover; border-radius: 4px; }
.regel b, .regel small { display: block; line-height: 1.35; }
.mandpaneel .bedrag, .mandpaneel b { font-weight: 600; }
small { font-size: 15px; color: var(--zacht); }
.stap { display: inline-flex; align-items: center; margin-top: 8px; border-radius: 4px; box-shadow: inset 0 0 0 1px var(--lijn); }
.stap span { min-width: 22px; text-align: center; font-variant-numeric: tabular-nums; }
.stap button { display: grid; place-items: center; width: 32px; height: 32px; }
.stap svg, .punt svg, .plus svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 1.7; }
.site .totaal { display: flex; justify-content: space-between; padding-top: 16px; border-top: 1px solid var(--lijn); }

/* held */
.held { position: relative; background: #c3c6b7; }
.held picture > img { width: 100%; height: auto; }
.heldtekst { position: absolute; left: var(--rand); top: 11.200cqi; }
.heldtekst h2 { max-width: 7.200em; font-size: clamp(44px, 5.900cqi, 110px); line-height: 1; font-weight: 500; letter-spacing: -0.038em; }
.heldtekst p { max-width: 25em; margin-top: 24px; font-size: 19px; line-height: 1.5; }
.knoppen { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 30px; }
.stip { position: absolute; z-index: 1; left: var(--l); top: var(--t); }
.stip.open { z-index: 2; }
.stip.linde { --l: 82%; --t: 63.3%; }
.stip.berm { --l: 54.2%; --t: 74.3%; }
.stip.twijg { --l: 93%; --t: 67%; }
.site .punt { display: grid; place-items: center; width: 34px; height: 34px; margin: -17px; border-radius: 50%; background: #fff; box-shadow: 0 2px 10px rgb(22 36 29 / 0.35); }
.site .punt::before { content: ''; position: absolute; inset: -24px; width: 48px; height: 48px; border-radius: 50%; }
.punt svg { transition: transform 0.2s; }
.open .punt svg { transform: rotate(45deg); }
.kaartje { position: absolute; right: -17px; bottom: 28px; display: grid; grid-template-columns: 1fr auto; gap: 0 28px; width: 216px; padding: 16px; border-radius: 6px; background: #fff; box-shadow: 0 14px 36px -10px rgb(22 36 29 / 0.45); font-size: 15px; line-height: 1.4; }
.kaartje b { grid-column: 1 / -1; font-size: 18px; font-weight: 600; }
.kaartje .bedrag { font-weight: 600; }
.kaartje .knop { grid-column: 1 / -1; margin-top: 12px; }

/* collectie */
.collectie { padding: 112px var(--rand) 120px; }
.inleiding { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: 20px 60px; align-items: end; margin-bottom: 52px; }
.inleiding h3 { max-width: 11em; }
.inleiding p { max-width: 32em; }
.rooster { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 44px 20px; }
.rooster article { display: flex; flex-direction: column; }
.rooster img { width: 100%; flex: 1 1 0; min-height: 0; object-fit: cover; border-radius: 4px; background: var(--steen); }
.rooster :is(.twijg, .luwte, .stronk, .berm) img { flex: none; height: auto; aspect-ratio: 1; }
.linde { grid-column: span 2; }
.kruin { grid-row: span 2; }
.onder { display: grid; grid-template-columns: 1fr auto; gap: 0 12px; padding-top: 16px; }
.onder h4 { font-size: 20px; line-height: 1.3; font-weight: 600; letter-spacing: -0.01em; }
.onder .bedrag { font-size: 18px; line-height: 1.45; font-weight: 600; }
.onder .maat { font-size: 16px; line-height: 1.45; color: var(--zacht); }
.site .plus { justify-self: end; align-self: end; display: grid; place-items: center; width: 42px; height: 42px; border-radius: 4px; background: var(--steen); transition: background 0.15s, color 0.15s; }
.site .plus:hover { background: var(--groen); color: #fff; }

/* samenstellen */
.stel { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); background: var(--steen); }
.podium { position: relative; min-height: 780px; }
.podium img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; transition: opacity 0.35s; }
.podium img.aan { opacity: 1; z-index: 1; }
.keuzes { align-self: center; padding: 64px var(--rand) 64px clamp(32px, 5cqi, 80px); background: #fff; align-self: stretch; display: flex; flex-direction: column; justify-content: center; }
.keuzes h3 { max-width: 10em; }
.site .keuzes fieldset { margin-top: 32px; }
.houtrij { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; margin-top: 12px; }
.houtrij .vak { display: flex; flex-wrap: wrap; justify-content: space-between; padding: 6px 6px 11px; line-height: 1.4; }
.houtrij img { width: 100%; height: 78px; margin-bottom: 10px; object-fit: cover; border-radius: 2px; }
.houtrij .vak > :is(span, small) { padding: 0 6px; }
.houtrij .vak > span { font-weight: 600; }
.site .uitleg { margin-top: 14px; min-height: 3.100em; max-width: 33em; color: var(--zacht); }
.site .uitleg + fieldset { margin-top: 20px; }
.stofrij { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 12px; }
.stofrij .vak { display: flex; align-items: center; gap: 12px; padding: 9px 20px 9px 9px; font-weight: 600; }
.stofrij i { width: 36px; height: 36px; border-radius: 2px; box-shadow: inset 0 0 0 1px rgb(22 36 29 / 0.12); }
.bestel { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 18px; margin-top: 40px; padding-top: 28px; border-top: 1px solid var(--lijn); }
.bestel b { display: block; font-size: 32px; line-height: 1.15; font-weight: 600; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }
.bestel p span { color: var(--zacht); }

/* vergrijzen */
.grijs { padding: 112px var(--rand) 0; }
.vergelijk { position: relative; overflow: hidden; border-radius: 6px; aspect-ratio: 1312 / 660; }
.vergelijk > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.vergelijk .nieuw { clip-path: inset(0 calc(100% - var(--x)) 0 0); }
.etiket { position: absolute; bottom: 20px; padding: 7px 13px; border-radius: 4px; background: #fff; font-weight: 600; font-size: 15px; line-height: 1.4; }
.links { left: 20px; } .rechts { right: 20px; }
.site .vergelijk input { position: absolute; z-index: 2; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: ew-resize; touch-action: pan-y; }
.greep { position: absolute; top: 0; bottom: 0; left: var(--x); width: 2px; margin-left: -1px; background: #fff; }
.greep svg { position: absolute; top: 50%; left: 50%; width: 48px; height: 48px; padding: 12px; transform: translate(-50%, -50%); border-radius: 50%; background: #fff; fill: none; stroke: var(--ink); stroke-width: 1.8; box-shadow: 0 2px 12px rgb(22 36 29 / 0.35); }
input:focus-visible ~ .greep svg { outline: 3px solid var(--ink); outline-offset: 2px; }

/* bezorging */
.bezorging { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 40px clamp(40px, 7cqi, 110px); padding: 112px var(--rand) 120px; }
.site .bezorging div > h3 + p { margin-top: 20px; max-width: 30em; }
table { width: 100%; border-collapse: collapse; }
th, td { padding: 19px 20px 19px 0; text-align: left; vertical-align: top; font-weight: 400; }
thead th { padding-top: 4px; font-size: 15px; color: var(--zacht); }
tbody th { font-weight: 600; }
tbody tr { border-top: 1px solid var(--lijn); }
td:last-child, thead th:last-child { padding-right: 0; text-align: right; white-space: nowrap; }
.site .noot { padding-top: 20px; border-top: 1px solid var(--lijn); color: var(--zacht); }

/* showroom */
.showroom { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); background: var(--groen); color: #fff; }
.showroom > img { width: 100%; height: 100%; min-height: 720px; object-fit: cover; }
.bezoek { align-self: center; padding: 72px var(--rand) 72px clamp(32px, 5cqi, 80px); }
.site .bezoek > p { margin-top: 20px; max-width: 32em; color: #dbe3dc; }
.site .bezoek fieldset { margin-top: 28px; }
.showroom .vak { padding: 10px 14px; line-height: 1.35; font-weight: 600; box-shadow: inset 0 0 0 1px #5e7a6b; }
.showroom label:hover .vak { box-shadow: inset 0 0 0 1px #b9c9bd; }
.showroom small { display: block; font-weight: 400; color: #c6d2c9; }
.showroom input:checked + .vak { background: #fff; color: var(--ink); box-shadow: none; }
.showroom input:checked + .vak small { color: var(--zacht); }
.site .showroom :is(button:focus-visible, input:focus-visible + .vak) { outline: 2px solid #fff; }
.dagen { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 8px; margin-top: 10px; }
.dagen .vak { padding-inline: 11px 6px; }
.dagen small { white-space: nowrap; font-size: 14px; }
.tijden { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
.tijden .vak { font-variant-numeric: tabular-nums; }
.bezoek .knop { margin-top: 32px; }
.site .status { margin-top: 16px; color: #dbe3dc; }

/* voet */
.voet { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: 24px clamp(32px, 5cqi, 80px); align-items: center; padding: 52px var(--rand); }
.voet p { max-width: 30em; color: var(--zacht); }
.voet nav { display: flex; flex-wrap: wrap; gap: 4px 26px; }

@container (max-width: 1380px) {
  .dagen { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
@container (max-width: 1100px) {
  .kop nav { display: none; }
  .stel, .bezorging, .showroom { grid-template-columns: minmax(0, 1fr); }
  .podium { min-height: 0; aspect-ratio: 1; max-height: 720px; }
  .showroom > img { min-height: 0; aspect-ratio: 1; max-height: 720px; }
  .voet { grid-template-columns: 1fr; }
}
@container (max-width: 1000px) and (min-width: 761px) {
  .held picture > img { height: 730px; object-fit: cover; object-position: 84% 100%; }
  .heldtekst { top: 104px; }
  .stip { display: none; }
}
@container (max-width: 760px) {
  .site { font-size: 16px; }
  .kop { height: 72px; }
  .woord { display: none; }
  .site .mandknop { padding: 0 12px; margin-right: -4px; }
  .mandpaneel { top: 66px; }
  .heldtekst { top: 92px; right: var(--rand); }
  .heldtekst h2 { font-size: clamp(42px, 12.200cqi, 84px); }
  .heldtekst p { margin-top: 16px; font-size: 17px; }
  .knoppen { gap: 8px; margin-top: 22px; }
  .site .heldtekst .knop { height: 50px; padding: 0 15px; font-size: 15.5px; }
  .kaartje { width: 200px; }
  .stip.linde { --l: 70%; --t: 74%; }
  .stip.berm { --l: 36%; --t: 80%; }
  .stip.twijg { display: none; }
  .collectie { padding-block: 72px 80px; }
  .inleiding { grid-template-columns: 1fr; margin-bottom: 32px; }
  .rooster { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 32px 12px; }
  .rooster .linde img { flex: none; height: auto; aspect-ratio: 3 / 2; }
  .kruin { grid-row: auto; }
  .rooster .kruin img { flex: none; height: auto; aspect-ratio: 1; object-position: 50% 42%; }
  .berm { grid-column: span 2; }
  .rooster .berm img { aspect-ratio: 2; }
  .onder { grid-template-columns: 1fr; padding-top: 12px; }
  .onder .bedrag { grid-row: 2; font-size: 16px; }
  .onder .maat { font-size: 15px; }
  .site .plus { justify-self: start; margin-top: 10px; }
  .keuzes { padding: 44px var(--rand) 60px; }
  .houtrij { gap: 8px; }
  .houtrij img { height: 60px; }
  .stofrij { gap: 8px; }
  .stofrij .vak { gap: 9px; padding: 7px 13px 7px 7px; }
  .stofrij i { width: 30px; height: 30px; }
  .bestel .knop { width: 100%; }
  .grijs { padding: 72px 0 0; }
  .grijs .inleiding { padding: 0 var(--rand); }
  .vergelijk { aspect-ratio: 1; border-radius: 0; }
  .bezorging { padding-block: 72px 80px; }
  th, td { padding: 15px 12px 15px 0; font-size: 15px; line-height: 1.4; }
  .bezoek { padding: 52px var(--rand) 60px; }
  .dagen { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .bezoek .knop { width: 100%; }
}
@media (prefers-reduced-motion: reduce) {
  .tel { animation: none; }
  .site :is(.knop, .plus, .podium img, .punt svg, .vak) { transition: none; }
}
</style>
