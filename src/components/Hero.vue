<template>
  <section id="top" class="hero">
    <p class="naam hero__naam" aria-hidden="true">Visionary Partners</p>
    <div class="wrap hero__rij">
      <div>
        <h1 class="kop-xl hero__kop" aria-label="Supersnel jouw website of app online!">
          <span class="hero__maat" aria-hidden="true">{{ KOP }}</span>
          <span class="hero__typ" aria-hidden="true">{{ KOP.slice(0, teken) }}<i class="cursor"></i></span>
        </h1>
        <p class="intro hero__intro">Binnen twee weken staat jouw website of app online. We werken voor bedrijven in Utrecht en omgeving, en ons team bestaat uit programmeurs met minstens acht jaar ervaring in hun vak.</p>
        <div class="hero__knoppen">
          <a class="knop" href="#contact">Neem contact op</a>
          <a class="knop knop--lijn" href="#projecten">Bekijk ons werk</a>
        </div>
      </div>

      <div class="toestel" aria-hidden="true">
        <span class="ring ring--groot"></span>
        <span class="ring ring--klein"></span>
        <div class="telefoon">
          <img src="@/assets/merk/telefoon.webp" alt="" width="760" height="1569">
          <div class="scherm">
            <strong>Let's<br>Get<br>Started.</strong>
            <span class="scherm__veld">Naam</span>
            <span class="scherm__veld">E-mailadres</span>
            <span class="scherm__bericht">Je bericht</span>
            <span class="scherm__knop">Verstuur bericht</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
const KOP = 'Supersnel jouw website of app online!';

export default {
  name: 'Hero',
  data() {
    return {teken: 0};
  },
  created() {
    this.KOP = KOP;
  },
  mounted() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.teken = KOP.length;
      return;
    }
    this.klok = setInterval(() => {
      this.teken += 1;
      if (this.teken === KOP.length) clearInterval(this.klok);
    }, 38);
  },
  beforeUnmount() {
    clearInterval(this.klok);
  },
};
</script>

<style scoped>
.hero { position: relative; padding: 8.5rem 0 5rem; }
.hero__naam { bottom: 0; left: 50%; transform: translateX(-50%); }
.hero__rij { position: relative; z-index: 1; display: grid; gap: 4rem 3rem; align-items: center; }

.hero__kop { position: relative; max-width: 11em; text-wrap: wrap; }
.hero__maat { visibility: hidden; }
.hero__typ { position: absolute; inset: 0; }
.cursor { display: inline-block; width: .07em; height: .95em; margin-left: .06em; background: var(--groen); vertical-align: -.12em; animation: knipper 1s steps(1) infinite; }
@keyframes knipper { 50% { opacity: 0; } }

.hero__intro { margin-top: 1.75rem; }
.hero__knoppen { display: flex; flex-wrap: wrap; gap: .75rem; margin-top: 2.25rem; }

.toestel { position: relative; display: grid; place-items: center; }
.ring--groot { width: min(41rem, 104%); }
.ring--klein { width: min(15rem, 40%); right: -4%; bottom: -3%; border-width: 2px; opacity: .55; }
.telefoon { position: relative; z-index: 1; width: min(18.5rem, 64vw); container-type: inline-size; }
.telefoon img { width: 100%; height: auto; }

/* Ligt precies over het scherm van de telefoon. */
.scherm {
  position: absolute;
  inset: 14.95% 4.6% 1.75% 4.6%;
  display: flex;
  flex-direction: column;
  padding: 13cqw 9.5cqw 0;
  border-radius: 0 0 12.5cqw 12.5cqw;
  background: radial-gradient(circle at 60% 100%, #18c729, #0b5c13 75%, #083d0d);
  font-size: 4.6cqw;
  line-height: 1.3;
}
.scherm strong { margin-bottom: 9cqw; font: 700 14.5cqw/1.06 var(--kop); letter-spacing: -.02em; }
.scherm__veld { padding-bottom: 2.6cqw; margin-bottom: 7cqw; border-bottom: 1px solid #fff; }
.scherm__bericht { height: 27cqw; padding: 3cqw; border: 1px solid #fff; border-radius: 2.5cqw; }
.scherm__knop { align-self: flex-start; margin-top: 6cqw; padding: 3.2cqw 6cqw; border-radius: 99px; background: #fff; color: #000; font-weight: 700; }

@media (min-width: 60rem) {
  .hero { min-height: 56rem; display: grid; align-items: center; }
  .hero__rij { grid-template-columns: 1.12fr 1fr; }
}
</style>
