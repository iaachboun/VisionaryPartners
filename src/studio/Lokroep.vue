<template>
  <div class="site">
    <section class="hero">
      <header class="top">
        <button type="button" class="brand" aria-label="De Lokroep, naar boven" @click="go('.site')">
          <svg class="mark" viewBox="0 0 64 64" aria-hidden="true">
            <path v-for="(d, i) in art.mark" :key="i" :d="d" fill="currentColor" />
            <path d="M12.4 14.5 1 12.2l10 7.6Z M10.8 21.4 2.6 26.4l9.4.9Z" fill="#ee3a1a" />
          </svg>
          <span>De Lokroep</span>
        </button>
        <nav aria-label="Hoofdmenu">
          <button v-for="n in nav" :key="n.to" type="button" @click="go(n.to)">{{ n.label }}</button>
        </nav>
        <button type="button" class="btn small" @click="go('.book')">Afspraak maken</button>
      </header>

      <div class="hero-copy">
        <h2><span>Haar dat </span><span>van zich </span><span>laat horen</span></h2>
        <p>Kapsalon in Utrecht voor vrouwen, mannen en iedereen met krullen. Je hoort vooraf hoe lang het duurt en wat het kost.</p>
        <div class="actions">
          <button type="button" class="btn" @click="go('.book')">Afspraak maken</button>
          <button type="button" class="btn line" @click="go('.prices')">Bekijk de prijzen</button>
        </div>
      </div>

      <div class="hero-art">
        <svg viewBox="0 0 1440 900" role="img" aria-label="Illustratie van een zingende vogel met een lijf van rode en oranje haarlokken">
          <path v-for="(p, i) in art.back" :key="'b' + i" :d="p.d" :fill="p.f" />
          <path d="M786 238C764 246 744 262 722 292C754 290 786 292 812 300Z" fill="#e8920a" />
          <path d="M806 224L700 210C738 228 754 244 744 270C766 262 786 262 806 270Z" fill="#6d0d17" />
          <path d="M800 256C782 250 764 254 750 268C770 266 786 268 802 274Z" fill="#ff9fcb" />
          <path d="M800 212C770 196 730 190 676 196C712 212 742 236 790 240Z" fill="#ffb520" />
          <path d="M800 208C770 196 730 190 676 196C720 202 760 210 798 226Z" fill="#ffdc8a" />
          <path d="M784 220C790 160 850 138 905 158C965 180 985 240 960 300C930 350 850 350 812 316C786 292 778 256 784 220Z" fill="#ee3a1a" />
          <path v-for="(p, i) in art.cheek" :key="'c' + i" :d="p.d" :fill="p.f" />
          <circle cx="846" cy="222" r="27" fill="#6d0d17" />
          <circle cx="846" cy="222" r="22" fill="#ffe3ee" />
          <circle cx="841" cy="220" r="14" fill="#0b3b31" />
          <circle cx="836" cy="214" r="5" fill="#ffe3ee" />
          <path v-for="(p, i) in art.quiff" :key="'q' + i" :d="p.d" :fill="p.f" />
        </svg>
      </div>
    </section>

    <section class="prices">
      <div class="prices-head">
        <h3>Behandelingen en prijzen</h3>
        <p>Wassen zit bij elke knipbeurt in. Kies een behandeling om te zien wanneer je terechtkunt.</p>
      </div>
      <div class="lists">
        <div v-for="g in groups" :key="g.id" class="list">
          <h4>{{ g.name }}</h4>
          <ul>
            <li v-for="t in g.items" :key="t.id">
              <button type="button" @click="pick(t.id)">
                <span class="t-name">{{ t.name }}</span>
                <span class="t-time">{{ span(t.min) }}</span>
                <span class="t-price">{{ price(t) }}</span>
              </button>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <section class="curls">
      <div class="curls-head">
        <h3>Krullen knippen we droog</h3>
        <p>Nat haar hangt langer dan het straks valt. Daarom knippen we elke krul zoals je hem draagt, en leren we je daarna hoe je hem thuis zo houdt.</p>
        <button type="button" class="btn light" @click="pick('k1')">Kies krullen knippen</button>
      </div>
      <div class="types">
        <article v-for="c in curlTypes" :key="c.name">
          <svg :viewBox="c.box" aria-hidden="true">
            <path v-for="(p, i) in art[c.art]" :key="i" :d="p.d" :fill="p.f" />
          </svg>
          <div>
            <h4>{{ c.name }}</h4>
            <p>{{ c.text }}</p>
            <p class="tip">{{ c.tip }}</p>
          </div>
        </article>
      </div>
    </section>

    <section class="colour">
      <div class="colour-copy">
        <h3>Kleur die mooi uitgroeit</h3>
        <p class="lead">We bepalen de kleur bij daglicht en kijken eerst hoe vaak je terug wilt komen. Daar kiezen we de techniek op.</p>
        <dl>
          <div v-for="k in techniques" :key="k.name">
            <dt>{{ k.name }}</dt>
            <dd>{{ k.text }}</dd>
          </div>
        </dl>
      </div>
      <svg class="colour-art" viewBox="0 0 760 860" preserveAspectRatio="xMinYMid slice" aria-hidden="true">
        <path v-for="(p, i) in art.colour" :key="i" :d="p.d" :fill="p.f" />
      </svg>
    </section>

    <section class="book">
      <h3>Afspraak maken</h3>
      <div class="book-grid">
        <div class="choose">
          <fieldset>
            <legend>Waarvoor kom je?</legend>
            <div class="tabs">
              <label v-for="g in groups" :key="g.id" :class="{ on: g.id === group }">
                <input v-model="group" type="radio" name="lokroep-groep" :value="g.id" @change="firstOf(g)" />{{ g.name }}
              </label>
            </div>
          </fieldset>
          <fieldset>
            <legend>Welke behandeling?</legend>
            <div class="options">
              <label v-for="t in current.items" :key="t.id" :class="{ on: t.id === treatment }">
                <input v-model="treatment" type="radio" name="lokroep-behandeling" :value="t.id" @change="fixTime" />
                <span>{{ t.name }}</span>
              </label>
            </div>
          </fieldset>
          <div class="when">
            <label>Dag
              <select v-model="day" @change="fixTime">
                <option v-for="d in openDays" :key="d.n" :value="d.n">{{ d.name }}</option>
              </select>
            </label>
            <label>Begintijd
              <select v-model.number="time" @change="done = false">
                <option v-for="m in times" :key="m" :value="m">{{ clock(m) }}</option>
              </select>
            </label>
          </div>
        </div>

        <div class="result" aria-live="polite">
          <p class="r-name">{{ chosen.name }}</p>
          <p class="r-price"><small v-if="chosen.from">vanaf </small>€ {{ chosen.eur }}</p>
          <div class="ruler" aria-hidden="true">
            <svg viewBox="0 0 560 120">
              <path v-for="(p, i) in durationLock" :key="i" :d="p.d" :fill="p.f" />
            </svg>
            <ol><li v-for="h in 5" :key="h">{{ h - 1 }}<template v-if="h === 1"> uur</template></li></ol>
          </div>
          <p class="r-when">Je zit {{ span(chosen.min) }} in de stoel. {{ dayName }} om {{ clock(time) }} beginnen, dan ben je rond {{ clock(time + chosen.min) }} klaar.</p>
          <button type="button" class="btn" @click="done = true">Kies dit moment</button>
          <p v-if="done" class="r-done">Gekozen: {{ dayName.toLowerCase() }} om {{ clock(time) }}. Kom met droog haar, zoals je het normaal draagt.</p>
        </div>
      </div>
    </section>

    <footer class="foot">
      <svg class="foot-mark" viewBox="0 0 64 64" aria-hidden="true">
        <path v-for="(d, i) in art.mark" :key="i" :d="d" fill="#ff9fcb" />
        <path d="M12.4 14.5 1 12.2l10 7.6Z M10.8 21.4 2.6 26.4l9.4.9Z" fill="#ffb520" />
      </svg>
      <div class="hours">
        <h3>Openingstijden</h3>
        <p>{{ todayLine }}</p>
        <table>
          <tbody>
            <tr v-for="d in days" :key="d.n" :class="{ today: d.n === today }">
              <th scope="row">{{ d.name }}</th>
              <td>{{ d.from ? clock(d.from) + ' tot ' + clock(d.to) : 'Gesloten' }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="foot-base">
        <button type="button" class="brand" aria-label="De Lokroep, naar boven" @click="go('.site')">
          <svg class="mark" viewBox="0 0 64 64" aria-hidden="true">
            <path v-for="(d, i) in art.mark" :key="i" :d="d" fill="currentColor" />
            <path d="M12.4 14.5 1 12.2l10 7.6Z M10.8 21.4 2.6 26.4l9.4.9Z" fill="#ffb520" />
          </svg>
          <span>De Lokroep</span>
        </button>
        <nav aria-label="Voetmenu">
          <button v-for="n in nav" :key="n.to" type="button" @click="go(n.to)">{{ n.label }}</button>
        </nav>
        <p>Kapsalon in Utrecht</p>
      </div>
    </footer>
  </div>
</template>

<script>
/* Hair is drawn, not exported: every lock is a spine of [x, y, half width] points
   from which the outline, the shadow side and the separate strands are derived. */
const spline = (a, b, c, d, t) =>
  0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t)

