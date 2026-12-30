<template>
  <section id="waarom" class="waarom">
    <div class="wrap waarom__rij">
      <div>
        <h2 class="kop-l"><span class="groen">Waarom</span> kiezen voor Visionary Partners?</h2>
        <p class="intro">Onze programmeurs zijn gespecialiseerd in het sneller maken van websites. Ze halen weg wat je bezoeker niet nodig heeft.</p>
        <p class="intro">Dat merk je bij het laden, en het helpt je site beter te scoren in zoekmachines.</p>
      </div>
      <img class="waarom__beeld" src="@/assets/merk/lagen.webp" alt="Een website in drie lagen: de code, de opbouw en het ontwerp" width="1398" height="1192" loading="lazy">
    </div>
  </section>
</template>

<script>
export default {name: 'Waarom'};
</script>

<style scoped>
.waarom { position: relative; padding-block: clamp(4rem, 8vw, 7rem); }
.waarom__rij { display: grid; gap: 2.5rem clamp(2.5rem, 6vw, 6rem); align-items: center; }
.intro { margin-top: 1.5rem; }
.waarom__beeld { width: 100%; max-width: 40rem; height: auto; margin-inline: auto; }
@media (min-width: 56rem) { .waarom__rij { grid-template-columns: 1fr 1fr; } }
</style>
