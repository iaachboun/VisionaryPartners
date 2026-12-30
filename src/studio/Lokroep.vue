<template>
  <div class="site">
    <section class="hero">
      <img class="hero-img" :src="img.hero" width="1600" height="1000" alt="Close-up van een lange, glanzende lok koperkleurig haar" />
      <header class="top">
        <button type="button" class="brand" aria-label="De Lokroep, naar boven" @click="go('.site')">
          <svg viewBox="0 0 64 64" aria-hidden="true"><path :d="mark" /></svg>De Lokroep
        </button>
        <nav aria-label="Hoofdmenu">
          <button v-for="n in nav" :key="n.to" type="button" @click="go(n.to)">{{ n.label }}</button>
        </nav>
        <button type="button" class="btn" @click="go('.book')">Afspraak maken</button>
      </header>

      <div class="hero-copy">
        <h2>Haar dat van zich laat horen</h2>
        <p>Kapsalon in Utrecht voor vrouwen, mannen en iedereen met krullen. Je weet vooraf hoe lang het duurt en wat het kost.</p>
      </div>

      <div class="quick">
        <label for="lokroep-snel">Behandeling</label>
        <div class="select">
          <select id="lokroep-snel" :value="treatment" @change="choose($event.target.value)">
            <optgroup v-for="g in groups" :key="g.id" :label="g.name">
              <option v-for="t in g.items" :key="t.id" :value="t.id">{{ t.name }}</option>
            </optgroup>
          </select>
        </div>
        <p class="quick-facts"><span>{{ span(chosen.min) }}</span><strong>{{ price(chosen) }}</strong></p>
        <p id="lokroep-vrij" class="quick-label">Eerste vrije plekken</p>
        <ul aria-labelledby="lokroep-vrij">
          <li v-for="f in firstFree" :key="f.key">
            <button type="button" @click="take(f)"><span>{{ f.label }}</span><strong>{{ clock(f.time) }}</strong></button>
          </li>
        </ul>
      </div>
    </section>

    <section class="book">
      <div class="steps">
        <h3>Kies je behandeling, dag en tijd</h3>

        <fieldset>
          <legend>Behandeling</legend>
          <div class="tabs">
            <label v-for="g in groups" :key="g.id" :class="{ on: g.id === group }">
              <input type="radio" name="lokroep-groep" :value="g.id" :checked="g.id === group" @change="choose(g.items[0].id)" />{{ g.name }}
            </label>
          </div>
          <div class="options">
            <label v-for="t in current.items" :key="t.id" :class="{ on: t.id === treatment }">
              <input type="radio" name="lokroep-behandeling" :value="t.id" :checked="t.id === treatment" @change="choose(t.id)" />
              <span class="o-name">{{ t.name }}</span>
              <span class="o-time">{{ span(t.min) }}</span>
              <span class="o-price">{{ price(t) }}</span>
            </label>
          </div>
          <p class="hint">Wassen zit bij elke knipbeurt in.</p>
        </fieldset>

        <fieldset>
          <legend>Dag</legend>
          <div class="days">
            <label v-for="d in calendar" :key="d.key" :class="{ on: d.key === dayKey, off: !d.free }">
              <input type="radio" name="lokroep-dag" :value="d.key" :checked="d.key === dayKey" :disabled="!d.free" :aria-label="d.long + (d.free ? '' : ', geen plek')" @change="setDay(d.key)" />
              <span>{{ d.short }}</span><strong>{{ d.date }}</strong><small>{{ d.free ? d.month : d.from ? 'vol' : 'dicht' }}</small>
            </label>
          </div>
        </fieldset>

        <fieldset>
          <legend>Begintijd op {{ day.long }}</legend>
          <div class="times">
            <label v-for="s in slots" :key="s.time" :class="{ on: s.time === time, off: !s.free }">
              <input type="radio" name="lokroep-tijd" :value="s.time" :checked="s.time === time" :disabled="!s.free" :aria-label="clock(s.time) + (s.free ? '' : ', bezet')" @change="setTime(s.time)" />{{ clock(s.time) }}
            </label>
          </div>
        </fieldset>
      </div>

      <aside class="summary" aria-live="polite">
        <img :src="summaryImg" width="800" height="1000" alt="" loading="lazy" />
        <div class="s-body">
          <h4>{{ chosen.name }}</h4>
          <dl>
            <div><dt>Dag</dt><dd>{{ day.long }}</dd></div>
            <div><dt>Tijd</dt><dd>{{ clock(time) }} tot {{ clock(time + chosen.min) }}</dd></div>
            <div><dt>Duur</dt><dd>{{ span(chosen.min) }}</dd></div>
          </dl>
          <div class="bar" aria-hidden="true">
            <i :style="barStyle"></i>
            <span>{{ clock(day.from) }}</span><span>{{ clock(day.to) }}</span>
          </div>
          <p class="s-price"><span>Prijs</span><strong>{{ price(chosen) }}</strong></p>
          <button v-if="!done" ref="kies" type="button" class="btn" @click="confirm(true)">Kies dit moment</button>
          <div v-else class="s-done">
            <p><strong>Dit moment is gekozen.</strong> Kom met droog haar, zoals je het normaal draagt.</p>
            <button ref="wijzig" type="button" class="text" @click="confirm(false)">Wijzigen</button>
          </div>
        </div>
      </aside>
    </section>

    <section class="curls">
      <img class="curls-main" :src="img.pijp" width="960" height="1200" alt="Bruine pijpenkrullen tegen een roze achtergrond" loading="lazy" />
      <div class="curls-side">
        <h3>Krullen knippen we droog</h3>
        <p class="lead">Nat haar hangt langer dan het straks valt. Daarom knippen we elke krul zoals je hem draagt, en leren we je daarna hoe je hem thuis zo houdt.</p>
        <button type="button" class="btn" @click="pick('k1')">Krullen knippen boeken</button>
        <div class="type wide">
          <h4>Pijpenkrul</h4>
          <p>Losse spiralen die elk hun eigen kant op willen. We knippen ze één voor één, op de plek waar ze springen.</p>
        </div>
      </div>
      <figure class="type a">
        <img :src="img.slag" width="960" height="1200" alt="Blond haar met een losse slag" loading="lazy" />
        <figcaption><h4>Slag</h4><p>Golven die snel uitzakken. We halen gewicht weg aan de binnenkant, zodat de slag omhoog komt.</p></figcaption>
      </figure>
      <figure class="type b">
        <img :src="img.kroes" width="960" height="1200" alt="Donker kroeshaar in een ronde vorm" loading="lazy" />
        <figcaption><h4>Kroeshaar</h4><p>Kleine, dichte krul die vocht nodig heeft. We werken de vorm rondom uit en ontwarren alleen met de hand.</p></figcaption>
      </figure>
    </section>

    <section class="colour">
      <div class="colour-head">
        <h3>Kleur die mooi uitgroeit</h3>
        <p class="lead">We bepalen de kleur bij daglicht en vragen eerst hoe vaak je terug wilt komen. Daar kiezen we de techniek op.</p>
      </div>
      <div class="curtain">
        <article v-for="k in techniques" :key="k.id">
          <img :src="k.img" width="420" height="924" :alt="k.alt" loading="lazy" />
          <h4>{{ k.name }}</h4>
          <p>{{ k.text }}</p>
          <p class="again">{{ k.again }}</p>
          <button type="button" class="text" @click="pick(k.id)">{{ k.name }} boeken</button>
        </article>
      </div>
    </section>

    <section class="hours">
      <img :src="img.salon" width="1500" height="1125" alt="Kappersschaar, kam, flessen en een lok koperkleurig haar op een roze tafel" loading="lazy" />
      <div>
        <h3>Openingstijden</h3>
        <p class="lead">{{ todayLine }}</p>
        <table>
          <tbody>
            <tr v-for="d in days" :key="d.n" :class="{ today: d.n === today }">
              <th scope="row">{{ d.name }}</th>
              <td>{{ d.from ? clock(d.from) + ' tot ' + clock(d.to) : 'Gesloten' }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <footer class="foot">
      <button type="button" class="brand" aria-label="De Lokroep, naar boven" @click="go('.site')">
        <svg viewBox="0 0 64 64" aria-hidden="true"><path :d="mark" /></svg>De Lokroep
      </button>
      <nav aria-label="Voetmenu">
        <button v-for="n in nav" :key="n.to" type="button" @click="go(n.to)">{{ n.label }}</button>
      </nav>
      <p>Kapsalon in Utrecht</p>
    </footer>
  </div>
</template>

<script>
import hero from './img/lokroep/hero.webp'
import slag from './img/lokroep/slag.webp'
import pijp from './img/lokroep/pijpenkrul.webp'
import kroes from './img/lokroep/kroes.webp'
import balayage from './img/lokroep/balayage.webp'
import folies from './img/lokroep/folies.webp'
import uitgroei from './img/lokroep/uitgroei.webp'
import correctie from './img/lokroep/correctie.webp'
import salon from './img/lokroep/salon.webp'

const min = (h, m = 0) => h * 60 + m
const DAYS = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag']
const MONTHS = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december']

export default {
  name: 'LokroepSite',
  data() {
    return {
      mark: 'M12 8v29c0 12 7 19 19 19h9c10.5 0 17-6 17-14.5S51.5 28 44.5 28 33.5 32.5 33.5 38',
      img: { hero, slag, pijp, kroes, salon },
      group: 'krullen',
      treatment: 'k1',
      dayKey: 0,
      time: 0,
      done: false,
      now: new Date(),
      nav: [
        { label: 'Prijzen', to: '.book' },
        { label: 'Krullen', to: '.curls' },
        { label: 'Kleur', to: '.colour' },
        { label: 'Openingstijden', to: '.hours' }
      ],
      groups: [
        { id: 'vrouwen', name: 'Vrouwen', items: [
          { id: 'v1', name: 'Knippen', min: 45, eur: 46 },
          { id: 'v2', name: 'Knippen en föhnen', min: 60, eur: 58 },
          { id: 'v3', name: 'Föhnen in model', min: 30, eur: 32 },
          { id: 'v4', name: 'Pony bijwerken', min: 15, eur: 12 }
        ] },
        { id: 'mannen', name: 'Mannen', items: [
          { id: 'm1', name: 'Knippen', min: 30, eur: 34 },
          { id: 'm2', name: 'Knippen en baard', min: 45, eur: 48 },
          { id: 'm3', name: 'Alleen tondeuse', min: 20, eur: 22 },
          { id: 'm4', name: 'Baard in vorm', min: 20, eur: 20 }
        ] },
        { id: 'krullen', name: 'Krullen', items: [
          { id: 'k1', name: 'Krullen knippen', min: 75, eur: 72 },
          { id: 'k2', name: 'Knippen en leren stylen', min: 105, eur: 94 },
          { id: 'k3', name: 'Krullen verzorgen', min: 45, eur: 45 },
          { id: 'k4', name: 'Kinderkrullen tot 12 jaar', min: 45, eur: 38 }
        ] },
        { id: 'kleur', name: 'Kleur', items: [
          { id: 'c1', name: 'Uitgroei kleuren', min: 90, eur: 68, from: true },
          { id: 'c2', name: 'Folies', min: 150, eur: 135, from: true },
          { id: 'c3', name: 'Balayage', min: 180, eur: 165, from: true },
          { id: 'c4', name: 'Kleurcorrectie', min: 240, eur: 210, from: true }
        ] }
      ],
      techniques: [
        { id: 'c3', name: 'Balayage', img: balayage, alt: 'Golvend haar dat van donkerbruin naar blond verloopt', text: 'Met de hand geschilderd, zonder harde lijn.', again: 'Twee keer per jaar bijwerken' },
        { id: 'c2', name: 'Folies', img: folies, alt: 'Bruin golvend haar met fijne blonde plukken', text: 'Fijne plukken vanaf de aanzet, voor een duidelijk lichter geheel.', again: 'Terug na 10 weken' },
        { id: 'c1', name: 'Uitgroei kleuren', img: uitgroei, alt: 'Golvend haar in één dieprode kleur', text: 'Je vaste kleur, alleen op het nieuwe haar.', again: 'Terug na 5 tot 6 weken' },
        { id: 'c4', name: 'Kleurcorrectie', img: correctie, alt: 'Glanzend zwart golvend haar', text: 'Ging het ergens anders mis? We testen eerst een pluk en maken daarna een plan.', again: 'In overleg' }
      ],
      days: [
        { n: 1, name: 'Maandag' },
        { n: 2, name: 'Dinsdag', from: min(10), to: min(18) },
        { n: 3, name: 'Woensdag', from: min(9), to: min(18) },
        { n: 4, name: 'Donderdag', from: min(9), to: min(21) },
        { n: 5, name: 'Vrijdag', from: min(9), to: min(18) },
        { n: 6, name: 'Zaterdag', from: min(9), to: min(17) },
        { n: 0, name: 'Zondag' }
      ]
    }
  },
  computed: {
    today() { return this.now.getDay() },
    current() { return this.groups.find((g) => g.id === this.group) },
    chosen() { return this.current.items.find((t) => t.id === this.treatment) },
    // the coming two weeks, starting tomorrow
    calendar() {
      return Array.from({ length: 14 }, (_, i) => {
        const d = new Date(this.now.getFullYear(), this.now.getMonth(), this.now.getDate() + i + 1)
        const { from, to } = this.openOn(d)
        const day = { key: i, seed: d.getDate(), from, to, date: d.getDate(), short: DAYS[d.getDay()].slice(0, 2), month: MONTHS[d.getMonth()].slice(0, 3), long: DAYS[d.getDay()] + ' ' + d.getDate() + ' ' + MONTHS[d.getMonth()] }
        day.free = this.slotsFor(day).some((s) => s.free)
        return day
      })
    },
    day() { return this.calendar[this.dayKey] },
    slots() { return this.slotsFor(this.day) },
    firstFree() {
      return this.calendar.filter((d) => d.free).slice(0, 3).map((d) => ({ key: d.key, label: d.short + ' ' + d.date + ' ' + d.month, time: this.slotsFor(d).find((s) => s.free).time }))
    },
    summaryImg() {
      const t = this.techniques.find((k) => k.id === this.treatment)
      return t ? t.img : { vrouwen: slag, mannen: kroes, krullen: pijp }[this.group]
    },
    barStyle() {
      const len = this.day.to - this.day.from
      return { left: ((this.time - this.day.from) / len) * 100 + '%', width: (this.chosen.min / len) * 100 + '%' }
    },
    todayLine() {
      const d = this.openOn(this.now)
      const next = this.calendar.find((x) => x.from)
      return d.from ? 'Vandaag open van ' + this.clock(d.from) + ' tot ' + this.clock(d.to) + '.' : 'Vandaag gesloten. We zijn er weer op ' + next.long + ' vanaf ' + this.clock(next.from) + '.'
    }
  },
  created() { this.fix() },
  methods: {
    go(sel) {
      const el = sel === '.site' ? this.$el : this.$el.querySelector(sel)
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      el.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' })
    },
    openOn(d) {
      const holiday = ['0-1', '11-25', '11-26'].includes(d.getMonth() + '-' + d.getDate())
      return holiday ? {} : this.days.find((x) => x.n === d.getDay())
    },
    clock(m) { return Math.floor(m / 60) + ':' + String(m % 60).padStart(2, '0') },
    span(m) {
      const h = Math.floor(m / 60)
      const r = m % 60
      if (!h) return r + ' min'
      return h + ' uur' + (r ? ' en ' + r + ' min' : '')
    },
    price(t) { return (t.from ? 'vanaf ' : '') + '€ ' + t.eur },
    // example agenda: two blocks a day are already taken
    slotsFor(d) {
      const out = []
      if (!d.from) return out
      const a = d.from + (d.seed % 3) * 60
      const b = d.from + 300 + (d.seed % 4) * 30
      const taken = [[a, a + 90], [b, b + 60]]
      for (let m = d.from; m + Math.min(this.chosen.min, 60) <= d.to; m += 30) {
        const end = m + this.chosen.min
        out.push({ time: m, free: end <= d.to && taken.every(([x, y]) => end <= x || m >= y) })
      }
      return out
    },
    // keep the chosen moment when it still fits, otherwise move to the nearest free one
    fix() {
      this.done = false
      if (!this.day.free) this.dayKey = this.calendar.find((d) => d.free).key
      const free = this.slots.filter((s) => s.free).map((s) => s.time)
      if (!free.includes(this.time)) this.time = free.reduce((p, m) => (Math.abs(m - this.time) < Math.abs(p - this.time) ? m : p))
    },
    choose(id) {
      this.group = this.groups.find((g) => g.items.some((t) => t.id === id)).id
      this.treatment = id
      this.fix()
    },
    setDay(key) { this.dayKey = key; this.fix() },
    setTime(m) { this.time = m; this.done = false },
    take(f) { this.dayKey = f.key; this.time = f.time; this.done = false; this.go('.book') },
    confirm(yes) {
      this.done = yes
      this.$nextTick(() => this.$refs[yes ? 'wijzig' : 'kies'].focus())
    },
    pick(id) { this.choose(id); this.go('.book') }
  }
}
</script>

<style scoped>
@font-face { font-family: 'Lokroep Host'; src: url('./fonts/lokroep-host-grotesk.woff2') format('woff2'); font-weight: 300 800; font-display: swap; }

.site {
  --ink: #3d0a20; --soft: #7a4a5b; --line: #dccfd4; --blue: #e3eefc; --rose: #ff9ab2; --white: #fff;
  --pad: clamp(20px, 4.45cqw, 88px);
  container-type: inline-size;
  position: relative;
  overflow: clip;
  background: var(--white);
  color: var(--ink);
  font: 400 17px/1.5 'Lokroep Host', sans-serif;
  text-align: left;
}
.site *, .site *::before { box-sizing: border-box; }
h2, h3, h4, p, ul, dl, dd, fieldset, legend, figure { margin: 0; padding: 0; border: 0; min-width: 0; }
ul { list-style: none; }
h2, h3, h4 { font-family: inherit; color: inherit; font-weight: 500; text-wrap: balance; }
h3 { font-size: clamp(36px, 4.45cqw, 72px); line-height: 1.02; letter-spacing: -.035em; }
h4 { font-size: 22px; line-height: 1.25; letter-spacing: -.015em; }
img { display: block; max-width: none; object-fit: cover; }
button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; text-align: left; }
:focus-visible, label:has(:focus-visible) { outline: 3px solid #1f63c4; outline-offset: 3px; }
.lead { font-size: 19px; line-height: 1.5; max-width: 33em; }

.btn { min-height: 48px; padding: 0 22px; border-radius: 10px; background: var(--ink); color: #fff; font-weight: 500; text-align: center; white-space: nowrap; transition: background .15s; }
.btn:hover { background: #64163a; }
.text { min-height: 32px; font-weight: 500; text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 5px; }
.text:hover { text-decoration-thickness: 2px; }

/* hero */
.hero { position: relative; overflow: clip; height: 900px; padding: 0 var(--pad); background: #8fb4e4; }
.hero-img { position: absolute; inset: 0; width: 100%; height: 100%; }
.top, .hero-copy, .quick { position: relative; }
.top { display: flex; align-items: center; gap: 36px; height: 96px; }
.brand { display: flex; align-items: center; gap: 10px; min-height: 44px; font-size: 23px; font-weight: 600; letter-spacing: -.03em; white-space: nowrap; }
.brand svg { width: 34px; height: 34px; }
.brand path { fill: none; stroke: currentColor; stroke-width: 8.5; stroke-linecap: round; stroke-linejoin: round; }
.top nav { display: flex; gap: 32px; margin-left: 28px; margin-right: auto; }
.top nav button, .foot nav button { min-height: 44px; font-weight: 500; }
.top nav button:hover, .foot nav button:hover { text-decoration: underline; text-underline-offset: 6px; }
.hero-copy { margin-top: 56px; max-width: 640px; }
h2 { font-size: clamp(50px, 6.95cqw, 112px); line-height: .95; letter-spacing: -.05em; }
.hero-copy p { margin-top: 26px; max-width: 25em; font-size: 19px; }

.quick { position: absolute; right: var(--pad); bottom: 40px; width: 348px; padding: 22px; border-radius: 18px; background: #fff; box-shadow: 0 24px 60px -18px rgba(38, 6, 20, .5); }
.quick label, .quick-label { display: block; font-size: 15px; font-weight: 500; }
.select { position: relative; margin-top: 8px; }
.select::after { content: ''; position: absolute; right: 18px; top: 18px; width: 9px; height: 9px; border: solid var(--ink); border-width: 0 2px 2px 0; transform: rotate(45deg); pointer-events: none; }
select { width: 100%; height: 50px; padding: 0 40px 0 14px; appearance: none; border: 1px solid #a98d98; border-radius: 10px; background: #fff; color: var(--ink); font: 500 17px 'Lokroep Host', sans-serif; }
.quick-facts { display: flex; justify-content: space-between; margin: 12px 0 18px; }
.quick-facts strong { font-weight: 600; }
.quick ul { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-top: 8px; }
.quick li button { width: 100%; padding: 10px 6px; border-radius: 10px; background: var(--blue); text-align: center; font-size: 15px; line-height: 1.35; transition: background .15s, color .15s; }
.quick li button:hover { background: var(--ink); color: #fff; }
.quick li span, .quick li strong { display: block; white-space: nowrap; }
.quick li strong { font-size: 19px; font-weight: 600; }

/* booking */
.book { display: grid; grid-template-columns: minmax(0, 1fr) 372px; gap: 0 7cqw; align-items: start; padding: 112px var(--pad) 128px; }
.steps { display: grid; gap: 44px; }
.steps h3 { max-width: 11em; margin-bottom: 8px; }
legend { margin-bottom: 14px; font-size: 22px; font-weight: 500; letter-spacing: -.015em; }
input[type=radio] { position: absolute; opacity: 0; pointer-events: none; }
.steps label { position: relative; cursor: pointer; }
.tabs { display: inline-flex; padding: 4px; border-radius: 12px; background: var(--blue); }
.tabs label { padding: 10px 22px; border-radius: 9px; font-weight: 500; }
.tabs .on { background: #fff; box-shadow: 0 1px 4px rgba(38, 6, 20, .22); }
.options { margin-top: 14px; border-top: 1px solid var(--line); }
.options label { display: grid; grid-template-columns: 24px 1fr 170px 100px; align-items: center; gap: 14px; min-height: 62px; border-bottom: 1px solid var(--line); }
.options label::before { content: ''; width: 22px; height: 22px; border: 1.5px solid #a98d98; border-radius: 50%; background: #fff; transition: border-width .12s; }
.options label:hover::before { border-color: var(--ink); }
.options .on::before { border: 7px solid var(--ink); }
.o-name { font-size: 19px; font-weight: 500; }
.o-time { color: var(--soft); }
.o-price { text-align: right; font-weight: 500; white-space: nowrap; font-variant-numeric: tabular-nums; }
.hint { margin-top: 12px; color: var(--soft); }
.days { display: grid; grid-template-columns: repeat(14, 1fr); gap: 6px; }
.days label { display: grid; justify-items: center; padding: 9px 0 8px; border-radius: 10px; background: var(--blue); line-height: 1.25; font-size: 15px; }
.days strong { font-size: 21px; font-weight: 600; }
.days small { font-size: 14px; }
.times { display: grid; grid-template-columns: repeat(auto-fill, minmax(82px, 1fr)); gap: 8px; }
.times label { display: grid; place-items: center; height: 46px; border-radius: 10px; background: var(--blue); font-weight: 500; font-variant-numeric: tabular-nums; }
.days label:not(.off, .on):hover, .times label:not(.off, .on):hover { background: #c9defa; }
.steps .days .on, .steps .times .on { background: var(--ink); color: #fff; }
.steps .off { background: none; box-shadow: inset 0 0 0 1px #ebe3e6; color: #8a6c78; cursor: not-allowed; }
.times .off { text-decoration: line-through; font-weight: 400; }

.summary { position: sticky; top: 24px; overflow: hidden; border-radius: 18px; box-shadow: 0 0 0 1px rgba(61, 10, 32, .1), 0 24px 50px -24px rgba(38, 6, 20, .35); background: #fff; }
.summary img { width: 100%; height: 236px; object-position: 50% 45%; }
.s-body { padding: 24px; }
.s-body h4 { font-size: 27px; letter-spacing: -.025em; }
.s-body dl { margin-top: 14px; }
.s-body dl div, .s-price { display: flex; justify-content: space-between; gap: 16px; padding: 5px 0; }
dt, .s-price span { color: var(--soft); }
dd { font-weight: 500; font-variant-numeric: tabular-nums; }
.bar { position: relative; display: flex; justify-content: space-between; margin: 16px 0; padding-top: 18px; font-size: 14px; color: var(--soft); }
.bar::before { content: ''; position: absolute; inset: 0 0 auto; height: 12px; border-radius: 4px; background: var(--blue); }
.bar i { position: absolute; top: 0; height: 12px; border-radius: 4px; background: #c8551c; transition: left .3s, width .3s; }
.s-price { align-items: baseline; padding-top: 14px; border-top: 1px solid var(--line); }
.s-price strong { font-size: 34px; line-height: 1; font-weight: 500; letter-spacing: -.03em; }
.s-body .btn { width: 100%; margin-top: 18px; min-height: 54px; }
.s-done { margin-top: 18px; padding: 16px; border-radius: 10px; background: var(--blue); }

/* curls */
.curls { display: grid; grid-template-columns: 50cqw 2.4cqw 1fr 1fr; grid-template-rows: auto 1fr; gap: 56px 24px; background: var(--blue); padding-right: var(--pad); }
.curls-main { grid-row: 1 / 3; width: 100%; height: 100%; }
.curls-side { grid-column: 3 / 5; padding-top: 104px; }
.curls-side .lead { margin: 24px 0 30px; }
.type p { margin-top: 6px; }
.type.wide { margin-top: 52px; max-width: 30em; }
.type img { width: 100%; height: auto; aspect-ratio: 4 / 5; border-radius: 14px; margin-bottom: 16px; }
.type.a, .type.b { padding-bottom: 88px; }
.type.a { grid-column: 3; }

/* colour */
.colour { padding: 120px 0 104px; background: var(--ink); color: #fff; }
.colour-head { display: grid; grid-template-columns: 1fr 1fr; align-items: end; padding: 0 var(--pad); margin-bottom: 60px; }
.colour h3 { max-width: 8em; }
.curtain { display: grid; grid-template-columns: repeat(4, 1fr); }
.curtain article { display: flex; flex-direction: column; align-items: flex-start; }
.curtain img { width: 100%; height: 620px; margin-bottom: 26px; }
.curtain h4, .curtain p, .curtain .text { margin-left: 28px; margin-right: 28px; }
.curtain article:first-child > :not(img) { margin-left: var(--pad); }
.curtain h4 { font-size: 26px; }
.curtain p { margin-top: 8px; max-width: 17em; }
.curtain .again { margin-top: auto; padding-top: 10px; color: #ffb9c9; }
.curtain .text { margin-top: 16px; }
.colour :focus-visible, .foot :focus-visible { outline-color: #9cc4fb; }

/* hours */
.hours { display: grid; grid-template-columns: 58cqw 1fr; align-items: center; background: #fff; }
.hours img { width: 100%; height: 760px; }
.hours > div { padding: 64px var(--pad) 64px 6cqw; }
.hours .lead { margin: 18px 0 26px; }
table { width: 100%; border-collapse: collapse; }
th, td { padding: 11px 0; border-bottom: 1px solid var(--line); font-weight: 400; text-align: left; }
td { text-align: right; font-variant-numeric: tabular-nums; }
.today th, .today td { font-weight: 600; }

.foot { display: flex; align-items: center; gap: 40px; padding: 36px var(--pad); background: var(--ink); color: #fff; }
.foot nav { display: flex; gap: 8px 30px; flex-wrap: wrap; margin-left: auto; }

@container (max-width: 1100px) {
  .top nav { display: none; }
  .top .btn { margin-left: auto; }
  .book { grid-template-columns: minmax(0, 1fr); gap: 48px; }
  .summary { position: static; display: grid; grid-template-columns: 1fr 1.3fr; }
  .summary img { height: 100%; }
  .days { grid-template-columns: repeat(7, 1fr); }
  .curls { grid-template-columns: 1fr 1fr; padding: 0 var(--pad) 72px; gap: 40px 20px; }
  .curls-main { grid-row: auto; grid-column: 1 / 3; margin: 0 calc(-1 * var(--pad)); width: 100cqw; height: 110cqw; max-height: 700px; }
  .curls-side { grid-column: 1 / 3; padding: 0; }
  .type.a, .type.b { padding: 0; grid-column: auto; }
  .hours { grid-template-columns: 1fr; }
  .hours img { height: 75cqw; }
  .hours > div { padding: 56px var(--pad) 72px; }
}
@container (max-width: 760px) {
  .hero { height: auto; padding-bottom: 20px; }
  .hero-img { object-position: 38% 50%; }
  .top { height: 76px; }
  .top .btn { min-height: 44px; padding: 0 16px; }
  .hero-copy { margin-top: 28px; }
  .hero-copy p { margin-top: 18px; max-width: 17em; font-size: 18px; }
  .quick { position: relative; right: auto; bottom: auto; width: auto; margin-top: 226px; padding: 18px; }
  .book { padding-top: 72px; padding-bottom: 80px; }
  .tabs { display: grid; grid-template-columns: repeat(4, auto); }
  .tabs label { padding: 10px 0; text-align: center; font-size: 16px; }
  .options label { grid-template-columns: 24px 1fr auto; gap: 2px 12px; padding: 12px 0; }
  .options label::before { grid-row: 1 / 3; }
  .o-name { font-size: 18px; line-height: 1.3; }
  .o-time { grid-column: 2; grid-row: 2; }
  .o-price { grid-row: 1 / 3; grid-column: 3; }
  .summary { display: block; }
  .summary img { height: 170px; }
  .colour { padding: 76px 0 64px; }
  .colour-head { grid-template-columns: 1fr; gap: 18px; margin-bottom: 40px; }
  .curtain { grid-template-columns: 1fr 1fr; row-gap: 48px; }
  .curtain img { height: 300px; margin-bottom: 18px; }
  .curtain h4 { font-size: 21px; }
  .curtain article > :is(h4, p, .text), .curtain article:first-child > :is(h4, p, .text) { margin-left: 20px; margin-right: 10px; }
  .foot { flex-direction: column; align-items: flex-start; gap: 20px; }
  .foot nav { margin: 0; }
}
@container (max-width: 480px) {
  .curls { grid-template-columns: 1fr; }
  .curls-main, .curls-side { grid-column: 1; }
  .type img { aspect-ratio: 1; }
}
@media (prefers-reduced-motion: reduce) { .site * { transition: none !important; } }
</style>