function sample(points, n, soften = 40) {
  const m = points.length - 1
  const raw = []
  for (let i = 0; i <= m * 24; i++) {
    const k = Math.min(Math.floor(i / 24), m - 1)
    const t = i / 24 - k
    const p = [points[Math.max(k - 1, 0)], points[k], points[k + 1], points[Math.min(k + 2, m)]]
    raw.push([0, 1, 2].map((j) => spline(p[0][j], p[1][j], p[2][j], p[3][j], t)))
  }
  // even spacing along the length keeps strands smooth in tight curls
  const len = [0]
  for (let i = 1; i < raw.length; i++) len.push(len[i - 1] + Math.hypot(raw[i][0] - raw[i - 1][0], raw[i][1] - raw[i - 1][1]))
  const out = []
  let k = 1
  for (let i = 0; i <= n; i++) {
    const at = (i / n) * len[len.length - 1]
    while (k < raw.length - 1 && len[k] < at) k++
    const f = (at - len[k - 1]) / (len[k] - len[k - 1] || 1)
    out.push(raw[k].map((v, j) => raw[k - 1][j] + (v - raw[k - 1][j]) * f))
  }
  // relax the joints between control points
  for (let pass = 0; pass < soften; pass++) {
    for (let i = 1; i < n; i++) out[i] = out[i].map((v, j) => (out[i - 1][j] + 2 * v + out[i + 1][j]) / 4)
  }
  return out.map((p, i) => {
    const a = out[Math.max(i - 1, 0)]
    const b = out[Math.min(i + 1, n)]
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
    return { x: p[0], y: p[1], w: Math.max(p[2], 0), nx: -(b[1] - a[1]) / l, ny: (b[0] - a[0]) / l }
  })
}

