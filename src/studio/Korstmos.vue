<template>
  <div class="site">
    <header class="kop">
      <button type="button" class="logo" aria-label="Korstmos, naar boven" @click="naar('.site')">
        <svg viewBox="0 0 64 64" aria-hidden="true"><path :d="merk" fill-rule="evenodd" /></svg>
        <span>Korstmos</span>
      </button>
      <nav aria-label="Hoofdmenu">
        <button type="button" class="link" @click="naar('.brood')">Ons brood</button>
        <button type="button" class="link" @click="naar('.maken')">Hoe we bakken</button>
        <button type="button" class="link" @click="naar('.winkel')">Winkel</button>
        <button type="button" class="knop klein" @click="naar('.bestel')">Bestellen<span v-if="stuks" class="tel" :aria-label="stuks + ' in je mandje'">{{ stuks }}</span></button>
      </nav>
    </header>

    <section class="held">
      <img class="breedbeeld" :src="beeld.hero" width="1600" height="1000" loading="lazy" alt="Desembrood met een open gebarsten, donkere korst op een gele ondergrond">
      <img class="staand" :src="beeld.samen" width="900" height="1350" loading="lazy" alt="Roggebrood, volkorenbrood en stokbrood op een gele ondergrond">
      <div class="h-tekst">
        <h2>Traag gegroeid, hard gebakken.</h2>
        <p>Desembrood uit Nijmegen. Het deeg rijst twintig uur en bakt tot de korst donker is en kraakt.</p>
        <button type="button" class="knop" @click="naar('.bestel')">Bestel voor {{ namen[ophaaldagen[0].d] }}</button>
      </div>
    </section>

    <div class="strook">
      <h3>{{ namen[strookDag] === namen[vandaag] ? 'Vandaag' : hoofd(namen[strookDag]) }} uit de oven</h3>
      <ul>
        <li v-for="b in baksels(strookDag)" :key="b.id"><strong>{{ klok(b.uur) }}</strong> {{ b.naam }}</li>
      </ul>
    </div>

    <section class="brood">
      <div class="b-kop">
        <h2>Vier broden, meer niet</h2>
        <p>Elk brood is vernoemd naar een korstmos en gemaakt van bloem, water, zout en desem.</p>
      </div>
      <ul class="tegels">
        <li v-for="b in broden" :key="b.id" :class="'t-' + b.id">
          <img :src="beeld[b.id]" :alt="b.alt" :width="b.maat[0]" :height="b.maat[1]" loading="lazy">
          <div class="t-boven">
            <h3>{{ b.naam }}</h3>
            <p>{{ b.tekst }}</p>
          </div>
          <div class="t-onder">
            <p><strong>{{ euro(b.prijs) }}</strong><span>{{ b.gewicht }}</span></p>
            <button v-if="!mand[b.id]" type="button" class="knop klein" :aria-label="b.naam + ' in mandje'" @click="tel(b.id, 1)">In mandje</button>
            <div v-else class="stap vol" role="group" :aria-label="'Aantal ' + b.naam">
              <button type="button" :aria-label="'Een ' + b.naam + ' minder'" @click="tel(b.id, -1)">−</button>
              <output>{{ mand[b.id] }}</output>
              <button type="button" :aria-label="'Een ' + b.naam + ' meer'" :disabled="mand[b.id] > 8" @click="tel(b.id, 1)">+</button>
            </div>
          </div>
        </li>
      </ul>
    </section>

    <section class="maken">
      <img :src="beeld.kruim" width="1300" height="1100" loading="lazy" alt="Doorgesneden desembrood met grote, onregelmatige gaten in de kruim">
      <div class="m-tekst">
        <h2>Twintig uur rijzen, drie kwartier bakken</h2>
        <p>Zo maken we een Korstmos dat om half negen uit de oven komt.</p>
        <ol>
          <li v-for="s in stappen" :key="s[0]"><time>{{ s[0] }}</time><div><h3>{{ s[1] }}</h3><p>{{ s[2] }}</p></div></li>
        </ol>
      </div>
    </section>

    <section class="bestel">
      <div class="o-kop">
        <h2>Vooruit bestellen, ophalen in de winkel</h2>
        <p>Bestel voor 18.00 uur, dan leggen we je brood de volgende bakdag apart. Je betaalt bij het ophalen.</p>
      </div>
      <form class="formulier" @submit.prevent="plaats">
        <div class="keuze">
          <fieldset class="dagen">
            <legend>Wanneer kom je?</legend>
            <label v-for="o in ophaaldagen" :key="o.d">
              <input v-model="besteldag" type="radio" name="ks-dag" :value="o.d" @change="klaar = false">
              <span><b>{{ o.kort }}</b>{{ o.datum }}</span>
            </label>
          </fieldset>
          <ul class="lijst">
            <li v-for="b in broden" :key="b.id" :class="{ uit: !oven[besteldag][b.id] }">
              <img :src="beeld[b.id]" alt="" width="88" height="72" loading="lazy">
              <div>
                <h3>{{ b.naam }}</h3>
                <p>{{ oven[besteldag][b.id] ? 'Om ' + klok(oven[besteldag][b.id]) + ' uit de oven' : 'Weer op ' + weer(b.id) }}</p>
              </div>
              <span class="prijs">{{ euro(b.prijs) }}</span>
              <div v-if="oven[besteldag][b.id]" class="stap" role="group" :aria-label="'Aantal ' + b.naam">
                <button type="button" :aria-label="'Een ' + b.naam + ' minder'" :disabled="!mand[b.id]" @click="tel(b.id, -1)">−</button>
                <output>{{ mand[b.id] }}</output>
                <button type="button" :aria-label="'Een ' + b.naam + ' meer'" :disabled="mand[b.id] > 8" @click="tel(b.id, 1)">+</button>
              </div>
              <span v-else class="niet">Niet {{ namen[besteldag] }}</span>
            </li>
          </ul>
        </div>

        <div class="bon">
          <template v-if="!klaar">
            <h3>Je bestelling voor {{ namen[besteldag] }}</h3>
            <p v-if="!regels.length" class="leeg">Nog geen brood gekozen. Met de plusknop leg je er een in je mandje.</p>
            <ul v-else class="regels">
              <li v-for="r in regels" :key="r.id"><span>{{ r.n }} × {{ r.naam }}</span><span>{{ euro(r.n * r.prijs) }}</span></li>
            </ul>
            <p v-if="gemist.length" class="tip">{{ gemist.join(' en ') }} bakken we {{ namen[besteldag] }} niet.</p>
            <p class="samen"><span>Samen</span><strong>{{ euro(totaal) }}</strong></p>
            <div class="velden">
              <label>Hoe laat?
                <select v-model.number="gekozenUur">
                  <option v-for="u in uren" :key="u" :value="u">{{ klok(u) }} uur</option>
                </select>
              </label>
              <label>Op welke naam?
                <input v-model.trim="naam" type="text" autocomplete="off" required maxlength="40">
              </label>
            </div>
            <p v-if="laatste" class="tip">{{ laatste.naam }} komt om {{ klok(laatste.uur) }} uit de oven, dus ophalen kan vanaf {{ klok(uren[0]) }} uur.</p>
            <button type="submit" class="knop breed" :disabled="!regels.length">Bestelling plaatsen</button>
          </template>
          <div v-else class="klaar" role="status">
            <h3>Genoteerd, {{ naam }}</h3>
            <p>{{ stuks === 1 ? 'Je brood ligt' : 'Je ' + stuks + ' broden liggen' }} {{ namen[besteldag] }} om {{ klok(gekozenUur) }} uur klaar. Je betaalt {{ euro(totaal) }} in de winkel.</p>
            <button type="button" class="knop breed" @click="klaar = false">Bestelling aanpassen</button>
          </div>
        </div>
      </form>
    </section>

    <section class="winkel">
      <div class="w-kop">
        <h2>Kom langs in Nijmegen</h2>
        <p>Op is op. Wil je zeker zijn van je brood, bestel het dan een dag eerder.</p>
      </div>
      <table>
        <thead><tr><th scope="col">Dag</th><th scope="col">Winkel open</th><th scope="col">Uit de oven</th></tr></thead>
        <tbody>
          <tr v-for="d in volgorde" :key="d" :class="{ nu: d === vandaag }">
            <th scope="row">{{ hoofd(namen[d]) }}<span v-if="d === vandaag">vandaag</span></th>
            <td>{{ open[d] ? klok(open[d][0]) + ' tot ' + klok(open[d][1]) : 'Gesloten' }}</td>
            <td v-if="open[d]" class="uit-oven"><div class="rij"><span v-for="b in baksels(d)" :key="b.id"><b>{{ klok(b.uur) }}</b> {{ b.naam }}</span></div></td>
            <td v-else class="uit-oven">We voeden de desem en zetten het deeg voor dinsdag.</td>
          </tr>
        </tbody>
      </table>
    </section>

    <footer class="voet">
      <div class="logo">
        <svg viewBox="0 0 64 64" aria-hidden="true"><path :d="merk" fill-rule="evenodd" /></svg>
        <span>Korstmos</span>
      </div>
      <p>Desembakkerij in Nijmegen. Al ons brood bevat gluten en wordt gebakken in een oven waar ook zaden en noten in gaan.</p>
      <nav aria-label="Voetmenu">
        <button type="button" class="link" @click="naar('.brood')">Ons brood</button>
        <button type="button" class="link" @click="naar('.bestel')">Bestellen</button>
        <button type="button" class="link" @click="naar('.winkel')">Openingstijden</button>
      </nav>
    </footer>
  </div>
