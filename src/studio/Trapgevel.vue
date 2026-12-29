<template>
  <div class="site">
    <header class="kop">
      <button type="button" class="merk" @click="naar('top')" aria-label="Trapgevel, naar boven">
        <svg viewBox="0 0 72 72" aria-hidden="true"><path fill-rule="evenodd" d="M28 3h16v9h8v9h8v9h8v39H4V30h8v-9h8v-9h8ZM36 24.5a18.5 18.5 0 1 0 0 37a18.5 18.5 0 1 0 0-37Z"/><path fill-rule="evenodd" d="M34.1 32.0L34.6 28.9L37.4 28.9L37.9 32.0L40.4 32.7L42.4 30.3L44.8 31.9L43.6 34.7L45.3 36.7L48.3 35.8L49.4 38.4L46.8 40.1L47.2 42.7L50.2 43.6L49.8 46.4L46.7 46.4L45.6 48.8L47.6 51.2L45.7 53.3L43.1 51.7L40.9 53.1L41.3 56.2L38.6 57.0L37.3 54.1L34.7 54.1L33.4 57.0L30.7 56.2L31.1 53.1L28.9 51.7L26.3 53.3L24.4 51.2L26.4 48.8L25.3 46.4L22.2 46.4L21.8 43.6L24.8 42.7L25.2 40.1L22.6 38.4L23.7 35.8L26.7 36.7L28.4 34.7L27.2 31.9L29.6 30.3L31.6 32.7ZM36 35.5a7.5 7.5 0 1 0 0 15a7.5 7.5 0 1 0 0-15Z"/><circle cx="36" cy="43" r="3.6"/><path d="M36 43 18.5 60.5" stroke="#FFC421" stroke-width="5.5" stroke-linecap="round"/><path d="M10 60.5h17" stroke="#FFC421" stroke-width="6.5" stroke-linecap="round"/></svg>
        <span>Trapgevel</span>
      </button>
      <nav aria-label="Hoofdmenu Trapgevel">
        <button v-for="n in nav" :key="n[0]" type="button" @click="naar(n[0])">{{ n[1] }}</button>
      </nav>
      <button type="button" class="knop klein" @click="naar('brengen')">Fiets brengen</button>
    </header>

    <section class="hero" data-s="top">
      <div class="hero-tekst">
        <h2>Lopend gebracht, fietsend naar huis</h2>
        <p>Fietsenmaker in Haarlem voor stadsfietsen, <span class="heel">e-bikes</span> en bakfietsen. Kleine reparaties doen we terwijl je wacht, voor een vaste prijs.</p>
        <div class="knoppen">
          <button type="button" class="knop" @click="naar('stuk')">Wijs aan wat er stuk is</button>
          <button type="button" class="tekstknop" @click="naar('prijzen')">Bekijk de prijslijst</button>
        </div>
      </div>
      <svg class="scene" viewBox="0 0 1440 816" preserveAspectRatio="xMaxYMax slice" role="img" aria-label="Een gele stadsfiets hangt aan de hijsbalk van een groen trapgevelhuis">
        <defs>
          <pattern id="trapgevel-steen" width="44" height="24" patternUnits="userSpaceOnUse">
            <path d="M0 .75H44M0 12.750H44M11 0V12M33 12V24" stroke="#0A3F36" stroke-width="1.5" fill="none" />
          </pattern>
          <clipPath id="trapgevel-muur"><path :d="gevel" /></clipPath>
        </defs>
        <g transform="translate(0 56)"><g fill="#E9A5B2">
          <path d="M0 816V640H34V610H62V580H92V552H128V580H158V610H186V640H214V816Z" />
          <path d="M214 816V664H236C236 624 262 632 262 590H314C314 632 340 624 340 664H360V816Z" />
          <path d="M360 816V612H384V584H410V556H438V530H480V556H508V584H534V612H560V816Z" />
          <path d="M560 816V676L650 590L740 676V816Z" />
          <path d="M1300 816V566L1376 494L1452 566V816Z" />
        </g>
        <g fill="#DE92A1">
          <path d="M52 668h28v44H52zM96 668h28v44H96zM140 668h28v44h-28zM100 600h20v30h-20zM250 690h26v44h-26zM296 690h26v44h-26zM278 616h20v32h-20zM392 640h28v46h-28zM446 640h28v46h-28zM500 640h28v46h-28zM448 572h24v36h-24zM600 700h30v44h-30zM664 700h30v44h-30zM1340 590h30v50h-30zM1396 590h30v50h-30z" />
        </g></g>
        <!-- gevel -->
        <path :d="gevel" fill="#0D4A40" />
        <g clip-path="url(#trapgevel-muur)">
          <rect x="740" y="20" width="580" height="800" fill="url(#trapgevel-steen)" />
          <path d="M1190 20H1330V816H1230V330H1190Z" fill="#082F29" opacity=".35" />
          <g fill="#1B6557"><path d="M740 372h580v12H740zM740 556h580v12H740z" /></g>
        </g>
        <!-- dekstenen -->
        <g>
          <g v-for="(d, i) in dek" :key="i">
            <rect :x="d[0]" :y="d[1]" :width="d[2]" height="13" fill="#FFF6F7" />
            <rect :x="d[0]" :y="d[1] + 13" :width="d[2]" height="5" fill="#082F29" opacity=".55" />
          </g>
        </g>
        <!-- luik -->
        <path d="M990 226v-68a40 40 0 0 1 80 0v68Z" fill="#FFF6F7" />
        <path d="M998 220v-62a32 32 0 0 1 64 0v62Z" fill="#082F29" />
        <path d="M986 220h-40v-62q8 -26 40 -32ZM1074 220h40v-62q-8 -26 -40 -32Z" fill="#E03A24" />
        <path d="M986 126v94h-7v-91ZM1114 220h-7v-71l7 9Z" fill="#A82414" />
        <path d="M948 178h38M948 206h38M1074 178h38M1074 206h38" stroke="#A82414" stroke-width="3" />
        <path d="M982 220h96v11h-96z" fill="#FFF6F7" />
        <!-- ramen -->
        <g v-for="x in [790, 1170]" :key="x">
          <path :d="`M${x - 8} 256h116v108h-116z`" fill="#1B6557" />
          <path :d="`M${x} 264h100v92h-100z`" fill="#082F29" />
          <path :d="`M${x} 264h70l-52 92h-18z`" fill="#17594D" />
          <path :d="`M${x + 50} 264v92M${x} 304h100`" stroke="#FFF6F7" stroke-width="5" />
          <path :d="`M${x - 12} 362h124v9h-124z`" fill="#FFF6F7" />
        </g>
        <!-- pui -->
        <path d="M766 588h528v228H766z" fill="#082F29" />
        <path d="M782 604h150v164H782zM1128 604h150v164h-150z" fill="#17594D" /><path d="M948 604h164v212H948z" fill="#0B3B33" />
        <path d="M960 616h64v110h-64zM1036 616h64v110h-64z" fill="#17594D" />
        <path d="M782 604h90l-60 164h-30zM1128 604h70l-60 164h-10z" fill="#1F6B5D" />
        <!-- stoep -->
        <path d="M0 784H1440V816H0Z" fill="#082F29" /><path d="M0 784H1440V790H0Z" fill="#FFF6F7" />
        <path d="M722 772h72v12h-72zM1266 772h72v12h-72z" fill="#FFF6F7" />
        <ellipse cx="1030" cy="800" rx="330" ry="7" fill="#000" opacity=".35" />
        <!-- hijsbalk en fiets -->
        <g class="zwaai">
          <path d="M1030 92V262" stroke="#FFF6F7" stroke-width="5" />
          <path d="M1030 282L914 432M1030 282L1130 402" stroke="#FFF6F7" stroke-width="4.5" fill="none" />
          <path d="M1030 256v13a11 11 0 1 1 -11 12" fill="none" stroke="#FFC421" stroke-width="6" stroke-linecap="round" />
          <g transform="translate(790 608) scale(.425)" v-html="held"></g>
          <path d="M906 425l16 14M1126 392l7 21" stroke="#FFF6F7" stroke-width="8" stroke-linecap="round" />
        </g>
        <path d="M1008 48h44l8 8h-60z" fill="#FFF6F7" /><path d="M1012 56h36v34h-36z" fill="#FFC421" /><path d="M1012 56h36v7h-36z" fill="#C98F00" />
        <path d="M1048 63l10 8v32l-10 -13z" fill="#082F29" opacity=".5" />
        <circle cx="1030" cy="96" r="12" fill="#FFF6F7" stroke="#082F29" stroke-width="3" /><circle cx="1030" cy="96" r="3.5" fill="#082F29" />
      </svg>
    </section>

    <section class="stuk" data-s="stuk">
      <div class="stuk-kop">
        <h2>Wijs aan wat er stuk is</h2>
        <p>Klik op een onderdeel van de fiets of kies het in de lijst. Je ziet meteen wat het meestal is en wat het kost.</p>
      </div>
      <div class="stuk-werk">
        <svg class="tekening" viewBox="-385 -830 1980 1200" :class="'aan-' + deel" aria-hidden="true" @click="klik">
          <path d="M-385 352H1595" stroke="#0D4A40" stroke-width="5" />
          <g v-html="tekening"></g>
          <path class="wijzer" :d="huidig.lijn" fill="none" stroke="#D2321D" stroke-width="7" stroke-linejoin="miter" />
          <circle :cx="huidig.punt[0]" :cy="huidig.punt[1]" r="17" fill="#D2321D" stroke="#fff" stroke-width="7" />
        </svg>
        <div class="paneel" aria-live="polite">
          <h3>{{ huidig.naam }}</h3>
          <p class="klacht">{{ huidig.klacht }}</p>
          <p>{{ huidig.werk }}</p>
          <div class="prijs"><strong>€ {{ huidig.prijs[0] }}</strong><span>stadsfiets, inclusief onderdelen</span></div>
          <p class="ook">E-bike € {{ huidig.prijs[1] }}, bakfiets € {{ huidig.prijs[2] }}</p>
          <p class="duur">{{ huidig.duur }}</p>
        </div>
      </div>
      <fieldset class="delen">
        <legend>Onderdeel</legend>
        <label v-for="(d, k) in delen" :key="k" :class="{ gekozen: deel === k }">
          <input type="radio" name="trapgevel-deel" :value="k" v-model="deel" /><span>{{ d.naam }}</span>
        </label>
      </fieldset>
    </section>

    <section class="prijzen" data-s="prijzen">
      <svg class="tandwiel" viewBox="190 -60 420 300" preserveAspectRatio="xMinYMax meet" aria-hidden="true" v-html="tandwiel"></svg>
      <div class="prijzen-in">
        <div class="prijzen-kop">
          <h2>Vaste prijzen</h2>
          <p>Onderdelen, arbeid en btw zitten erin. Vinden we meer dan je dacht, dan bellen we voordat we verder sleutelen.</p>
        </div>
        <table>
          <thead><tr><th scope="col">Reparatie</th><th scope="col">Stadsfiets</th><th scope="col">E-bike</th><th scope="col">Bakfiets</th></tr></thead>
          <tbody>
            <tr v-for="r in lijst" :key="r[0]">
              <th scope="row">{{ r[0] }}<span>{{ r[1] }}</span></th><td>{{ r[2] }}</td><td>{{ r[3] }}</td><td>{{ r[4] }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="tweedehands" data-s="tweedehands">
      <div class="th-kop">
        <h2>Tweedehands, wel nagekeken</h2>
        <p>Elke fiets krijgt eerst een grote beurt bij ons in de werkplaats. Rij gerust een blokje om voordat je beslist.</p>
      </div>
      <ul class="trap">
        <li v-for="f in fietsen" :key="f.naam" :style="{ '--hoog': f.trede }">
          <svg :viewBox="f.vb" aria-hidden="true" v-html="f.svg"></svg>
          <div class="trede">
            <h3>{{ f.naam }}</h3>
            <strong>€ {{ f.prijs }}</strong>
            <p>{{ f.info }}</p>
          </div>
        </li>
      </ul>
    </section>

    <section class="brengen" data-s="brengen">
      <div>
        <h2>Zo breng je je fiets</h2>
        <ol>
          <li v-for="s in stappen" :key="s[0]"><h3>{{ s[0] }}</h3><p>{{ s[1] }}</p></li>
        </ol>
      </div>
      <div class="deur" data-s="tijden">
        <div class="raam">
          <svg viewBox="0 0 400 74" aria-hidden="true"><path d="M200 8L70 74M200 8L330 74" stroke="#FFF6F7" stroke-width="3" /><circle cx="200" cy="9" r="7" fill="#FFC421" /></svg>
          <div class="bord">
            <h3>Openingstijden</h3>
            <p class="nu">{{ nu }}</p>
            <dl>
              <div v-for="(t, i) in tijden" :key="t[0]" :class="{ vandaag: i === dag }"><dt>{{ t[0] }}</dt><dd>{{ t[1] ? t[1] + ' tot ' + t[2] : 'gesloten' }}</dd></div>
            </dl>
          </div>
          <p class="klink">Wachten kan tot een uur voor sluitingstijd. De koffie staat aan.</p>
        </div>
      </div>
    </section>

    <footer>
      <svg class="skyline" viewBox="0 0 1440 120" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path :d="daken" fill="#082F29" /></svg>
      <div class="voet">
        <div class="merk">
          <svg viewBox="0 0 72 72" aria-hidden="true"><path fill-rule="evenodd" d="M28 3h16v9h8v9h8v9h8v39H4V30h8v-9h8v-9h8ZM36 24.5a18.5 18.5 0 1 0 0 37a18.5 18.5 0 1 0 0-37Z"/><path fill-rule="evenodd" d="M34.1 32.0L34.6 28.9L37.4 28.9L37.9 32.0L40.4 32.7L42.4 30.3L44.8 31.9L43.6 34.7L45.3 36.7L48.3 35.8L49.4 38.4L46.8 40.1L47.2 42.7L50.2 43.6L49.8 46.4L46.7 46.4L45.6 48.8L47.6 51.2L45.7 53.3L43.1 51.7L40.9 53.1L41.3 56.2L38.6 57.0L37.3 54.1L34.7 54.1L33.4 57.0L30.7 56.2L31.1 53.1L28.9 51.7L26.3 53.3L24.4 51.2L26.4 48.8L25.3 46.4L22.2 46.4L21.8 43.6L24.8 42.7L25.2 40.1L22.6 38.4L23.7 35.8L26.7 36.7L28.4 34.7L27.2 31.9L29.6 30.3L31.6 32.7ZM36 35.5a7.5 7.5 0 1 0 0 15a7.5 7.5 0 1 0 0-15Z"/><circle cx="36" cy="43" r="3.6"/><path d="M36 43 18.5 60.5" stroke="#FFC421" stroke-width="5.5" stroke-linecap="round"/><path d="M10 60.5h17" stroke="#FFC421" stroke-width="6.5" stroke-linecap="round"/></svg>
          <span>Trapgevel</span>
        </div>
        <p>Fietsenmaker in Haarlem. Reparatie, onderhoud en tweedehands fietsen.</p>
        <nav aria-label="Voetmenu Trapgevel">
          <button v-for="n in nav" :key="n[0]" type="button" @click="naar(n[0])">{{ n[1] }}</button>
        </nav>
      </div>
    </footer>
  </div>
</template>

<script>
/* Fietstekening op ware maat: 1 eenheid = 1 mm, achteras op 0,0. */
const rad = (g) => (g * Math.PI) / 180
const f1 = (n) => Math.round(n * 10) / 10
const op = (x, y, r, g) => [f1(x + r * Math.cos(rad(g))), f1(y + r * Math.sin(rad(g)))]
const boog = (x, y, r, a, b) => {
  const [p, q] = [op(x, y, r, a), op(x, y, r, b)]
  return `M${p}A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 1 ${q}`
}
const lijn = (d, w, k, extra = '') => `<path d="${d}" fill="none" stroke="${k}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`
const deel = (naam, s) => `<g data-p="${naam}">${s}</g>`
const LAK = { inkt: '#082F29', frame: '#FFC421', glans: '#FFE59A', band: '#FFF6F7', velg: '#C9D6D2', spaak: '#D5E3DF', metaal: '#E6EEEB', leer: '#A8482B', scherm: '#FFC421', licht: '#FFF3C4', rood: '#E03A24', vlak: 'transparent', ol: 9 }
const LIJN = { inkt: '#0D4A40', frame: 'var(--f)', glans: 'none', band: 'var(--f)', velg: 'var(--f)', spaak: '#0D4A40', metaal: 'var(--f)', leer: 'var(--f)', scherm: 'var(--f)', licht: 'var(--f)', rood: 'var(--f)', vlak: 'var(--v)', ol: 10 }

/* buizen: eerst alle contouren, dan de lak, zodat verbindingen in elkaar lopen */
const buizen = (c, lijst, kleur) =>
  lijst.map(([d, w]) => lijn(d, w + c.ol, c.inkt)).join('') +
  lijst.map(([d, w]) => lijn(d, w - c.ol / 2, kleur || c.frame)).join('') +
  (kleur || c.glans === 'none' ? '' : lijst.map(([d, w]) => (w > 24 ? lijn(d, w * 0.16, c.glans, `transform="translate(${-w * 0.14} ${-w * 0.16})"`) : '')).join(''))

function wiel(c, x, y, r, n = 36) {
  let sp = ''
  for (let i = 0; i < n; i++) {
    const a = (360 / n) * i
    const kruis = i % 2 ? 62 : -62
    sp += `M${op(x, y, 25, a)}L${op(x, y, r - 52, a + kruis)}`
  }
  const w = `<circle cx="${x}" cy="${y}" r="${r - 50}" fill="${c.vlak}"/>` +
    `<path class="sp" d="${sp}" stroke="${c.spaak}" stroke-width="3.2" fill="none"/>` +
    `<circle cx="${x}" cy="${y}" r="${r - 48}" fill="none" stroke="${c.inkt}" stroke-width="${16 + c.ol}"/><circle cx="${x}" cy="${y}" r="${r - 48}" fill="none" stroke="${c.velg}" stroke-width="${16 - c.ol / 3}"/>` +
    `<circle cx="${x}" cy="${y}" r="27" fill="${c.metaal}" stroke="${c.inkt}" stroke-width="${c.ol * 0.8}"/>`
  const b = `<circle cx="${x}" cy="${y}" r="${r - 20}" fill="none" stroke="${c.inkt}" stroke-width="40"/><circle cx="${x}" cy="${y}" r="${r - 20}" fill="none" stroke="${c.band}" stroke-width="${40 - c.ol * 1.7}"/>` +
    `<circle cx="${x}" cy="${y}" r="${r - 31}" fill="none" stroke="${c.inkt}" stroke-width="2.5" opacity=".55"/>`
  return deel('wiel', w) + deel('band', b)
}

function aandrijving(c, bb, tandwiel, kast) {
  const [bx, by] = bb
  const R = 77, r = tandwiel
  const L = Math.hypot(bx, by), th = (Math.atan2(by, bx) * 180) / Math.PI
  const s = (Math.asin((R - r) / L) * 180) / Math.PI
  const raak = (A, B) => {
    const b1 = op(0, 0, A, th - 90 - s), b2 = op(bx, by, B, th - 90 - s), o1 = op(bx, by, B, th + 90 + s), o2 = op(0, 0, A, th + 90 + s)
    return `M${b1}L${b2}A${B} ${B} 0 1 1 ${o1}L${o2}A${A} ${A} 0 0 1 ${b1}Z`
  }
  if (kast) return `<path d="${raak(56, 100)}" fill="${c.kast || c.inkt}" stroke="${c.inkt}" stroke-width="${c.ol}"/><path d="${raak(40, 82)}" fill="none" stroke="${c.glansKast || c.metaal}" stroke-width="4" opacity=".5"/>`
  let tand = ''
  for (let i = 0; i < 38; i++) tand += `M${op(bx, by, R - 8, (i * 360) / 38)}L${op(bx, by, R + 5, (i * 360) / 38)}`
  let ster = ''
  for (let i = 0; i < 5; i++) ster += `M${bx} ${by}L${op(bx, by, R - 14, i * 72 + 20)}`
  return `<circle cx="0" cy="0" r="${r - 3}" fill="${c.metaal}" stroke="${c.inkt}" stroke-width="${c.ol * 0.8}"/>` +
    lijn(tand, 5, c.inkt) + `<circle cx="${bx}" cy="${by}" r="${R - 13}" fill="none" stroke="${c.inkt}" stroke-width="22"/><circle cx="${bx}" cy="${by}" r="${R - 13}" fill="none" stroke="${c.metaal}" stroke-width="${22 - c.ol}"/>` +
    lijn(ster, 17, c.inkt) + lijn(ster, 17 - c.ol, c.metaal) +
    `<path d="${raak(r, R)}" fill="none" stroke="${c.inkt}" stroke-width="15"/><path d="${raak(r, R)}" fill="none" stroke="${c.metaal}" stroke-width="7" stroke-dasharray="7.5 5.2"/>`
}

function crank(c, bb, g, voor) {
  const [px, py] = op(bb[0], bb[1], 170, g)
  return lijn(`M${bb}L${px} ${py}`, 25, c.inkt) + lijn(`M${bb}L${px} ${py}`, 25 - c.ol, c.metaal) +
    `<rect x="${px - 50}" y="${py - 14}" width="100" height="28" rx="6" fill="${voor ? c.rood : c.metaal}" stroke="${c.inkt}" stroke-width="${c.ol * 0.8}"/>` +
    `<path d="M${px - 26} ${py - 14}v28M${px + 26} ${py - 14}v28" stroke="${c.inkt}" stroke-width="5"/>` +
    (voor ? `<circle cx="${bb[0]}" cy="${bb[1]}" r="19" fill="${c.metaal}" stroke="${c.inkt}" stroke-width="${c.ol * 0.8}"/>` : '')
}

const zadel = (c, x, y) => {
  let veer = `M${x - 78} ${y - 32}`
  for (let i = 0; i < 4; i++) veer += `l${i % 2 ? -34 : 34} 11`
  return lijn(`M${x} ${y + 95}V${y + 20}`, 1, 'none') +
    lijn(`M${x - 78} ${y + 12}L${x + 8} ${y + 4}L${x + 105} ${y - 44}`, 9, c.inkt) + lijn(veer, 9, c.inkt) +
    `<path transform="translate(${x} ${y})" d="M-138 -58C-150 -98 -104 -108 -46 -92C10 -78 78 -84 138 -76C156 -72 152 -54 132 -51C78 -46 34 -36 -8 -24C-50 -14 -130 -20 -138 -58Z" fill="${c.leer}" stroke="${c.inkt}" stroke-width="${c.ol}" stroke-linejoin="round"/>` +
    (c.glans === 'none' ? '' : `<path transform="translate(${x} ${y})" d="M-112 -78C-70 -90 -10 -62 96 -68" fill="none" stroke="#fff" opacity=".35" stroke-width="7" stroke-linecap="round"/>`)
}

const stuur = (c, x, y) => {
  const bar = `M${x + 40} ${y - 22}C${x + 78} ${y - 62} ${x + 30} ${y - 92} ${x - 34} ${y - 80}L${x - 178} ${y - 46}`
  const greep = `M${x - 78} ${y - 70}L${x - 186} ${y - 44}`
  return buizen(c, [[`M${x + 8} ${y + 30}L${x - 4} ${y - 6}L${x + 40} ${y - 22}`, 24], [bar, 22]], c.metaal) +
    lijn(greep, 38, c.inkt) + lijn(greep, 38 - c.ol * 1.3, c.leer) +
    `<path d="M${x - 40} ${y - 92}a21 21 0 0 1 41 -9Z" fill="${c.metaal}" stroke="${c.inkt}" stroke-width="${c.ol * 0.7}"/>`
}

const HOEK = 68
const as = (vx, vy, t, naloop = 65) => {
  const px = vx - naloop * Math.sin(rad(HOEK)), py = vy + naloop * Math.cos(rad(HOEK))
  return [f1(px - t * Math.cos(rad(HOEK))), f1(py - t * Math.sin(rad(HOEK)))]
}
const zit = (bb, t) => [f1(bb[0] - t * Math.cos(rad(70))), f1(bb[1] - t * Math.sin(rad(70)))]

function rem(c, x, y, g) {
  return `<g transform="translate(${x} ${y}) rotate(${g})"><path d="M-14 -46C-40 -30 -40 10 -26 40M14 -46C40 -30 40 10 26 40" fill="none" stroke="${c.inkt}" stroke-width="20" stroke-linecap="round"/><path d="M-14 -46C-40 -30 -40 10 -26 40M14 -46C40 -30 40 10 26 40" fill="none" stroke="${c.metaal}" stroke-width="${20 - c.ol}" stroke-linecap="round"/><rect x="-36" y="32" width="72" height="17" rx="4" fill="${c.rood}" stroke="${c.inkt}" stroke-width="6"/></g>`
}

function achterkant(c, bb, o) {
  const s = zit(bb, 500)
  return lijn(boog(0, 0, 374, 164, 338), 20 + c.ol / 2, c.inkt) + lijn(boog(0, 0, 374, 164, 338), 20 - c.ol / 2, c.scherm) +
    lijn(`M0 0L${op(0, 0, 374, 172)}M0 0L${op(0, 0, 374, 205)}`, 6, c.inkt) +
    (o.jas ? `<path d="M0 0L${op(0, 0, 364, 268)}A364 364 0 0 1 ${op(0, 0, 364, 332)}Z" fill="${c.inkt}" opacity=".92"/><path d="M20 -60L${op(0, 0, 340, 284)}M30 -48L${op(0, 0, 340, 304)}M42 -36L${op(0, 0, 340, 322)}" stroke="${c.frame}" stroke-width="5" opacity=".7"/>` : '') +
    buizen(c, [[`M0 0L-150 -424`, 13], [`M0 0L40 -424`, 13], [`M-272 -424H${s[0] + 26}`, 18]], c.metaal)
}
const achterlicht = (c) => deel('licht', `<path d="M-280 -412h-20a10 10 0 0 0 -10 10v38a10 10 0 0 0 10 10h20Z" fill="${c.rood}" stroke="${c.inkt}" stroke-width="${c.ol * 0.8}"/>`)

function stadsfiets(c, o = {}) {
  const bb = [465, 55], wb = 1120
  const kop = as(wb, 0, 425), kopTop = as(wb, 0, 600), kroon = as(wb, 0, 402), st = as(wb, 0, 762)
  const zt = zit(bb, 545), zp = zit(bb, 690)
  const frame = [[`M0 0L${bb}`, 21], [`M0 0L${zit(bb, 505)}`, 19]]
  if (o.laag) {
    frame.push([`M${as(wb, 0, 452)}C${kop[0] - 90} ${kop[1] + 230} ${bb[0] + 190} ${bb[1] + 10} ${bb}`, 33])
    frame.push([`M${as(wb, 0, 560)}C${kop[0] - 120} ${kop[1] + 150} ${bb[0] + 130} ${bb[1] - 120} ${zit(bb, 200)}`, 28])
  } else if (o.mix) {
    frame.push([`M${as(wb, 0, 455)}L${bb}`, o.accu ? 58 : 34])
    frame.push([`M${as(wb, 0, 565)}L${zit(bb, 250)}`, 29])
  } else {
    frame.push([`M${as(wb, 0, 455)}L${bb}`, 34])
    frame.push([`M${as(wb, 0, 560)}L${zit(bb, 505)}`, 30])
  }
  frame.push([`M${bb}L${zt}`, 32], [`M${kop}L${kopTop}`, 40])
  const hendel = `M${st[0] - 58} ${st[1] - 66}l-22 30l-88 34`
  const vork = `M${kroon}L${as(wb, 0, 165)}Q${wb - 62} 6 ${wb} 0`
  const kabel = `M${st[0] - 62} ${st[1] - 56}C${st[0] + 150} ${st[1] - 60} ${kroon[0] + 90} ${kroon[1] - 150} ${kroon[0] + 12} ${kroon[1] - 6}`
  const lx = as(wb, 0, 520)
  return deel('trap', crank(c, bb, 205, false)) +
    wiel(c, 0, 0, 350) + achterkant(c, bb, o) + achterlicht(c) +
    wiel(c, wb, 0, 350) +
    lijn(boog(wb, 0, 374, 158, 312), 20 + c.ol / 2, c.inkt) + lijn(boog(wb, 0, 374, 158, 312), 20 - c.ol / 2, c.scherm) + lijn(`M${wb} 0L${op(wb, 0, 374, 168)}M${wb} 0L${op(wb, 0, 374, 200)}`, 6, c.inkt) +
    lijn(`M${bb[0] - 150} 60L${bb[0] - 215} 300h-48`, 17, c.inkt) +
    buizen(c, [[`M${zit(bb, 500)}L${zp}`, 25]], c.metaal) +
    deel('zadel', zadel(c, zp[0], zp[1])) +
    deel('rem', lijn(kabel, 7, c.inkt) + rem(c, 214, -307, 35)) +
    deel('stuur', buizen(c, [[`M${kopTop}L${st}`, 27]], c.metaal)) +
    buizen(c, [[vork, 24]]) + deel('rem', rem(c, kroon[0] + 12, kroon[1] + 6, -30)) +
    buizen(c, frame) +
    deel('stuur', lijn(`M${op(kopTop[0], kopTop[1], 25, 158)}L${op(kopTop[0], kopTop[1], 25, -22)}M${op(kop[0], kop[1], 25, 158)}L${op(kop[0], kop[1], 25, -22)}`, 17, c.inkt) + lijn(`M${op(kopTop[0], kopTop[1], 24, 158)}L${op(kopTop[0], kopTop[1], 24, -22)}M${op(kop[0], kop[1], 24, 158)}L${op(kop[0], kop[1], 24, -22)}`, 8, c.metaal)) +
    (o.accu ? `<path d="M${bb[0] + 88} ${bb[1] - 112}L${kop[0] - 84} ${kop[1] + 62}" stroke="${c.inkt}" stroke-width="66" stroke-linecap="round"/><path d="M${bb[0] + 110} ${bb[1] - 128}L${kop[0] - 100} ${kop[1] + 70}" stroke="${c.metaal}" stroke-width="5" stroke-linecap="round"/><path d="M${bb[0] - 62} ${bb[1] - 70}h110l44 56l-26 78h-110l-52 -54Z" fill="${c.inkt}" stroke="${c.inkt}" stroke-width="24" stroke-linejoin="round"/>` : '') +
    deel('ketting', aandrijving(c, bb, 36, o.kast)) + deel('trap', crank(c, bb, 25, true)) +
    deel('licht', lijn(`M${lx}l72 -4`, 12, c.inkt) + `<path d="M${lx[0] + 56} ${lx[1] - 34}q-26 30 0 62l54 10v-82Z" fill="${c.metaal}" stroke="${c.inkt}" stroke-width="${c.ol}" stroke-linejoin="round"/><path d="M${lx[0] + 110} ${lx[1] - 44}q30 41 0 82Z" fill="${c.licht}" stroke="${c.inkt}" stroke-width="${c.ol}" stroke-linejoin="round"/>`) +
    deel('stuur', stuur(c, st[0], st[1])) +
    deel('rem', lijn(hendel, 19, c.inkt) + lijn(hendel, 19 - c.ol, c.metaal))
}

function bakfiets(c) {
  const bb = [465, 55], vx = 1850, vy = 100, r = 250
  const zp = zit(bb, 690), st = [800, -690]
  const kroon = [1722, -178]
  const planken = [0.25, 0.5, 0.75].map((k) => `M${880 + 76 * k} ${-330 + 450 * k}L${1610 - 150 * k} ${-290 + 410 * k}`).join('')
  return crank(c, bb, 205, false) + wiel(c, 0, 0, 350) + achterkant(c, bb, {}) + achterlicht(c) + wiel(c, vx, vy, r, 28) +
    lijn(boog(vx, vy, 274, 195, 312), 25, c.inkt) + lijn(boog(vx, vy, 274, 195, 312), 15, c.scherm) +
    buizen(c, [[`M${zit(bb, 500)}L${zp}`, 25]], c.metaal) + zadel(c, zp[0], zp[1]) +
    lijn(`M880 236L1690 236L${vx - 14} ${vy + 8}`, 15, c.inkt) +
    buizen(c, [[`M${kroon}L${vx - 50} ${vy - 14}Q${vx - 32} ${vy} ${vx} ${vy}`, 24], [`M0 0L${bb}`, 21], [`M0 0L${zit(bb, 505)}`, 19], [`M${bb}L${zit(bb, 545)}`, 32], [`M${zit(bb, 330)}L852 -360`, 28], [`M${bb}Q560 180 720 180L1440 180Q1510 180 1536 126L1700 -240`, 42], [`M840 -400L905 180`, 38], [`M1714 -200L1688 -262`, 44]]) +
    buizen(c, [[`M838 -420L${st}`, 26]], c.metaal) +
    `<path d="M880 -330L1610 -290L1452 134H958Z" fill="${c.hout}" stroke="${c.inkt}" stroke-width="${c.ol + 2}" stroke-linejoin="round"/><path d="M1420 -300L1610 -290L1452 134H1330Z" fill="${c.inkt}" opacity=".14"/><path d="${planken}" stroke="${c.inkt}" stroke-width="5" opacity=".7"/><path d="M866 -336L1624 -294" stroke="${c.inkt}" stroke-width="30" stroke-linecap="round"/><path d="M866 -336L1624 -294" stroke="${c.frame}" stroke-width="18" stroke-linecap="round"/>` +
    aandrijving(c, bb, 36, true) + crank(c, bb, 25, true) + stuur(c, st[0], st[1]) +
    lijn('M1688 -268L1700 -330', 13, c.inkt) + `<path d="M1684 -362q-24 28 0 56l40 8v-72Z" fill="${c.metaal}" stroke="${c.inkt}" stroke-width="9"/><path d="M1724 -370q26 36 0 72Z" fill="${c.licht}" stroke="${c.inkt}" stroke-width="9"/>`
}

const kleur = (o) => ({ ...LAK, ol: 11, spaak: '#5E7D76', band: '#24433D', ...o })

export default {
  name: 'TrapgevelSite',
  data() {
    const dek = []
    for (let i = 0; i < 6; i++) {
      const y = 20 + i * 54
      if (!i) dek.push([964, y, 132])
      else dek.push([970 - i * 46 - 6, y, 52], [1090 + (i - 1) * 46, y, 52])
    }
    let g = 'M970 20H1090'
    for (let i = 1; i < 6; i++) g += `V${20 + i * 54}H${1090 + i * 46}`
    g += 'V816H740'
    for (let i = 5; i > 0; i--) g += `V${20 + i * 54}H${970 - (i - 1) * 46}`
    let daken = 'M0 120V96'
    ;[0, 1, 2, 3, 4, 5].forEach((n) => {
      const x = n * 240
      daken += n % 2
        ? `H${x + 14}V84H${x + 60}L${x + 120} 30L${x + 180} 84H${x + 226}V96`
        : `H${x + 14}V78H${x + 40}V60H${x + 66}V42H${x + 92}V24H${x + 148}V42H${x + 174}V60H${x + 200}V78H${x + 226}V96`
    })
    return {
      nav: [['stuk', 'Wat is er stuk?'], ['prijzen', 'Prijzen'], ['tweedehands', 'Tweedehands'], ['tijden', 'Openingstijden']],
      gevel: g + 'Z', dek, daken: daken + 'H1440V120Z',
      held: stadsfiets(LAK),
      tekening: stadsfiets(LIJN),
      tandwiel: aandrijving({ ...LAK, metaal: '#F4BEC8', ol: 5 }, [465, 55], 36) + crank({ ...LAK, metaal: '#FFC421', ol: 5 }, [465, 55], 125, true),
      deel: 'band',
      delen: {
        band: { naam: 'Banden', klacht: 'Je band is na een nacht weer plat', werk: 'We zoeken eerst de oorzaak: vaak zit er nog glas in de buitenband. Daarna gaat er een nieuwe binnenband in.', prijs: ['22,50', '27,50', '32,50'], duur: 'Klaar in 20 minuten, je kunt erop wachten.', punt: [1450, 0], lijn: 'M1450 0H1595' },
        wiel: { naam: 'Spaken en velg', klacht: 'Je wiel slingert of er tikt iets', werk: 'We vervangen de gebroken spaak en spannen het wiel tot het weer recht loopt.', prijs: ['29,50', '34,50', '39,50'], duur: 'Klaar in 40 minuten, je kunt erop wachten.', punt: [1120, 190], lijn: 'M1120 190V310H1595' },
        ketting: { naam: 'Ketting', klacht: 'De ketting slaat door als je aanzet', werk: 'De ketting is dan uitgerekt en heeft de tandwielen meegenomen. We vervangen ketting, voorblad en achtertandwiel samen.', prijs: ['64,50', '84,50', '94,50'], duur: 'Voor 11.00 gebracht, dezelfde dag klaar.', punt: [220, 66], lijn: 'M220 66V290H700V310H1595' },
        trap: { naam: 'Trappers', klacht: 'Het kraakt bij elke omwenteling', werk: 'Meestal zijn de lagers van de trapas op. We zetten er een nieuwe trapas in en draaien de cranks vast.', prijs: ['54,50', '69,50', '69,50'], duur: 'Voor 11.00 gebracht, dezelfde dag klaar.', punt: [619, 127], lijn: 'M619 127V310H1595' },
        rem: { naam: 'Remmen', klacht: 'Je remt laat of het piept', werk: 'We stellen de remmen af en vervangen de kabel en de blokjes als die versleten zijn.', prijs: ['19,50', '24,50', '29,50'], duur: 'Klaar in 20 minuten, je kunt erop wachten.', punt: [921, -340], lijn: 'M921 -340V-590H1595' },
        licht: { naam: 'Verlichting', klacht: 'Je lamp doet het soms wel, soms niet', werk: 'Vaak is het een los draadje. Is de lamp op, dan zetten we er een ledlamp voor in de plaats.', prijs: ['24,50', '29,50', '29,50'], duur: 'Klaar in 15 minuten, je kunt erop wachten.', punt: [960, -462], lijn: 'M960 -462V-590H1595' },
        zadel: { naam: 'Zadel', klacht: 'Je zadel zakt onder het fietsen', werk: 'We maken de zadelpen schoon, zetten er een nieuwe klem op en stellen de hoogte op je beenlengte af.', prijs: ['14,50', '14,50', '14,50'], duur: 'Klaar in 10 minuten, je kunt erop wachten.', punt: [229, -670], lijn: 'M229 -670V-800H1180V-590H1595' },
        stuur: { naam: 'Stuur', klacht: 'Je stuur rammelt of draait zwaar', werk: 'Het balhoofd heeft speling of loopt droog. We vetten de lagers in en stellen ze opnieuw af.', prijs: ['17,50', '22,50', '27,50'], duur: 'Klaar in 25 minuten, je kunt erop wachten.', punt: [815, -712], lijn: 'M815 -712H1180V-590H1595' }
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
      fietsen: [
        { naam: 'Omafiets', prijs: '165', trede: 0, info: 'Framemaat 53, 3 versnellingen, handremmen. Nieuwe banden.', vb: '-390 -830 1900 1190', svg: stadsfiets(kleur({ frame: '#D93A25', glans: '#F58A78', scherm: '#D93A25', kast: '#24433D' }), { laag: true, kast: true, jas: true }) },
        { naam: 'Herenfiets', prijs: '240', trede: 1, info: 'Framemaat 59, 7 versnellingen, handremmen. Nieuwe ketting.', vb: '-390 -830 1900 1190', svg: stadsfiets(kleur({ frame: '#2F6FB5', glans: '#93BDE8', scherm: '#24433D' })) },
        { naam: 'E-bike', prijs: '1.150', trede: 2, info: 'Framemaat 55, middenmotor, 8 versnellingen. Accu getest.', vb: '-390 -830 1900 1190', svg: stadsfiets(kleur({ frame: '#FFF6F7', glans: '#fff', scherm: '#24433D', leer: '#24433D' }), { mix: true, accu: true, kast: true }) },
        { naam: 'Bakfiets', prijs: '1.695', trede: 3, info: 'Twee wielen, bak met bankje en gordels, 7 versnellingen.', vb: '-390 -830 2520 1190', svg: bakfiets(kleur({ frame: '#FFC421', scherm: '#24433D', hout: '#D99A5B' })) }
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
    },
    klik(e) {
      const g = e.target.closest('[data-p]')
      if (g) this.deel = g.dataset.p
    }
  }
}
</script>

<style scoped>
@font-face { font-family: 'Trapgevel Anybody'; src: url('./fonts/trapgevel-anybody.woff2') format('woff2'); font-weight: 100 900; font-stretch: 50% 150%; font-display: swap; }
@font-face { font-family: 'Trapgevel Familjen'; src: url('./fonts/familjen-grotesk-latin-wght-normal.woff2') format('woff2'); font-weight: 400 700; font-display: swap; }

.site { --groen: #0D4A40; --diep: #082F29; --roze: #F4BEC8; --geel: #FFC421; --wit: #FFF6F7; --rood: #D2321D; --zij: 72px;
  container-type: inline-size; background: #fff; color: var(--groen); font: 400 18px/1.5 'Trapgevel Familjen', sans-serif; text-align: left; overflow: hidden; }
.site *, .site *::before { box-sizing: border-box; }
.site :is(h2, h3, p, ul, ol, dl, dd, dt, fieldset, legend) { margin: 0; padding: 0; border: 0; letter-spacing: normal; }
.site :is(ul, ol) { list-style: none; }
.site button { font: inherit; color: inherit; background: none; border: 0; padding: 0; margin: 0; cursor: pointer; border-radius: 0; }
.site :is(button, label):focus-visible, .delen label:focus-within:has(:focus-visible) { outline: 3px solid var(--rood); outline-offset: 3px; }
.site h2 { font: 800 60px/1 'Trapgevel Anybody', sans-serif; font-stretch: 88%; letter-spacing: -.02em; color: inherit; text-wrap: balance; text-transform: none; }
.site h3 { font: 700 24px/1.15 'Trapgevel Anybody', sans-serif; font-stretch: 95%; color: inherit; text-transform: none; }

.kop { position: relative; z-index: 2; display: flex; align-items: center; gap: 36px; height: 84px; padding: 0 var(--zij); background: var(--roze); }
.merk { display: flex; align-items: center; gap: 12px; }
.merk svg { width: 50px; height: 50px; fill: var(--groen); }
.merk span { font: 800 27px/1 'Trapgevel Anybody', sans-serif; font-stretch: 105%; letter-spacing: -.02em; }
.kop nav { display: flex; gap: 32px; margin-left: auto; }
.site nav button { padding: 8px 0; font-weight: 500; }
.site nav button:hover, .tekstknop:hover { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 6px; }
.site .knop { background: var(--groen); color: #fff; font-weight: 600; font-size: 19px; padding: 17px 28px; transition: background .15s; }
.site .knop:hover { background: var(--diep); }
.site .knop.klein { font-size: 17px; padding: 11px 20px; }

.hero { position: relative; height: 816px; background: var(--roze); }
.scene { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.hero-tekst { position: relative; z-index: 1; padding: 58px 0 0 var(--zij); width: 660px; }
.hero h2 { font-size: 86px; line-height: 1.08; font-stretch: 82%; font-weight: 850; width: 560px; }
.hero p { margin-top: 24px; font-size: 20px; width: 450px; max-width: 100%; }
.heel { white-space: nowrap; }
.knoppen { display: flex; align-items: center; gap: 28px; margin-top: 30px; }
.site .tekstknop { font-weight: 600; font-size: 19px; padding: 10px 0; text-decoration: underline; text-underline-offset: 6px; }
.zwaai { transform-origin: 1030px 92px; animation: trapgevel-zwaai 1.3s cubic-bezier(.3, 0, .5, 1) both; }
@keyframes trapgevel-zwaai { 0% { transform: rotate(-5deg); } 35% { transform: rotate(3deg); } 65% { transform: rotate(-1.5deg); } 85% { transform: rotate(.6deg); } 100% { transform: rotate(0); } }

.stuk { padding: 104px var(--zij) 88px; }
.stuk-kop { display: grid; grid-template-columns: 1fr 400px; gap: 48px; align-items: end; }
.stuk-werk { display: grid; grid-template-columns: 1fr 400px; margin-top: 28px; }
.tekening { width: 100%; height: auto; display: block; align-self: end; --f: #fff; --v: transparent; }
.tekening :deep([data-p]) { cursor: pointer; }
.tekening :deep([data-p] *) { transition: fill .18s, stroke .18s; }
.tekening :deep([data-p]:hover) { --f: #FBDDE2; --v: #FBDDE2; }
.tekening.aan-band :deep([data-p="band"]),
.tekening.aan-wiel :deep([data-p="wiel"]),
.tekening.aan-ketting :deep([data-p="ketting"]),
.tekening.aan-trap :deep([data-p="trap"]),
.tekening.aan-rem :deep([data-p="rem"]),
.tekening.aan-licht :deep([data-p="licht"]),
.tekening.aan-zadel :deep([data-p="zadel"]),
.tekening.aan-stuur :deep([data-p="stuur"]) { --f: #FFC421; --v: #FFC421; }
.paneel { background: var(--geel); color: var(--diep); padding: 100px 32px 32px; min-height: 520px; display: flex; flex-direction: column;
  clip-path: polygon(0 66px, 25% 66px, 25% 33px, 50% 33px, 50% 0, 100% 0, 100% 100%, 0 100%); }
.site .paneel h3 { font-size: 36px; }
.site .paneel p { margin-top: 12px; }
.site .paneel .klacht { font-weight: 700; font-size: 20px; line-height: 1.3; }
.prijs { margin-top: auto; padding-top: 20px; display: flex; align-items: flex-end; gap: 14px; }
.prijs strong { font: 800 52px/.9 'Trapgevel Anybody', sans-serif; font-stretch: 80%; white-space: nowrap; }
.prijs span { font-size: 16px; line-height: 1.2; }
.site .paneel .duur { font-weight: 600; border-top: 2px solid var(--diep); padding-top: 12px; }
.delen { display: flex; margin-top: 0; border-top: 0; min-width: 0; }
.delen legend { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
.delen label { position: relative; flex: 1 1 auto; text-align: center; padding: 15px 10px; font-weight: 600; cursor: pointer; background: #E4EEEB; border-right: 2px solid #fff; }
.delen label:last-child { border-right: 0; }
.delen label:hover { background: #CFE0DB; }
.delen label.gekozen { background: var(--groen); color: #fff; }
.delen label:focus-within { z-index: 1; }
.delen input { position: absolute; opacity: 0; width: 1px; height: 1px; }

.prijzen { position: relative; background: var(--groen); color: #fff; padding: 150px var(--zij) 110px;
  clip-path: polygon(0 0, 34% 0, 34% 28px, 42% 28px, 42% 56px, 50% 56px, 50% 84px, 100% 84px, 100% 100%, 0 100%); margin-top: 0; }
.stuk + .prijzen { padding-top: 96px; }
.prijzen-in { position: relative; display: grid; grid-template-columns: 1fr 820px; gap: 56px; }
.tandwiel { position: absolute; left: -60px; bottom: 34px; width: 470px; height: 470px; }
.prijzen-kop p { margin-top: 22px; max-width: 330px; }
.site .prijzen h2 { font-size: 72px; }
.prijzen table { width: 100%; border-collapse: collapse; margin-top: 52px; }
.prijzen :is(th, td) { text-align: right; padding: 13px 0; border-bottom: 1px solid #3B7469; font-weight: 400; vertical-align: baseline; }
.prijzen th:first-child { text-align: left; }
.prijzen thead th { font-weight: 600; color: var(--roze); border-bottom: 3px solid var(--roze); }
.prijzen tbody th { font-size: 21px; font-weight: 600; }
.prijzen tbody th span { font-weight: 400; font-size: 17px; margin-left: 12px; color: #C4DAD4; }
.prijzen td { font: 600 21px/1.4 'Trapgevel Anybody', sans-serif; font-stretch: 85%; font-variant-numeric: tabular-nums; width: 130px; }

.tweedehands { background: var(--roze); padding: 104px 0 0; }
.th-kop { padding: 0 var(--zij); width: 760px; max-width: 100%; }
.th-kop p { margin-top: 20px; max-width: 520px; font-size: 19px; }
.trap { display: grid; grid-template-columns: 1.22fr 1fr 1fr 1.35fr; align-items: end; margin-top: -90px; }
.trap li { display: flex; flex-direction: column; }
.trap svg { width: 94%; margin: 0 auto -3px; display: block; }
.trap li:first-child svg { width: calc(100% - 82px); margin-left: 66px; }
.trede { background: var(--wit); padding: 24px 24px 40px; height: calc(236px + var(--hoog) * 62px); border-top: 12px solid var(--groen); position: relative; }
.trap li + li .trede::before { content: ''; position: absolute; left: 0; top: -12px; width: 12px; height: 74px; background: var(--groen); }
.trap li:first-child .trede { padding-left: var(--zij); }
.trede strong { display: block; font: 800 40px/1 'Trapgevel Anybody', sans-serif; font-stretch: 82%; margin: 8px 0 12px; }
.trede p { font-size: 17px; line-height: 1.4; max-width: 280px; }

.brengen { background: var(--geel); color: var(--diep); display: grid; grid-template-columns: 1fr 500px; gap: 90px; padding: 104px var(--zij) 0; }
.brengen ol { counter-reset: s; margin: 44px 0 80px; }
.brengen li { counter-increment: s; display: grid; grid-template-columns: 96px 1fr; padding: 24px 0; }
.brengen li:nth-child(2) { margin-left: 56px; } .brengen li:nth-child(3) { margin-left: 112px; }
.brengen li::before { content: counter(s); grid-row: 1 / 3; font: 850 84px/.8 'Trapgevel Anybody', sans-serif; font-stretch: 75%; }
.brengen li p { margin-top: 8px; max-width: 440px; }
.deur { background: var(--groen); padding: 26px 26px 0; align-self: end; box-shadow: -14px 0 0 var(--wit), 14px 0 0 var(--wit), 0 -14px 0 var(--wit), -14px -14px 0 var(--wit), 14px -14px 0 var(--wit); position: relative; }
.raam { background: var(--diep); padding: 20px 34px 44px; }
.raam svg { display: block; width: 100%; }
.bord { background: var(--wit); color: var(--diep); padding: 26px 28px 20px; border-top: 10px solid var(--rood); }
.site .bord h3 { font-size: 30px; }
.nu { font-weight: 600; margin-top: 6px !important; color: #B32714; }
.bord dl { margin-top: 14px; }
.bord dl div { display: flex; justify-content: space-between; padding: 5px 10px; margin: 0 -10px; font-variant-numeric: tabular-nums; }
.bord .vandaag { background: var(--geel); font-weight: 700; }
.site .klink { color: #fff; margin-top: 24px; font-size: 17px; }

footer { background: var(--geel); color: #fff; }
.skyline { display: block; width: 100%; height: 120px; margin-bottom: -1px; background: var(--groen); }
.voet { background: var(--diep); padding: 32px var(--zij) 52px; display: flex; align-items: center; gap: 48px; }
.voet .merk svg { fill: var(--roze); }
.voet p { max-width: 330px; font-size: 17px; }
.voet nav { display: flex; gap: 28px; margin-left: auto; }

@container (max-width: 1240px) {
  .kop nav { gap: 20px; }
  .hero h2 { font-size: 68px; width: 380px; } .hero p { width: 330px; } .hero-tekst { width: 412px; padding-right: 0; }
  .scene { top: auto; bottom: 0; height: 588px; }
  .knoppen { flex-direction: column; align-items: flex-start; gap: 10px; }
  .prijzen-in { grid-template-columns: 1fr; gap: 0; } .tandwiel { display: none; }
  .stuk-kop, .stuk-werk { grid-template-columns: 1fr 340px; }
  .brengen { grid-template-columns: 1fr 420px; gap: 50px; }
  .brengen li:nth-child(n) { margin-left: 0; }
  .delen { flex-wrap: wrap; }
  .trap { margin-top: 0; }
  .prijzen tbody th span { display: block; margin: 0; }
}
@container (max-width: 1000px) {
  .site h2 { font-size: 40px; }
  .kop { padding: 0 20px; height: 68px; } .kop nav { display: none; } .kop .knop { margin-left: auto; }
  .merk svg { width: 42px; height: 42px; } .merk span { font-size: 22px; } .merk { gap: 9px; }
  .site .knop.klein { padding: 10px 14px; font-size: 16px; }
  .hero { height: auto; }
  .hero-tekst { width: auto; padding: 28px 20px 0; }
  .site .hero h2 { font-size: 55px; width: auto; max-width: 340px; } .hero p { font-size: 18px; margin-top: 18px; width: auto; }
  .knoppen { margin-top: 20px; gap: 6px; }
  .scene { position: static; height: auto; aspect-ratio: 860 / 816; margin-top: 4px; }
  .stuk { padding: 64px 20px 56px; }
  .stuk-kop { grid-template-columns: 1fr; gap: 14px; }
  .stuk-werk { display: contents; }
  .stuk { display: flex; flex-direction: column; }
  .tekening { margin: 24px 0 0; order: 1; } .wijzer { display: none; }
  .delen { order: 2; display: grid; grid-template-columns: 1fr 1fr; gap: 2px; margin-top: 14px; }
  .delen label { border: 0; padding: 12px 6px; }
  .paneel { order: 3; min-height: 470px; padding: 90px 22px 24px; margin-top: 18px; }
  .stuk + .prijzen { padding: 64px 20px; clip-path: polygon(0 0, 40% 0, 40% 14px, 58% 14px, 58% 28px, 76% 28px, 76% 42px, 100% 42px, 100% 100%, 0 100%); }
  .site .prijzen h2 { font-size: 46px; }
  .prijzen table { margin-top: 32px; }
  .prijzen tbody th { font-size: 17px; line-height: 1.25; padding-right: 6px; } .prijzen tbody th span { font-size: 15px; }
  .prijzen td { font-size: 16px; width: 66px; } .prijzen thead th { font-size: 14px; }
  .tweedehands { padding-top: 64px; } .th-kop { padding: 0 20px; }
  .trap { grid-template-columns: 1fr; margin-top: 20px; }
  .trap li svg:nth-child(n) { width: calc(62% + var(--hoog) * 7%); margin-left: 20px; margin-right: 0; }
  .trap li:first-child { padding-top: 24px; }
  .trede, .trap li:first-child .trede { height: auto; padding: 18px 20px 34px; }
  .trap li + li .trede::before { display: none; }
  .trap li + li { background: var(--roze); padding-top: 26px; }
  .brengen { grid-template-columns: 1fr; padding: 64px 20px 0; gap: 20px; }
  .brengen ol { margin: 24px 0 32px; } .brengen li { grid-template-columns: 62px 1fr; padding: 16px 0; } .brengen li::before { font-size: 62px; }
  .deur { padding: 16px 16px 0; margin: 0 12px; } .raam { padding: 14px 14px 30px; } .bord { padding: 20px 18px 14px; }
  .skyline { height: 70px; }
  .voet { flex-direction: column; align-items: flex-start; gap: 20px; padding: 24px 20px 40px; }
  .voet nav { margin: 0; flex-wrap: wrap; gap: 6px 24px; }
}
@media (prefers-reduced-motion: reduce) { .zwaai { animation: none; } .tekening :deep([data-p] *), .site .knop { transition: none; } }
</style>
