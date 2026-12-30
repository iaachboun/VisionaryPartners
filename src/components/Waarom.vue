<template>
  <section id="waarom" class="waarom">
    <div class="watermerk waarom__watermerk" aria-hidden="true"></div>
    <div class="wrap">
      <div class="kop">
        <h2 class="kop-xl">Minder code, snellere site<span class="punt punt--licht">.</span></h2>
        <div class="uitleg">
          <p class="intro">
            Onze programmeurs zijn gespecialiseerd in het sneller maken van websites.
            Ze halen weg wat je bezoeker niet nodig heeft.
          </p>
          <p class="intro">
            Dat merk je bij het laden, en het helpt je site beter te scoren in zoekmachines.
          </p>
        </div>
      </div>

      <div class="vergelijk">
        <figure class="kant">
          <pre class="code" tabindex="0" aria-label="Code van een knop met zes lagen eromheen"><code>{{ ballast }}</code></pre>
          <figcaption>
            <strong>Een knop met ballast</strong>
            Een voorbeeld: zes lagen om één knop. De browser moet ze allemaal lezen en opbouwen.
          </figcaption>
        </figure>

        <figure class="kant">
          <pre class="code code--kort" tabindex="0" aria-label="Code van dezelfde knop zonder lagen"><code>{{ kaal }}</code></pre>
          <div class="resultaat">
            <a href="#contact" class="knop proef">Neem contact op</a>
          </div>
          <figcaption>
            <strong>Dezelfde knop, zoals wij hem bouwen</strong>
            Eén element, meer is er niet nodig. Deze werkt echt, dus klik gerust.
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>

<script>
const KNOP = '<a href="#contact">Neem contact op</a>';
const LAGEN = ['wrapper', 'section', 'container', 'row', 'column', 'button-box'];

const open = LAGEN.map((naam, i) => '  '.repeat(i) + `<div class="${naam}">`);
const dicht = LAGEN.map((naam, i) => '  '.repeat(i) + '</div>').reverse();

export default {
  name: 'Waarom',
  created() {
    this.kaal = KNOP;
    this.ballast = [...open, '  '.repeat(LAGEN.length) + KNOP, ...dicht].join('\n');
  },
};
</script>

<style scoped>
.waarom { background: var(--papier); color: var(--inkt); padding-block: var(--sectie); }
.waarom :focus-visible { outline-color: var(--inkt); }

.kop { display: grid; gap: 2rem; }
.kop-xl { max-width: 9em; }
.waarom { position: relative; overflow: hidden; }
.waarom > .wrap { position: relative; }
.waarom__watermerk { top: -14rem; right: -3vw; width: clamp(18rem, 40vw, 42rem); color: rgba(255, 255, 255, .6); }
.uitleg { display: grid; gap: 1rem; }

.vergelijk { display: grid; gap: 3rem 2rem; margin-top: clamp(3rem, 6vw, 5rem); }
.kant { display: flex; flex-direction: column; min-width: 0; }

.code {
  flex: 1;
  margin: 0;
  overflow-x: auto;
  padding: clamp(1.1rem, 2.2vw, 2rem);
  border-radius: .75rem;
  background: var(--diep);
  color: #e2e4e0;
  font: 400 clamp(.75rem, 1.1vw, 1rem)/1.75 var(--code);
}
.code code { font: inherit; }
.code--kort { flex: none; border-radius: .75rem .75rem 0 0; }

.resultaat {
  flex: 1;
  display: grid;
  place-items: center;
  padding: 2.5rem 1rem;
  border: 2px solid var(--diep);
  border-top: 0;
  border-radius: 0 0 .75rem .75rem;
  background: #fff;
}
.proef { min-height: 4rem; padding-inline: 2.2rem; font-size: 1.25rem; }
.proef:hover { background: var(--inkt); border-color: var(--inkt); color: #fff; }

figcaption { margin-top: 1.5rem; max-width: 30em; }
figcaption strong { display: block; font-size: 1.2rem; line-height: 1.35; }

@media (min-width: 48rem) {
  .vergelijk { grid-template-columns: 1fr 1fr; }
}
@media (min-width: 64rem) {
  .kop { grid-template-columns: 7fr 5fr; column-gap: clamp(2rem, 6vw, 6rem); align-items: end; }
}
</style>