</template>

<script>
import hero from './img/korstmos/hero.webp'
import samen from './img/korstmos/samen.webp'
import kruim from './img/korstmos/kruim.webp'
import korstmos from './img/korstmos/korstmos.webp'
import landkaart from './img/korstmos/landkaart.webp'
import schotel from './img/korstmos/schotel.webp'
import tak from './img/korstmos/tak.webp'

const BRODEN = [
  { id: 'korstmos', naam: 'Korstmos', prijs: 5.8, gewicht: '900 gram', maat: [1400, 800], tekst: 'Ons huisbrood van tarwe, met grote gaten en een dikke, donkere korst.', alt: 'Langwerpig tarwebrood met één diepe insnijding en strepen bloem' },
  { id: 'landkaart', naam: 'Landkaart', prijs: 6.4, gewicht: '1 kilo', maat: [1100, 880], tekst: 'Rogge met een bloemkorst die openbarst. Vochtig, zuur en een week goed.', alt: 'Rond roggebrood met een gebarsten witte bloemkorst' },
  { id: 'schotel', naam: 'Schotel', prijs: 5.4, gewicht: '800 gram', maat: [1100, 880], tekst: 'Volkoren, gerezen in een rieten mandje. De ringen blijven in de korst staan.', alt: 'Rond volkorenbrood met ringen van bloem en vier insnijdingen' },
  { id: 'tak', naam: 'Tak', prijs: 3.2, gewicht: '350 gram', maat: [1400, 800], tekst: 'Stokbrood met een dunne, krakende korst. Breek er een stuk af en loop door.', alt: 'Twee stokbroden met schuine insnijdingen' }
]
// per weekdag (0 = zondag) het uur waarop een brood uit de oven komt
const OVEN = {
  0: { tak: 8, korstmos: 9.5, schotel: 10.5 },
  1: {},
  2: { tak: 7, korstmos: 8.5, schotel: 10, landkaart: 11.5 },
  3: { tak: 7, korstmos: 8.5, schotel: 10 },
  4: { tak: 7, korstmos: 8.5, landkaart: 9.75, schotel: 11 },
  5: { tak: 7, korstmos: 8.5, landkaart: 10 },
  6: { tak: 6.5, korstmos: 7.75, schotel: 9, landkaart: 10.5 }
}
const OPEN = { 0: [9, 13], 1: null, 2: [8, 18], 3: [8, 18], 4: [8, 18], 5: [8, 18], 6: [8, 17] }

