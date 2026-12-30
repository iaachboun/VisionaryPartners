<template>
  <section id="top" class="hero">
    <img class="hero__merk" src="@/assets/merk/beeldmerk-3d.webp" alt="" width="1920" height="1067" fetchpriority="high">
    <div class="wrap hero__tekst">
      <h1 class="kop-xl">Jij hebt het idee. Wij zien je site al voor ons<span class="punt">.</span></h1>
      <div>
        <p class="intro">Visionary Partners bouwt websites, webshops en apps. Supersnel online: binnen twee weken staat die van jou live, gebouwd door programmeurs met minstens acht jaar ervaring.</p>
        <div class="hero__knoppen">
          <a class="knop" href="#contact">Neem contact op</a>
          <a class="knop knop--lijn" href="#projecten">Bekijk ons werk</a>
        </div>
      </div>
    </div>

    <div class="wrap werkplek">
      <div class="editor">
        <p class="editor__tab"><Merk klein class="editor__merk"/>Planning.vue</p>
        <ol class="code" >
          <li :class="{ wacht: regel < 1 }"><b>&lt;script setup&gt;</b></li>
          <li :class="{ wacht: regel < 2 }"><i>const</i> titel = <label class="verborgen" for="hero-titel">Titel van de app</label><span class="tekenreeks">'<input
              id="hero-titel" v-model="titel" class="invoer" type="text" maxlength="22" autocomplete="off" spellcheck="false">'</span></li>
          <li class="regel--keuze" :class="{ wacht: regel < 3 }"><span><i>const</i> kleur = <span class="tekenreeks">'{{ kleur }}'</span></span>
            <span class="stalen" role="group" aria-label="Kleur van de app">
              <button v-for="k in kleuren" :key="k.code" class="staal" type="button" :style="{ background: k.code }"
                      :aria-label="k.naam" :aria-pressed="kleur === k.code ? 'true' : 'false'" @click="kleur = k.code"></button>
            </span>
          </li>
          <li :class="{ wacht: regel < 4 }"><i>const</i> donker = <button class="schakel" type="button" :aria-pressed="donker ? 'true' : 'false'"
              aria-label="Donkere weergave" @click="donker = !donker">{{ donker }}</button></li>
          <li :class="{ wacht: regel < 5 }"><i>const</i> { week, voegToe } = usePlanning()</li>
          <li :class="{ wacht: regel < 6 }"><b>&lt;/script&gt;</b></li>
          <li :class="{ wacht: regel < 7 }">&nbsp;</li>
          <li :class="{ wacht: regel < 8 }"><b>&lt;template&gt;</b></li>
          <li class="in" :class="{ wacht: regel < 9 }"><b>&lt;Kop</b> :tekst=<span class="tekenreeks">"titel"</span> <b>/&gt;</b></li>
          <li class="in" :class="{ wacht: regel < 10 }"><b>&lt;Rooster</b> :dagen=<span class="tekenreeks">"week"</span> <b>/&gt;</b></li>
          <li class="in" :class="{ wacht: regel < 11 }"><b>&lt;Knop</b> @click=<span class="tekenreeks">"voegToe"</span><b>&gt;</b>Nieuwe afspraak<b>&lt;/Knop&gt;</b></li>
          <li :class="{ wacht: regel < 12 }"><b>&lt;/template&gt;</b></li>
        </ol>
        <p class="editor__hint">Verander de titel, de kleur of <code>donker</code> en kijk wat er gebeurt.</p>
      </div>

      <Browservenster class="voorbeeld" adres="localhost:8080">
        <div class="app" :class="{ 'app--donker': donker }" :style="{ '--k': kleur, '--kt': letter }">
          <div class="app__kop">
            <p class="app__titel" :class="{ wacht: regel < 9 }">{{ titel.trim() || 'Jouw titel' }}</p>
            <button class="app__knop" :class="{ wacht: regel < 11 }" type="button" :disabled="vol" @click="voegToe">
              {{ vol ? 'De week is vol' : 'Nieuwe afspraak' }}
            </button>
          </div>
          <div class="rooster" :class="{ wacht: regel < 10 }">
            <span v-for="(dag, i) in dagen" :key="dag" class="rooster__dag" :style="{ gridColumn: i + 1 }">{{ dag }}</span>
            <span v-for="i in 5" :key="'kolom' + i" class="rooster__kolom" :style="{ gridColumn: i }"></span>
            <span v-for="a in week" :key="a.dag + '-' + a.van" class="afspraak" :class="{ 'afspraak--licht': a.licht }"
                  :style="{ gridColumn: a.dag, gridRow: a.van + 1 + ' / span ' + a.duur }">{{ a.naam }}</span>
          </div>
        </div>
      </Browservenster>
    </div>
  </section>