function band(s, u, d, from = 0, to = 1, taper = true) {
  const i0 = Math.round(from * (s.length - 1))
  const i1 = Math.round(to * (s.length - 1))
  const left = []
  const right = []
  for (let i = i0; i <= i1; i++) {
    const q = s[i]
    const k = taper ? Math.pow(Math.max(0, Math.sin((Math.PI * (i - i0)) / (i1 - i0 || 1))), 0.6) : 1
    const at = (o) => (q.x + q.nx * q.w * o).toFixed(2) + ' ' + (q.y + q.ny * q.w * o).toFixed(2)
    left.push(at(u - d * k))
    right.unshift(at(u + d * k))
  }
  return 'M' + left.concat(right).join('L') + 'Z'
}

function strands(s, seed, tones, n) {
  let v = seed * 7919 + 13
  const r = () => (v = (v * 16807) % 2147483647) / 2147483647
  const out = [
    { d: band(s, 0, 1, 0, 1, false), f: tones[0] },
    { d: band(s, 0.8, 0.2, 0, 1, false), f: tones[1] }
  ]
  for (let i = 0; i < n; i++) {
    const u = -0.86 + (1.5 * (i + 0.5)) / n + (r() - 0.5) * 0.1
    out.push({ d: band(s, u, 0.035 + r() * 0.055, r() * 0.26, 0.72 + r() * 0.28), f: tones[[1, 2, 3][i % 3]] })
  }
  return out
}

const lock = (points, seed, tones, n = 7, res = 240) => strands(sample(points, res), seed, tones, n)

// points along a spiral, so a lock can end in a curl
const curl = (cx, cy, r0, r1, a0, a1, w0, w1, n = 12) =>
  Array.from({ length: n }, (_, i) => {
    const t = i / (n - 1)
    const a = ((a0 + (a1 - a0) * t) * Math.PI) / 180
    const r = r0 + (r1 - r0) * t
    return [cx + r * Math.cos(a), cy + r * Math.sin(a), w0 + (w1 - w0) * t]
  })