export default {
  name: 'StudioKorstmos',
  data () {
    const nu = new Date()
    const vandaag = nu.getDay()
    const start = nu.getHours() >= 18 ? 2 : 1
    const ophaaldagen = []
    for (let i = start; i < start + 7; i++) {
      const t = new Date(nu.getFullYear(), nu.getMonth(), nu.getDate() + i)
      const f = o => t.toLocaleDateString('nl-NL', o).replace('.', '')
      if (OPEN[t.getDay()]) ophaaldagen.push({ d: t.getDay(), kort: f({ weekday: 'short' }), datum: f({ day: 'numeric', month: 'short' }) })
    }
    const nogOpen = OPEN[vandaag] && nu.getHours() < OPEN[vandaag][1]
    return {
      merk: 'M32 2a30 30 0 1 1 0 60 30 30 0 0 1 0-60ZM21.5 11Q27.5 32 21.5 53 15.5 32 21.5 11ZM29 30.5Q43.5 27.5 48.5 14 33 16.5 29 30.5ZM29 34.5Q44 37 49.5 50.5 33.5 48.5 29 34.5Z',
      beeld: { hero, samen, kruim, korstmos, landkaart, schotel, tak },
      broden: BRODEN, oven: OVEN, open: OPEN, vandaag, ophaaldagen,
      strookDag: nogOpen ? vandaag : [1, 2].map(i => (vandaag + i) % 7).find(d => OPEN[d]),
      namen: ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag'],
      volgorde: [1, 2, 3, 4, 5, 6, 0],
      stappen: [
        ['12.00', 'Mengen', 'Bloem, water en desem. Het zout gaat er een halfuur later bij.'],
        ['17.00', 'Vormen', 'We bollen het deeg op en leggen het in een rieten mandje.'],
        ['18.00', 'Koud rijzen', 'De nacht in de koeling geeft het brood zijn smaak.'],
        ['7.45', 'Bakken', 'Op de steen, met stoom, tot de korst bijna te donker is.']
      ],
      besteldag: ophaaldagen[0].d,
      mand: { korstmos: 0, landkaart: 0, schotel: 0, tak: 0 },
      uurKeuze: null, naam: '', klaar: false
    }
  },
  computed: {
    regels () { return this.broden.filter(b => this.mand[b.id] && this.oven[this.besteldag][b.id]).map(b => ({ ...b, n: this.mand[b.id], uur: this.oven[this.besteldag][b.id] })) },
    gemist () { return this.broden.filter(b => this.mand[b.id] && !this.oven[this.besteldag][b.id]).map(b => b.naam) },
    totaal () { return this.regels.reduce((s, r) => s + r.n * r.prijs, 0) },
    stuks () { return this.regels.reduce((s, r) => s + r.n, 0) },
    uren () {
      const [van, tot] = this.open[this.besteldag]
      const eerste = Math.max(van, ...this.regels.map(r => Math.ceil((r.uur + 0.25) * 2) / 2))
      const lijst = []
      for (let u = eerste; u < tot; u += 0.5) lijst.push(u)
      return lijst
    },
    laatste () {
      const l = [...this.regels].sort((a, b) => b.uur - a.uur)[0]
      return l && this.uren[0] > this.open[this.besteldag][0] ? l : null
    },
    gekozenUur: {
      get () { return this.uren.includes(this.uurKeuze) ? this.uurKeuze : this.uren[0] },
      set (u) { this.uurKeuze = u }
    }
  },
  methods: {
    naar (sel) {
      const rustig = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const doel = sel === '.site' ? this.$el : this.$el.querySelector(sel)
      doel.scrollIntoView({ behavior: rustig ? 'auto' : 'smooth', block: 'start' })
    },
    baksels (d) { return this.broden.filter(b => this.oven[d][b.id]).map(b => ({ ...b, uur: this.oven[d][b.id] })).sort((a, b) => a.uur - b.uur) },
    hoofd (s) { return s[0].toUpperCase() + s.slice(1) },
    euro (n) { return '€ ' + n.toFixed(2).replace('.', ',') },
    klok (u) { return Math.floor(u) + '.' + String(Math.round(u % 1 * 60)).padStart(2, '0') },
    weer (id) { return this.namen[[1, 2, 3, 4, 5, 6].map(i => (this.besteldag + i) % 7).find(d => this.oven[d][id])] },
    tel (id, n) { this.mand[id] = Math.min(9, Math.max(0, this.mand[id] + n)); this.klaar = false },
    plaats () { if (this.regels.length && this.naam) this.klaar = true }
  }
}
</script>

