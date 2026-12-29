<template>
  <section id="waarom" class="waarom">
    <div class="wrap">
      <div class="kop">
        <h2 class="kop-xl">Minder code, snellere site</h2>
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
          <div class="vlak" role="img" aria-label="Een knop die in zes lagen code zit ingepakt">
            <div class="laag laag--1"><span>div</span>
              <div class="laag laag--2"><span>div</span>
                <div class="laag laag--3"><span>div</span>
                  <div class="laag laag--4"><span>div</span>
                    <div class="laag laag--5"><span>div</span>
                      <div class="laag laag--6"><span>div</span>
                        <div class="proef">Neem contact op</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <figcaption>
            <strong>Een knop met ballast</strong>
            Een voorbeeld: zes lagen om één knop. De browser moet ze allemaal lezen en opbouwen.
          </figcaption>
        </figure>

        <figure class="kant">
          <div class="vlak vlak--kaal">
            <a href="#contact" class="proef proef--echt">Neem contact op</a>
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
export default {
  name: "Waarom"
}
</script>

<style scoped>
.waarom { background: var(--papier); color: #000; padding-block: var(--sectie); }
.waarom :focus-visible { outline-color: #000; }

.kop { display: grid; gap: 2rem; }
.kop-xl { max-width: 9em; }
.uitleg { display: grid; gap: 1rem; }

.vergelijk { display: grid; gap: 3rem; margin-top: clamp(3rem, 6vw, 5.5rem); }
.kant { display: flex; flex-direction: column; min-width: 0; }
.vlak { flex: 1; display: grid; align-items: center; }
.vlak--kaal { justify-items: start; }

/* elke laag een tint zwaarder: de ballast wordt zichtbaar */
.laag { position: relative; padding: 1.9rem clamp(.45rem, 1.3vw, 1.1rem) clamp(.45rem, 1.3vw, 1.1rem); }
.laag > span {
  position: absolute; top: .3rem; left: clamp(.45rem, 1.3vw, 1.1rem);
  font-size: .875rem; line-height: 1.4;
}
.laag--1 { background: #dbe8cc; }
.laag--2 { background: #bcd4ab; }
.laag--3 { background: #97bb88; }
.laag--4 { background: #33683a; color: #fff; }
.laag--5 { background: #1b4623; }
.laag--6 { background: var(--bos); }

.proef {
  display: flex; align-items: center; justify-content: center;
  min-height: clamp(4.5rem, 8vw, 7rem);
  padding: .5rem 1rem;
  border-radius: 99rem;
  background: var(--lime); color: #000;
  font-family: var(--kop); font-weight: 800; letter-spacing: -.02em;
  font-size: clamp(1.15rem, 2.2vw, 2rem); line-height: 1.1;
  text-align: center; text-decoration: none;
}
.proef--echt { padding-inline: clamp(1.75rem, 4vw, 3.5rem); transition: background-color .2s, color .2s; }
.proef--echt:hover { background: #000; color: var(--lime); }

figcaption { margin-top: 1.5rem; max-width: 30em; }
figcaption strong { display: block; font-size: 1.2rem; line-height: 1.35; }

@media (min-width: 48rem) {
  .vergelijk { grid-template-columns: 7fr 5fr; gap: clamp(2rem, 6vw, 6rem); }
  /* zelfde hoogte als de ingepakte knop links */
  .vlak--kaal { align-items: end; padding-bottom: calc(6 * clamp(.45rem, 1.3vw, 1.1rem)); }
}
@media (min-width: 64rem) {
  .kop { grid-template-columns: 7fr 5fr; column-gap: clamp(2rem, 6vw, 6rem); align-items: end; }
}
</style>