</template>

<script>
import Browservenster from '@/components/Browservenster';
import Merk from '@/components/Merk';

const REGELS = 12;

const VRIJ = [
  {dag: 1, van: 5, duur: 2, naam: 'Nieuwe klant'},
  {dag: 4, van: 1, duur: 2, naam: 'Nieuwe klant'},
  {dag: 2, van: 1, duur: 2, naam: 'Bellen'},
  {dag: 5, van: 5, duur: 2, naam: 'Nieuwe klant'},
];

export default {
  name: 'Hero',
  components: {Browservenster, Merk},
  data() {
    return {
      regel: 0, // tot welke coderegel de pagina is opgebouwd
      titel: 'Planning deze week',
      kleur: '#d4fa11',
      donker: true,
      toegevoegd: 0,
    };
  },
  computed: {
    // Leesbare letterkleur op de gekozen kleur.
    letter() {
      return this.kleuren.find((k) => k.code === this.kleur).tekst || '#fff';
    },
    vol() {
      return this.toegevoegd === VRIJ.length;
    },
    week() {
      return [
        {dag: 1, van: 1, duur: 3, naam: 'Intake', licht: true},
        {dag: 2, van: 3, duur: 4, naam: 'Montage', licht: true},
        {dag: 3, van: 1, duur: 2, naam: 'Overleg', licht: true},
        {dag: 3, van: 4, duur: 3, naam: 'Levering'},
        {dag: 4, van: 3, duur: 2, naam: 'Offerte', licht: true},
        {dag: 5, van: 1, duur: 3, naam: 'Oplevering'},
        ...VRIJ.slice(0, this.toegevoegd),
      ];
    },
  },
  created() {
    this.dagen = ['ma', 'di', 'wo', 'do', 'vr'];
    this.kleuren = [
      {code: '#d4fa11', naam: 'Groen', tekst: '#111'},
      {code: '#7a3ff2', naam: 'Paars'},
      {code: '#c93a12', naam: 'Oranje'},
      {code: '#0a7480', naam: 'Petrol'},
    ];
  },
  mounted() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.regel = REGELS;
      return;
    }
    this.klok = setInterval(() => {
      this.regel += 1;
      if (this.regel === REGELS) clearInterval(this.klok);
    }, 130);
  },
  beforeUnmount() {
    clearInterval(this.klok);
  },
  methods: {
    voegToe() {
      if (!this.vol) this.toegevoegd += 1;
    },
  },
};
</script>

