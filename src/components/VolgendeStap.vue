<template>
  <section class="stap" aria-labelledby="stap-kop">
    <div class="wrap stap__rij">
      <h2 id="stap-kop" class="kop-xl stap__kop">Je nieuwe website begint met één bericht.</h2>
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
.stap {
  padding-block: var(--sectie);
  background: var(--blauw);
  color: #fff;
}
.stap__rij {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 2.5rem;
}
.stap__kop { flex: 1 1 32rem; max-width: 8.5em; }
@media (max-width: 40rem) { .stap__kop { flex-basis: 100%; } }

.stap__knop {
  min-height: 4rem;
  padding-inline: 2.2rem;
  border-color: #fff;
  background: #fff;
  color: var(--inkt);
  font-size: 1.15rem;
}
.stap__knop:hover { border-color: #fff; background: transparent; color: #fff; }
.stap__knop:focus-visible { outline-color: #fff; }
</style>