<style scoped>
@font-face { font-family: 'Korstmos Geologica'; src: url('./fonts/korstmos-geologica.woff2') format('woff2'); font-weight: 100 900; font-display: swap; }
.site {
  --korst: #2a1509; --zwavel: #e6c81e; --zacht: #6b574a; --lijn: #ddd9d3; --mos: #44532f;
  --rand: clamp(1.25rem, 4.2cqw, 5rem);
  container-type: inline-size; position: relative; overflow: hidden;
  background: #fff; color: var(--korst);
  font: 400 1.0625rem/1.5 'Korstmos Geologica', 'Helvetica Neue', Arial, sans-serif;
  text-align: left;
}
.site *, .site *::before { box-sizing: border-box; }
h2, h3, p, ul, ol, fieldset { margin: 0; padding: 0; border: 0; }
ul, ol { list-style: none; }
h2, h3 { font-family: inherit; color: inherit; line-height: 1.02; letter-spacing: -.035em; font-weight: 600; text-wrap: balance; }
h2 { font-size: clamp(2.25rem, 4.6cqw, 4.5rem); }
h3 { font-size: 1.375rem; letter-spacing: -.02em; line-height: 1.15; }
p { text-wrap: pretty; }
img { display: block; max-width: none; }
button, input, select { font: inherit; color: inherit; }
button { background: none; border: 0; padding: 0; cursor: pointer; }
:focus-visible { outline: 3px solid var(--korst); outline-offset: 3px; }