<style scoped>
.hero {
  position: relative;
  margin-top: -5rem; /* de balk ligt over de hero heen */
  padding: 22rem 0 clamp(4rem, 7vw, 6rem);
  overflow: hidden;
  background: var(--zwart);
}
.hero > .wrap { position: relative; }
/* Ons logo als echt voorwerp, in dezelfde kleur als de muur. Loopt onderaan uit in het zwart. */
.hero__merk {
  position: absolute;
  top: 0;
  right: 0;
  width: 100%;
  max-width: none;
  height: 25rem;
  object-fit: cover;
  object-position: 86% 50%;
  --uit: linear-gradient(#000 72%, transparent);
  -webkit-mask-image: var(--uit);
  mask-image: var(--uit);
}

.hero__tekst { display: grid; gap: 1.75rem; margin-bottom: clamp(2.5rem, 4.5vw, 3.75rem); }
.hero__knoppen { display: flex; flex-wrap: wrap; gap: .75rem; margin-top: 1.5rem; }

.werkplek { display: grid; gap: 1rem; }
.werkplek > * { min-width: 0; }

.editor {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--lijn);
  border-radius: .75rem;
  background: #161716;
  overflow: hidden;
}
.editor__merk { width: auto; height: 1.35rem; }
.editor__tab {
  display: flex;
  align-items: center;
  gap: .6rem;
  align-self: flex-start;
  padding: .7rem 1.1rem;
  border-bottom: 2px solid var(--merk);
  font: 500 .8125rem/1.4 var(--code);
}
.code {
  flex: 1;
  padding: 1rem 0;
  border-top: 1px solid var(--lijn);
  counter-reset: r;
  font: 400 clamp(.75rem, 1vw, .9375rem)/1.5 var(--code);
  color: #e2e4e0;
}
.code li {
  position: relative;
  min-height: 2.1em;
  padding: .3em 1rem .3em 3.4em;
  counter-increment: r;
}
.code li::before {
  content: counter(r);
  position: absolute;
  left: 0;
  width: 2.2em;
  color: #8b8e89;
  text-align: right;
}
.code .in { padding-left: 5.4em; }
.code b { font-weight: 500; color: var(--merk); }
.code i { font-style: normal; color: #d3a3ff; }
.tekenreeks { color: #ffc48a; }

.invoer {
  width: 20ch;
  max-width: 55%;
  padding: 0;
  border: 0;
  border-bottom: 1px dashed #ffc48a;
  border-radius: 0;
  background: none;
  color: inherit;
}
.regel--keuze { display: flex; flex-wrap: wrap; align-items: center; gap: .3rem 1.25rem; }
.stalen { display: flex; gap: .5rem; }
.staal { width: 1.6rem; height: 1.6rem; padding: 0; border: 2px solid transparent; border-radius: .3rem; }
.staal[aria-pressed='true'] { border-color: #fff; }
.schakel {
  padding: 0 .5em;
  border: 1px dashed var(--merk);
  border-radius: .25rem;
  background: none;
  color: var(--merk);
}
.editor__hint { padding: .8rem 1.1rem; border-top: 1px solid var(--lijn); font-size: .9375rem; color: var(--grijs); }
.editor__hint code { font-family: var(--code); color: var(--merk); }

.app {
  --vlak: #fff;
  --tint: #eceeea;
  --letter: var(--inkt);
  padding: clamp(1rem, 2.4vw, 2rem);
  background: var(--vlak);
  color: var(--letter);
  transition: background-color .25s, color .25s;
}
.app--donker { --vlak: #1b1d1b; --tint: #292c29; --letter: #fff; }
.app__kop { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .75rem 1.5rem; min-height: 3rem; }
.app__titel { font: 700 clamp(1.3rem, 2.2vw, 2rem)/1.2 var(--kop); letter-spacing: -.02em; overflow-wrap: anywhere; }
.app__knop {
  min-height: 2.75rem;
  padding: 0 1.1rem;
  border: 0;
  border-radius: .4rem;
  background: var(--k);
  color: var(--kt);
  font-weight: 600;
}
.app__knop:disabled { background: var(--tint); color: inherit; cursor: default; }
.app :focus-visible { outline-color: currentColor; }
.app__knop:focus-visible { outline-color: var(--letter); }

.rooster {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  grid-template-rows: auto repeat(6, clamp(2.4rem, 3.7vw, 3.35rem));
  gap: .3rem clamp(.3rem, .8vw, .7rem);
  margin-top: 1.25rem;
}
.rooster__dag { grid-row: 1; padding-bottom: .3rem; font-weight: 600; }
.rooster__kolom { grid-row: 2 / -1; border-radius: .4rem; background: var(--tint); }
.afspraak {
  overflow: hidden;
  margin: 0 .25rem;
  padding: .4rem .55rem;
  border-radius: .3rem;
  background: var(--k);
  color: var(--kt);
  font-size: clamp(.6875rem, 1vw, .9375rem);
  font-weight: 600;
  line-height: 1.25;
  text-overflow: ellipsis;
}
.afspraak--licht { background: var(--vlak); color: inherit; box-shadow: inset 0 0 0 2px var(--k); }

/* Bij het laden bouwt de app zich op terwijl de code verschijnt. */
.wacht { visibility: hidden; }

/* Op een telefoon zijn de dagen te smal voor liggende tekst. */
@media (max-width: 40rem) {
  .afspraak { padding: .45rem .35rem; writing-mode: vertical-rl; font-size: .75rem; }
}

@media (min-width: 60rem) {
  .hero { padding-top: clamp(8.5rem, 11vw, 10.5rem); }
  .hero__merk { height: auto; aspect-ratio: 1920 / 1067; left: 50%; right: auto; width: 100%; max-width: 92rem; transform: translateX(-50%); }
  /* Links wat donkerder, zodat het logo en de kop goed leesbaar blijven. */
  .hero__merk { --uit: linear-gradient(#000 72%, transparent), linear-gradient(90deg, rgba(0, 0, 0, .45), #000 55%); -webkit-mask-composite: source-in; mask-composite: intersect; }
  .hero__tekst > * { max-width: 42rem; }
  .werkplek { grid-template-columns: 5fr 7fr; }
}
/* Breder dan het beeld: de zijkanten lopen uit in het zwart, zodat het merk naast de tekst blijft staan. */
@media (min-width: 92rem) {
  .hero__merk { width: 92rem; --uit: linear-gradient(#000 72%, transparent), linear-gradient(90deg, transparent, rgba(0, 0, 0, .55) 22%, #000 55%, #000 80%, transparent); }
}
</style>
