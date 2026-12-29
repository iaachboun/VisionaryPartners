<template>
  <section id="top" class="hero">
    <div class="wrap hero__tekst">
      <h1 class="kop-xl">Supersnel je website of app online</h1>
      <div class="hero__zij">
        <p class="intro">Binnen twee weken staat je website of app live. Gebouwd door programmeurs met minstens acht jaar ervaring in hun vak.</p>
        <div class="hero__knoppen">
          <a class="knop" href="#contact">Neem contact op</a>
          <a class="knop knop--lijn" href="#projecten">Bekijk ons werk</a>
        </div>
      </div>
    </div>

    <div class="wrap">
      <div class="doek" :class="{ 'doek--intro': !aangeraakt }" :style="{ '--stand': stand + '%' }">
        <img class="doek__beeld" src="@/assets/img/studio/lommerd.webp" width="1440" height="900"
             alt="Ontwerp voor een webshop in tuinmeubelen">
        <img class="doek__beeld doek__schets" src="@/assets/img/studio/lommerd-schets.webp" width="1440" height="900" alt="">
        <span class="doek__greep" aria-hidden="true">
          <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="2.5"
               stroke-linecap="round" stroke-linejoin="round"><path d="M9 7l-6 6 6 6M17 7l6 6-6 6"/></svg>
        </span>
        <input class="doek__schuif" type="range" min="0" max="100" step="1" :value="stand" @input="schuif"
               aria-label="Schuif van schets naar af ontwerp">
      </div>
      <p class="hero__uitleg">Schuif van schets naar site. Dit ontwerp komt uit onze eigen studio.</p>
    </div>
  </section>
</template>

<script>
export default {
  name: 'Hero',
  data() {
    return {stand: 38, aangeraakt: false};
  },
  methods: {
    schuif(event) {
      this.aangeraakt = true;
      this.stand = Number(event.target.value);
    },
  },
};
</script>

<style scoped>
/* Maakt --stand animeerbaar voor de ene beweging bij het laden. */
@property --stand {
  syntax: '<percentage>';
  inherits: true;
  initial-value: 38%;
}

.hero {
  margin-top: -5rem; /* de balk ligt over de hero heen */
  padding: clamp(8rem, 12vw, 10.5rem) 0 clamp(3rem, 6vw, 5rem);
  background:
      radial-gradient(75% 55% at 88% 62%, rgba(24, 199, 41, .85), rgba(24, 199, 41, 0) 100%),
      var(--zwart);
}

.hero__tekst {
  display: grid;
  gap: 2rem;
  margin-bottom: clamp(2.5rem, 5vw, 4rem);
}

.hero__knoppen { display: flex; flex-wrap: wrap; gap: .75rem; margin-top: 1.75rem; }

.doek {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border-radius: .75rem;
  background: #000;
}

.doek--intro { animation: vegen 1.8s .3s cubic-bezier(.6, 0, .2, 1) backwards; }

@keyframes vegen { from { --stand: 100%; } }

.doek__beeld { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.doek__schets { clip-path: inset(0 calc(100% - var(--stand)) 0 0); }

.doek__greep {
  position: absolute;
  top: 0;
  bottom: 0;
  left: var(--stand);
  width: 3px;
  margin-left: -1.5px;
  background: var(--lime);
  color: #000;
}
.doek__greep svg {
  position: absolute;
  top: 50%;
  left: 50%;
  box-sizing: content-box;
  max-width: none;
  padding: .85rem;
  border-radius: 50%;
  background: var(--lime);
  transform: translate(-50%, -50%);
}

.doek__schuif {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: ew-resize;
  touch-action: pan-y;
}
.doek:focus-within { outline: 3px solid var(--wit); outline-offset: 4px; }

.hero__uitleg { margin-top: 1rem; }

@media (min-width: 60rem) {
  .hero__tekst { grid-template-columns: 7fr 4fr; gap: 4rem; align-items: end; }
}
</style>
