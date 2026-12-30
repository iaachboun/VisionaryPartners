<template>
  <section class="stap" aria-labelledby="stap-kop">
    <img class="stap__beeld" src="@/assets/merk/logo-3d.webp" alt="Het logo van Visionary Partners in zwarte letters, met een groene punt" width="1920" height="960" loading="lazy">
    <div class="wrap stap__rij">
      <h2 id="stap-kop" class="kop-l stap__kop">Je nieuwe website begint met één bericht<span class="punt">.</span></h2>
      <a class="knop stap__knop" href="#contact">Stuur ons een bericht</a>
    </div>
  </section>
</template>

<script>
export default {
  name: 'VolgendeStap',
};
</script>

<style scoped>
.stap { background: var(--zwart); }

.stap__beeld {
  width: 100%;
  height: auto;
  max-height: 46rem;
  object-fit: cover;
  -webkit-mask-image: linear-gradient(transparent, #000 18%, #000 75%, transparent);
  mask-image: linear-gradient(transparent, #000 18%, #000 75%, transparent);
}
.stap__rij {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  padding-block: 1.5rem 1rem;
}
.stap__kop { flex: 1 1 30rem; max-width: 14em; }
@media (max-width: 40rem) { .stap__kop { flex-basis: 100%; } }
.stap__knop { min-height: 4rem; padding-inline: 2.2rem; font-size: 1.15rem; }
</style>