.knop { display: inline-flex; align-items: center; justify-content: center; gap: .6rem; min-height: 3.5rem; padding: 0 1.75rem; border-radius: .5rem; background: var(--korst); color: #fff; font-weight: 500; transition: background .2s; }
.knop:hover { background: #54301a; }
.knop:disabled { background: #e8e5e0; color: #6f6259; cursor: not-allowed; }
.klein { min-height: 2.75rem; padding: 0 1.2rem; font-size: 1rem; }
.breed { width: 100%; }
.tel { display: grid; place-items: center; min-width: 1.5rem; height: 1.5rem; border-radius: 1rem; background: var(--zwavel); color: var(--korst); font-size: .875rem; font-weight: 600; }

.kop { position: absolute; z-index: 2; inset: 0 0 auto; display: flex; justify-content: space-between; align-items: center; padding: 1.5rem var(--rand); }
.kop nav { display: flex; align-items: center; gap: 2.25rem; }
.logo { display: flex; align-items: center; gap: .65rem; font-size: 1.625rem; font-weight: 600; letter-spacing: -.04em; }
.logo svg { width: 2.5rem; height: 2.5rem; fill: currentColor; }
.link { padding: .5rem 0; font-weight: 500; text-decoration: underline transparent; text-underline-offset: .35em; text-decoration-thickness: 2px; transition: text-decoration-color .2s; }
.link:hover { text-decoration-color: currentColor; }

.held { position: relative; height: clamp(38rem, 56.2cqw, 60rem); background: #dcc34a; }
.held img { position: absolute; inset: 0; width: 100%; height: 100%; }
.held .staand { display: none; }
.held img { object-fit: cover; object-position: 100% 45%; }
.h-tekst { position: absolute; left: var(--rand); bottom: clamp(2.5rem, 4.4cqw, 4.5rem); width: 41cqw; }
.h-tekst h2 { font-size: clamp(3rem, 6.7cqw, 7.5rem); line-height: 1; letter-spacing: -.05em; width: min-content; }
.h-tekst p { max-width: 24rem; margin: 1.75rem 0; font-size: 1.1875rem; line-height: 1.45; }

.strook { display: flex; align-items: center; justify-content: space-between; gap: 2rem; min-height: 5.6rem; padding: 1rem var(--rand); background: var(--korst); color: #fff; }
.strook ul { display: flex; flex-wrap: wrap; gap: .25rem 3rem; font-size: 1.125rem; }
.strook strong { margin-right: .35rem; color: var(--zwavel); font-weight: 600; font-variant-numeric: tabular-nums; }

.b-kop, .o-kop { display: grid; grid-template-columns: 7fr 5fr; gap: clamp(2rem, 5cqw, 5rem); align-items: flex-end; }
.b-kop { padding: 7.5rem var(--rand) 3.5rem; }
.b-kop p, .o-kop p, .w-kop p { max-width: 27rem; font-size: 1.125rem; }
.tegels { display: grid; grid-template-columns: repeat(12, 1fr); gap: .5rem; padding: 0 .5rem; }
.tegels li { position: relative; grid-column: span 5; height: clamp(34rem, 45cqw, 46rem); overflow: hidden; border-radius: .5rem; display: flex; flex-direction: column; justify-content: space-between; padding: clamp(1.25rem, 2.2cqw, 2.25rem); }
.tegels .t-korstmos, .tegels .t-tak { grid-column: span 7; }
.tegels img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transition: transform .8s cubic-bezier(.2, .7, .2, 1); }
.tegels li:hover img { transform: scale(1.025); }
.t-boven, .t-onder { position: relative; }
.t-boven h3 { font-size: clamp(2rem, 3cqw, 3rem); letter-spacing: -.04em; line-height: 1; }
.t-boven p { max-width: 21rem; margin-top: .75rem; }
.t-onder { display: flex; justify-content: space-between; align-items: flex-end; }
.t-onder strong { display: block; font-size: 1.5rem; font-weight: 600; letter-spacing: -.02em; line-height: 1.2; }
.t-landkaart { color: #fff; }
.t-landkaart .knop, .t-landkaart .stap { background: #fff; color: var(--korst); }
.t-landkaart :focus-visible { outline-color: #fff; }

.stap { display: inline-flex; align-items: center; border-radius: .5rem; background: rgb(255 255 255 / .12); }
.stap.vol { background: #fff; color: var(--korst); }
.stap button { width: 2.75rem; height: 2.75rem; border-radius: .5rem; font-size: 1.375rem; line-height: 1; }
.stap button:hover:not(:disabled) { background: var(--zwavel); color: var(--korst); }
.stap button:disabled { opacity: .4; cursor: default; }
.stap output { min-width: 1.75rem; text-align: center; font-weight: 600; font-variant-numeric: tabular-nums; }

.maken { display: grid; grid-template-columns: 7fr 5fr; margin: 7.5rem 0; align-items: stretch; }
.maken > img { width: 100%; height: 100%; min-height: 40rem; object-fit: cover; }
.m-tekst { padding: 1rem var(--rand) 1rem clamp(2rem, 5cqw, 6rem); align-self: center; }
.m-tekst h2 { font-size: clamp(2.25rem, 3.7cqw, 3.75rem); }
.m-tekst > p { margin: 1.25rem 0 2rem; font-size: 1.125rem; }
.maken li { display: grid; grid-template-columns: 5.5rem 1fr; padding: 1.1rem 0; border-top: 1px solid var(--lijn); }
.maken time { font-size: 1.375rem; font-weight: 600; letter-spacing: -.02em; line-height: 1.15; font-variant-numeric: tabular-nums; }
.maken li p { margin-top: .3rem; color: var(--zacht); font-size: 1rem; }

.bestel { padding: 6.5rem var(--rand); background: var(--korst); color: #fff; }
.bestel :focus-visible { outline-color: var(--zwavel); }
.o-kop { margin-bottom: 3.5rem; }
.formulier { display: grid; grid-template-columns: 7fr 5fr; gap: clamp(2rem, 5cqw, 5rem); align-items: start; }
.dagen { display: flex; gap: .5rem; min-width: 0; }
.dagen legend { padding: 0; margin-bottom: .9rem; font-weight: 500; }
.dagen label { position: relative; flex: 1; cursor: pointer; }
.dagen input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
.dagen span { display: block; padding: .8rem 0 .75rem; border-radius: .5rem; background: rgb(255 255 255 / .1); text-align: center; font-size: .9375rem; line-height: 1.3; transition: background .2s; }
.dagen b { display: block; font-size: 1.25rem; font-weight: 600; }
.dagen label:hover span { background: rgb(255 255 255 / .18); }
.dagen input:checked + span { background: var(--zwavel); color: var(--korst); }
.dagen input:focus-visible + span { outline: 3px solid #fff; outline-offset: 3px; }
.lijst { margin-top: 1.75rem; }
.lijst li { display: grid; grid-template-columns: 5.5rem 1fr auto 8.5rem; gap: 1.25rem; align-items: center; padding: .9rem 0; border-top: 1px solid rgb(255 255 255 / .18); }
.lijst img { width: 5.5rem; height: 4.5rem; object-fit: cover; border-radius: .375rem; }
.lijst p { margin-top: .2rem; font-size: 1rem; color: #d8ccc3; }
.lijst .prijs { font-weight: 500; font-variant-numeric: tabular-nums; }
.lijst .stap, .niet { justify-self: end; }
.niet { font-size: .9375rem; color: #d8ccc3; text-align: right; }
.uit img { filter: grayscale(1); opacity: .45; }
.uit h3, .uit .prijs { color: #c0b0a5; }

.bon { padding: clamp(1.5rem, 2.6cqw, 2.5rem); border-radius: .75rem; background: #fff; color: var(--korst); }
.bon :focus-visible { outline-color: var(--korst); }
.bon h3 { font-size: 1.625rem; letter-spacing: -.03em; }
.leeg { margin-top: 1.25rem; color: var(--zacht); }
.regels { margin-top: 1.25rem; }
.regels li, .samen { display: flex; justify-content: space-between; padding: .4rem 0; font-variant-numeric: tabular-nums; }
.samen { align-items: baseline; margin-top: 1rem; padding: 1rem 0 1.5rem; border-top: 1px solid var(--lijn); }
.samen strong { font-size: 1.75rem; font-weight: 600; letter-spacing: -.03em; }
.velden { display: grid; grid-template-columns: 1fr 1.4fr; gap: .75rem; margin-bottom: 1rem; }
.velden label { display: grid; gap: .4rem; font-size: .9375rem; font-weight: 500; }
.velden input, .velden select { width: 100%; height: 3.25rem; padding: 0 .9rem; border: 1px solid #94867b; border-radius: .5rem; background-color: #fff; font-size: 1.0625rem; font-weight: 400; }
.tip { margin-bottom: 1rem; font-size: .9375rem; color: var(--zacht); }
.klaar p { margin: 1rem 0 2rem; font-size: 1.125rem; }

.winkel { display: grid; grid-template-columns: minmax(0, 3fr) minmax(0, 8fr); gap: clamp(2rem, 5cqw, 5rem); padding: 7.5rem var(--rand); }
.w-kop h2 { font-size: clamp(2.25rem, 3.7cqw, 3.75rem); margin-bottom: 1.5rem; }
table { width: 100%; border-collapse: collapse; font-variant-numeric: tabular-nums; }
th, td { padding: 1rem 1rem 1rem 0; border-bottom: 1px solid var(--lijn); text-align: left; vertical-align: baseline; font-weight: 400; }
thead th { padding-top: 0; font-size: .9375rem; color: var(--zacht); }
tbody th { font-weight: 600; white-space: nowrap; }
tbody th span { margin-left: .6rem; padding: .15rem .5rem; border-radius: .3rem; background: var(--zwavel); font-size: .875rem; font-weight: 500; }
td { white-space: nowrap; padding-right: 2rem; }
.uit-oven { white-space: normal; color: var(--zacht); }
td.uit-oven { width: 60%; padding-right: 0; }
.rij { display: grid; grid-template-columns: 4fr 6fr 6.6fr 6.6fr; gap: 0 .5rem; }
.uit-oven b { font-weight: 500; color: var(--korst); }

.voet { display: grid; grid-template-columns: 4fr 5fr auto; gap: clamp(2rem, 5cqw, 5rem); align-items: start; padding: 3.5rem var(--rand); background: var(--zwavel); }
.voet p { max-width: 30rem; }
.voet nav { display: flex; gap: 2rem; }
.voet .link { padding-top: 0; }

@container (max-width: 1000px) {
  .b-kop, .o-kop, .maken, .formulier, .winkel, .voet { grid-template-columns: 1fr; }
  .tegels li, .tegels .t-korstmos, .tegels .t-tak { grid-column: span 12; }
  .m-tekst { padding: 3rem var(--rand) 0; }
  .voet nav { flex-wrap: wrap; gap: .25rem 1.75rem; }
}
@container (max-width: 700px) {
  .kop { padding-block: 1rem; }
  .kop nav .link { display: none; }
  .logo { font-size: 1.375rem; } .logo svg { width: 2.125rem; height: 2.125rem; }
  .held { height: 46rem; }
  .held .breedbeeld { display: none; } .held .staand { display: block; object-position: 50% 100%; }
  .h-tekst { top: 6rem; bottom: auto; width: auto; right: var(--rand); }
  .h-tekst h2 { font-size: 3.25rem; width: auto; }
  .h-tekst p { margin: 1rem 0 1.25rem; font-size: 1.0625rem; }
  .strook { display: block; padding-block: 1.5rem; }
  .strook ul { display: grid; grid-template-columns: 1fr 1fr; gap: .5rem 1rem; margin-top: 1rem; font-size: 1.0625rem; }
  .b-kop { padding-block: 4.5rem 2rem; gap: 1rem; }
  .tegels li { height: 28rem; }
  .maken { margin: 4.5rem 0; }
  .maken > img { min-height: 0; height: 22rem; }
  .maken li { grid-template-columns: 4.5rem 1fr; }
  .bestel { padding-block: 4.5rem 1.25rem; }
  .o-kop { gap: 1rem; margin-bottom: 2.25rem; }
  .dagen { gap: .3rem; }
  .dagen span { font-size: .8125rem; } .dagen b { font-size: 1.0625rem; }
  .lijst li { grid-template-columns: 4rem 1fr auto; gap: .3rem .9rem; }
  .lijst img { width: 4rem; height: 4rem; grid-row: span 2; }
  .lijst .prijs { grid-column: 2; grid-row: 2; font-size: 1rem; }
  .lijst .stap, .niet { grid-column: 3; grid-row: 1 / span 2; max-width: 5.5rem; }
  .lijst .stap { max-width: none; }
  .bon { margin-inline: -.5rem; }
  .winkel { padding-block: 4.5rem; }
  thead { display: none; }
  tbody tr { display: grid; grid-template-columns: 1fr auto; padding: .9rem 0; border-bottom: 1px solid var(--lijn); }
  tbody th, tbody td { padding: 0; border: 0; }
  .site td.uit-oven { grid-column: 1 / -1; width: auto; margin-top: .3rem; font-size: 1rem; }
  .rij { display: flex; flex-wrap: wrap; gap: 0 .9rem; }
}
@media (prefers-reduced-motion: reduce) {
  .site *, .tegels li:hover img { transition: none; transform: none; }
}
</style>