// a ribbon wound around a vertical axis; the far side goes behind the near side
function coil(cx, y0, turns, amp, pitch, h, seed, tones, n) {
  const back = []
  const front = []
  for (let i = 0; i < turns * 2; i++) {
    const s = []
    for (let j = 0; j <= 24; j++) {
      const th = Math.PI * (i + j / 24)
      const t = th / (Math.PI * 2 * turns)
      const k = 1 - 0.5 * t * t
      const end = Math.min(1, (1 - t) * turns * 1.6)
      s.push({ x: cx - amp * k * Math.cos(th), y: y0 + pitch * turns * t + amp * 0.2 * k * Math.sin(th), w: h * k * end, nx: 0, ny: 1 })
    }
    if (i % 2) back.push({ d: band(s, 0, 1, 0, 1, false), f: tones[4] })
    else front.push(...strands(s, seed + i, tones, n))
  }
  return back.concat(front)
}

const RED = ['#ee3a1a', '#a81712', '#ff7a2b', '#ffb520', '#7d0f14']
const ORANGE = ['#ff7a2b', '#d8300f', '#ffb520', '#ffe3ee', '#a81712']
const DARK = ['#a81712', '#6d0d17', '#ee3a1a', '#ff7a2b', '#560a14']
const PINK = ['#ff9fcb', '#e8508f', '#ffe3ee', '#ee3a1a', '#b8286a']
const GREEN = ['#0f6b52', '#0b3b31', '#ff9fcb', '#3fa37f', '#07261f']

const wave = (x, seed, tones) =>
  lock([[x, -40, 36], [x + 28, 80, 38], [x - 24, 195, 38], [x + 26, 310, 35], [x - 20, 415, 28], [x + 14, 505, 15], [x - 4, 575, 1]], seed, tones, 8)

const markSpine = sample(
  [...curl(23, 21, 2.4, 11.5, 130, -190, 0.6, 5, 11), [15, 35, 6.6], [25, 46.5, 8.4], [39, 47, 8.2], [51, 36, 5.4], [59, 17, 0.2]],
  160,
  6
)

const art = {
  back: [
    lock([[930, 270, 40], [1080, 185, 80], [1250, 185, 95], [1420, 290, 85], [1540, 480, 60]], 1, DARK, 9),
    lock([[910, 290, 40], [1100, 265, 95], [1290, 345, 112], [1390, 520, 98], [1350, 690, 76], ...curl(1235, 725, 112, 16, 20, 450, 62, 3)], 2, RED, 11),
    lock([[900, 290, 50], [1060, 320, 95], [1180, 430, 112], [1205, 600, 98], [1090, 745, 80], [900, 812, 64], [730, 800, 50], ...curl(610, 884, 90, 14, -72, -470, 42, 3)], 3, ORANGE, 11),
    lock([[880, 290, 60], [1000, 380, 88], [1065, 500, 92], [1040, 620, 72], ...curl(945, 650, 90, 14, 15, 440, 56, 3)], 4, DARK, 9),
    lock([[866, 250, 60], [872, 380, 84], [918, 500, 76], [900, 580, 58], ...curl(826, 585, 72, 12, 25, 430, 47, 3)], 5, RED, 9)
  ].flat(),
  cheek: lock([[806, 300, 2], [850, 322, 16], [905, 322, 26], [960, 296, 30], [1010, 262, 24]], 8, RED, 5),
  quiff: [
    lock([[1030, 330, 6], [1012, 235, 38], [955, 150, 42], ...curl(890, 128, 40, 8, -30, -380, 30, 2)], 12, DARK, 6),
    lock([[985, 300, 2], [950, 215, 38], [880, 158, 48], [812, 140, 36], ...curl(788, 114, 30, 7, 100, 430, 21, 2)], 9, ORANGE, 7)
  ].flat(),
  wave: [...wave(80, 1, DARK), ...wave(220, 3, DARK), ...wave(150, 2, RED)],
  coil: [...coil(95, -60, 6, 66, 98, 40, 5, DARK, 5), ...coil(212, -90, 7, 70, 98, 40, 6, ORANGE, 5)],
  tight: [0, 4, 2, 1, 5, 3].flatMap((i) => coil(40 + i * 46, -50 - (i % 3) * 16, 13 - (i % 2) * 2 + (i % 3), 31, 41, 16, i + 1, [DARK, RED, PINK][i % 3], 3)),
  colour: [
    lock([[900, 250, 70], [700, 210, 90], [520, 330, 86], [370, 490, 70], ...curl(170, 560, 92, 12, 55, 430, 52, 2)], 31, GREEN, 10),
    lock([[900, 380, 70], [720, 430, 96], [560, 380, 92], [420, 230, 72], [270, 130, 52], ...curl(140, 200, 86, 12, -80, -450, 44, 2)], 22, PINK, 10),
    lock([[900, 120, 80], [740, 220, 100], [620, 420, 100], [540, 620, 84], [400, 740, 66], ...curl(330, 640, 88, 12, 100, 480, 50, 2)], 23, RED, 11),
    lock([[900, 560, 90], [760, 620, 92], [600, 520, 80], ...curl(505, 350, 96, 12, 135, 510, 60, 2, 14)], 24, DARK, 9)
  ].flat(),
  // two strands with a real gap, so the mark works on any ground
  mark: [band(markSpine, -0.36, 0.64, 0, 1, false), band(markSpine, 0.74, 0.26, 0.42, 1, true)]
}

const min = (h, m = 0) => h * 60 + m

export default {
  name: 'LokroepSite',
  data() {
    return {
      art,
      group: 'krullen',
      treatment: 'k1',
      day: 4,
      time: min(14),
      done: false,
      today: new Date().getDay(),
      nav: [
        { label: 'Behandelingen', to: '.prices' },
        { label: 'Krullen', to: '.curls' },
        { label: 'Kleur', to: '.colour' },
        { label: 'Openingstijden', to: '.foot' }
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
      curlTypes: [
        { name: 'Slag', art: 'wave', box: '0 0 300 600', text: 'Golven die snel uitzakken. We halen gewicht weg aan de binnenkant, zodat de slag omhoog komt.', tip: 'Elke 8 tot 10 weken knippen' },
        { name: 'Pijpenkrul', art: 'coil', box: '0 0 300 600', text: 'Losse spiralen die elk hun eigen kant op willen. We knippen ze één voor één, op de plek waar ze springen.', tip: 'Elke 3 maanden knippen' },
        { name: 'Kroeshaar', art: 'tight', box: '0 0 300 600', text: 'Kleine, dichte krul die vocht nodig heeft. We werken de vorm rondom uit en ontwarren alleen met de hand.', tip: 'Elke 3 tot 4 maanden knippen' }
      ],
      techniques: [
        { name: 'Balayage', text: 'Met de hand geschilderd, zonder harde lijn. Twee keer per jaar bijwerken is genoeg.' },
        { name: 'Folies', text: 'Fijne plukken vanaf de aanzet, voor een duidelijk lichter geheel. Terug na 10 weken.' },
        { name: 'Uitgroei kleuren', text: 'Je vaste kleur, alleen op het nieuwe haar. Terug na 5 tot 6 weken.' },
        { name: 'Kleurcorrectie', text: 'Ging het ergens anders mis? We testen eerst een pluk en maken daarna een plan.' }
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
    current() { return this.groups.find((g) => g.id === this.group) },
    chosen() { return this.current.items.find((t) => t.id === this.treatment) },
    openDays() { return this.days.filter((d) => d.from) },
    dayName() { return this.days.find((d) => d.n === this.day).name },
    times() {
      const d = this.days.find((x) => x.n === this.day)
      const out = []
      for (let m = d.from; m + this.chosen.min <= d.to; m += 30) out.push(m)
      return out
    },
    todayLine() {
      const i = this.days.findIndex((d) => d.n === this.today)
      const d = this.days[i]
      if (d.from) return 'Vandaag open van ' + this.clock(d.from) + ' tot ' + this.clock(d.to) + '.'
      return 'Vandaag gesloten. Dinsdag zijn we er weer vanaf 10:00.'
    },
    // the lock grows with the length of the appointment: 130 units per hour
    durationLock() {
      const len = (this.chosen.min / 60) * 130
      const n = Math.max(2, Math.round(len / 60))
      const pts = [[-20, 60, 30]]
      for (let i = 1; i < n; i++) pts.push([(len * i) / n, 60 + (i % 2 ? -13 : 13), 32 - (10 * i) / n])
      pts.push([len, 56, 0.5])
      return lock(pts, 6, RED, 8, 100)
    }
  },
  methods: {
    go(sel) {
      const el = sel === '.site' ? this.$el : this.$el.querySelector(sel)
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      el.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' })
    },
    clock(m) { return Math.floor(m / 60) + ':' + String(m % 60).padStart(2, '0') },
    span(m) {
      const h = Math.floor(m / 60)
      const r = m % 60
      if (!h) return r + ' min'
      return h + ' uur' + (r ? ' en ' + r + ' min' : '')
    },
    price(t) { return (t.from ? 'vanaf ' : '') + '€ ' + t.eur },
    firstOf(g) {
      this.treatment = g.items[0].id
      this.fixTime()
    },
    fixTime() {
      this.done = false
      if (!this.times.includes(this.time)) this.time = this.times.filter((m) => m <= this.time).pop() || this.times[0]
    },
    pick(id) {
      this.group = this.groups.find((g) => g.items.some((t) => t.id === id)).id
      this.treatment = id
      this.fixTime()
      this.go('.book')
    }
  }
}
</script>

<style scoped>
@font-face { font-family: 'Lokroep Kop'; src: url('./fonts/gasoek-one-latin-400-normal.woff2') format('woff2'); font-weight: 400; font-display: swap; }
@font-face { font-family: 'Lokroep Tekst'; src: url('./fonts/hanken-grotesk-latin-wght-normal.woff2') format('woff2'); font-weight: 100 900; font-display: swap; }

.site {
  --pink: #ff9fcb; --pale: #ffe3ee; --red: #ee3a1a; --ox: #6d0d17; --saffron: #ffb520; --ink: #0b3b31;
  --pad: 3.9cqw;
  container-type: inline-size;
  position: relative;
  overflow: hidden;
  background: var(--pale);
  color: var(--ink);
  font: 500 18px/1.5 'Lokroep Tekst', sans-serif;
  text-align: left;
}
.site *, .site *::before { box-sizing: border-box; }
h2, h3, h4, p, ul, ol, dl, dd, fieldset, legend { margin: 0; padding: 0; border: 0; }
ul, ol { list-style: none; }
h2, h3, h4 { font-family: 'Lokroep Kop', sans-serif; font-weight: 400; color: inherit; text-wrap: balance; }
h3 { font-size: clamp(40px, 5cqw, 80px); line-height: .98; letter-spacing: -.01em; }
h4 { font-size: 32px; line-height: 1.1; }
button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; text-align: left; }
svg { display: block; max-width: none; }
:focus-visible { outline: 3px solid currentColor; outline-offset: 4px; }

.btn { white-space: nowrap; background: var(--ink); color: var(--pale); font-weight: 700; padding: 17px 28px; border: 3px solid var(--ink); transition: background .15s, color .15s; }
.btn:focus-visible { outline-color: var(--ink); }
.btn:hover { background: var(--ox); border-color: var(--ox); }
.btn.line { background: transparent; color: var(--ink); }
.btn.line:hover { background: var(--ink); border-color: var(--ink); color: var(--pale); }
.btn.small { padding: 10px 20px; }

/* hero */
.hero { position: relative; z-index: 1; min-height: 62.5cqw; background: var(--pink); }
.top { position: relative; z-index: 2; display: flex; align-items: center; gap: 44px; padding: 22px var(--pad); }
.brand { display: flex; align-items: center; gap: 10px; font: 400 30px/1 'Lokroep Kop', sans-serif; white-space: nowrap; }
.mark { width: 54px; height: 54px; }
.top nav { display: flex; gap: 32px; margin-left: auto; font-weight: 650; }
nav button:hover { text-decoration: underline; text-decoration-thickness: 3px; text-underline-offset: 6px; }
.hero-copy { position: relative; z-index: 2; padding: 7.4cqw 0 0 var(--pad); width: 53cqw; }
h2 { font-size: 8.3cqw; line-height: .93; letter-spacing: -.012em; }
h2 span { display: block; white-space: nowrap; }
.hero-copy p { margin-top: 30px; max-width: 25em; font-size: 20px; line-height: 1.45; }
.actions { display: flex; flex-wrap: wrap; gap: 14px; margin-top: 28px; }
.hero-art { position: absolute; left: 0; top: 3.4cqw; width: 100cqw; pointer-events: none; }
.hero-art svg { width: 100%; height: auto; overflow: visible; }

/* price list */
.prices { padding: 150px var(--pad) 120px; }
.prices-head { display: grid; grid-template-columns: 7fr 5fr; gap: 40px; align-items: end; }
.prices-head p { max-width: 26em; }
.lists { display: grid; grid-template-columns: 1fr 1fr; gap: 64px 6cqw; margin-top: 72px; }
.list h4 { font-size: 44px; color: #c4240a; padding-bottom: 14px; }
.list li { border-top: 2px solid var(--ink); }
.list li button { display: grid; grid-template-columns: 1fr 9em 6.4em; gap: 12px; align-items: baseline; width: 100%; padding: 13px 0; }
.list li button:hover { background: var(--pink); box-shadow: -14px 0 var(--pink), 14px 0 var(--pink); }
.t-name { font-weight: 700; font-size: 20px; }
.t-price { font-weight: 700; font-size: 20px; text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; }

/* curls */
.curls { background: var(--ink); color: var(--pale); padding: 0 var(--pad) 110px; display: grid; grid-template-columns: 4fr 8fr; gap: 5cqw; }
.curls-head { padding-top: 110px; }
.curls-head p { margin-top: 28px; max-width: 24em; }
.btn.light { margin-top: 30px; background: var(--pink); border-color: var(--pink); color: var(--ink); }
.btn.light:hover { background: var(--pale); border-color: var(--pale); }
.btn.light:focus-visible { outline-color: var(--pale); }
.types { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2.6cqw; }
.types svg { width: 100%; height: auto; }
.types h4 { margin-top: 26px; color: var(--pink); }
.types p { margin-top: 10px; font-size: 17px; }
.types .tip { font-weight: 700; color: var(--saffron); }

/* colour */
.colour { position: relative; background: var(--saffron); display: grid; grid-template-columns: 50cqw 50cqw; }
.colour-copy { padding: 110px 0 110px var(--pad); }
.lead { margin-top: 26px; max-width: 28em; font-size: 20px; }
dl { margin-top: 44px; display: grid; gap: 24px; }
dl > div { display: grid; grid-template-columns: 11.5em 1fr; gap: 20px; }
dt { font: 400 24px/1.2 'Lokroep Kop', sans-serif; }
dl > div { grid-template-columns: 230px 1fr; }
.colour-art { position: absolute; right: 0; top: 0; width: 47cqw; height: 100%; }

/* booking */
.book { padding: 110px var(--pad) 120px; }
.book-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 6cqw; margin-top: 56px; }
.choose { display: grid; gap: 36px; align-content: start; }
legend, .when label { font-weight: 700; }
.tabs { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 14px; }
.site input { position: absolute; opacity: 0; width: 1px; height: 1px; }
.tabs label { position: relative; border: 3px solid var(--ink); padding: 10px 20px; font-weight: 700; cursor: pointer; }
.tabs label.on { background: var(--ink); color: var(--pale); }
.tabs label:hover:not(.on) { background: var(--pink); }
label:focus-within:has(:focus-visible) { outline: 3px solid var(--red); outline-offset: 3px; }
.options { margin-top: 8px; }
.options label { position: relative; display: flex; align-items: center; gap: 16px; padding: 13px 0; border-bottom: 2px solid var(--ink); font-size: 20px; cursor: pointer; }
.options label::before { content: ''; flex: none; width: 22px; height: 22px; border: 3px solid var(--ink); border-radius: 50%; }
.options label.on { font-weight: 700; }
.options label.on::before { background: radial-gradient(var(--red) 0 5.5px, transparent 6.5px); }
.when { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
select { display: block; width: 100%; margin-top: 10px; padding: 13px 14px; font: inherit; font-weight: 500; color: var(--ink); background: #fff; border: 3px solid var(--ink); border-radius: 0; }
.result { background: var(--pink); padding: 40px 44px 44px; }
.r-name { font-size: 22px; font-weight: 700; }
.r-price { font: 400 clamp(60px, 7.4cqw, 116px)/1 'Lokroep Kop', sans-serif; margin-top: 6px; white-space: nowrap; }
.r-price small { font-size: .36em; }
.ruler { margin: 26px -44px; }
.ruler svg { width: 100%; height: auto; }
.ruler ol { display: grid; grid-template-columns: repeat(4, 23.214%) 1fr; font-weight: 700; font-size: 16px; border-top: 3px solid var(--ink); }
.ruler li { padding: 6px 0 0 8px; border-left: 3px solid var(--ink); white-space: nowrap; }
.ruler li:first-child { border-left: 0; }
.r-when { max-width: 27em; margin-bottom: 26px; }
.r-done { margin-top: 18px; font-weight: 700; }

/* hours and footer */
.foot { position: relative; background: var(--ink); color: var(--pale); padding: 110px var(--pad) 34px; overflow: hidden; }
.foot-mark { position: absolute; right: -3cqw; top: 40px; width: 50cqw; }
.hours { position: relative; width: 42cqw; }
.hours > p { margin-top: 20px; }
table { width: 100%; margin-top: 34px; border-collapse: collapse; font-size: 20px; }
th, td { padding: 11px 0; border-bottom: 2px solid #2c6455; font-weight: 500; text-align: left; }
td { text-align: right; font-variant-numeric: tabular-nums; }
.today th, .today td { color: var(--saffron); font-weight: 700; }
.foot-base { position: relative; display: flex; align-items: center; gap: 32px; margin-top: 110px; }
.foot-base nav { display: flex; flex-wrap: wrap; gap: 12px 28px; margin-left: auto; }

@container (max-width: 1100px) {
  .top nav { display: none; }
  .top .small { margin-left: auto; }
  .curls, .prices-head { grid-template-columns: 1fr; }
  .curls-head { padding-top: 80px; }
  .types { order: -1; }
  .lists { gap: 48px 5cqw; }
  .list li button { grid-template-columns: 1fr auto; }
  .t-time { order: 3; font-size: 16px; grid-column: 1 / -1; margin-top: -10px; }
  dl > div { grid-template-columns: 1fr; gap: 2px; }
  .hero-copy p { font-size: 18px; }
  .hero { min-height: 84cqw; }
  h2 { font-size: 7.6cqw; }
  .hero-art { top: 22cqw; }
  .hero-copy { padding-top: 3cqw; }
  .actions { width: 30cqw; }
}
@container (max-width: 760px) {
  .site, .hero, .prices, .curls, .colour, .book, .foot { --pad: 20px; }
  .top { padding: 14px 20px; gap: 12px; }
  .top .brand { font-size: 22px; gap: 4px; }
  .mark { width: 42px; height: 42px; }
  .btn.small { padding: 8px 12px; font-size: 15px; }
  .hero-copy { width: auto; padding: 24px 20px 0; }
  h2 { font-size: 15.6cqw; }
  .hero-copy p { margin-top: 20px; }
  .actions { margin-top: 22px; width: auto; }
  .hero-art { position: relative; top: 0; height: 128cqw; }
  .hero-art svg { width: 228cqw; margin-left: -104cqw; margin-top: -5cqw; }
  .prices { padding: 72px 20px; }
  .prices-head { gap: 18px; }
  .lists { grid-template-columns: 1fr; margin-top: 44px; }
  .curls { padding: 0 20px 72px; gap: 48px; }
  .curls-head { padding-top: 72px; }
  .types { order: 0; grid-template-columns: 1fr; gap: 0; margin-bottom: -72px; }
  .types article { display: grid; grid-template-columns: 34cqw 1fr; gap: 20px; }
  .types article > div { align-self: center; padding: 24px 0; }
  .types h4 { margin-top: 0; }
  .colour { grid-template-columns: 1fr; }
  .colour-copy { padding: 72px 20px 24px; }
  .colour-art { position: relative; width: 100%; height: 96cqw; }
  .book { padding: 72px 20px; }
  .book-grid { grid-template-columns: minmax(0, 1fr); margin-top: 36px; }
  .result { margin: 0 -20px; padding: 32px 20px 40px; }
  .ruler { margin: 26px -20px; }
  .foot { padding-top: 72px; }
  .foot-mark { position: static; width: 78cqw; margin: 30px 0 0 auto; }
  .foot { display: flex; flex-direction: column; }
  .hours { order: -1; width: auto; }
  .foot-base { flex-wrap: wrap; margin-top: 40px; gap: 22px; }
  .foot-base nav { margin: 0; width: 100%; }
}
</style>
