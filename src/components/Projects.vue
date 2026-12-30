<template>
  <section id="projecten" class="projecten">
    <p class="naam projecten__naam" aria-hidden="true">Visionary Partners</p>
    <div class="wrap">
      <h2 class="kop-l"><span class="groen">Onze</span> projecten</h2>
    </div>
    <article v-for="project in projecten" :key="project.url" class="project">
      <span class="ring" aria-hidden="true"></span>
      <div class="wrap project__rij">
        <a class="project__beeld" :href="project.url" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">
          <img :src="project.beeld" alt="" width="1280" height="800" loading="lazy">
        </a>
        <div>
          <h3 class="project__titel">{{ project.naam }}</h3>
          <p class="intro">{{ project.doel }}</p>
          <a class="project__url" :href="project.url" target="_blank" rel="noopener">Bekijk {{ project.adres }}<span class="verborgen"> (opent in een nieuw tabblad)</span></a>
        </div>
      </div>
    </article>
  </section>
</template>

<script>
import huizenbot from '@/assets/img/projecten/huizenbot.webp';
import flexpersoneel from '@/assets/img/projecten/flexpersoneel.webp';
import carcleaning from '@/assets/img/projecten/carcleaning.webp';
import vitanovacare from '@/assets/img/projecten/vitanovacare.webp';

export default {
  name: 'Projects',
  created() {
    this.projecten = [
      {
        naam: 'Huizenbot',
        doel: 'Voor wie een huurwoning zoekt. Je stelt je wensen in en krijgt een seintje zodra er een woning is die past, met uitleg waarom.',
        url: 'https://huizenbot.nl/',
        adres: 'huizenbot.nl',
        beeld: huizenbot,
      },
      {
        naam: 'Flexpersoneel',
        doel: 'Zorguitzendbureau. Zorgorganisaties vragen hier personeel aan en zorgprofessionals melden zich aan voor flexwerk, uitzenden of detachering.',
        url: 'https://flexpersoneel-bv.nl/',
        adres: 'flexpersoneel-bv.nl',
        beeld: flexpersoneel,
      },
      {
        naam: 'Car Cleaning de Admiraal',
        doel: 'Auto detailing in Utrecht. Klanten bekijken behandelingen, tarieven en eerder werk, en maken meteen een afspraak.',
        url: 'https://carcleaningdeadmiraal.nl/',
        adres: 'carcleaningdeadmiraal.nl',
        beeld: carcleaning,
      },
      {
        naam: 'Vita Nova Care',
        doel: 'Zorgorganisatie voor ambulante begeleiding, jeugdhulp en dagbesteding. Cliënten en verwijzers vinden het aanbod en melden zich online aan.',
        url: 'https://vitanovacare.nl/',
        adres: 'vitanovacare.nl',
        beeld: vitanovacare,
      },
    ];
  },
};
</script>

<style scoped>
.projecten { position: relative; overflow: hidden; padding-block: var(--sectie) 2rem; background: #000; }
.projecten__naam { top: 49%; left: 50%; transform: translateX(-50%); }
.projecten > .wrap { position: relative; z-index: 1; }

.project { position: relative; padding-block: clamp(3rem, 6vw, 5.5rem); }
.project .ring { top: 50%; left: 0; width: min(40rem, 110vw); transform: translate(-50%, -50%); }
.project:nth-of-type(even) .ring { left: 100%; }
.project__rij { position: relative; z-index: 1; display: grid; gap: 2rem clamp(2.5rem, 6vw, 6rem); align-items: center; }
.project__beeld { display: block; overflow: hidden; border-radius: 1rem; box-shadow: 0 0 0 1px rgba(255, 255, 255, .14); }
.project__beeld img { width: 100%; height: auto; transition: transform .5s; }
.project__beeld:hover img { transform: scale(1.03); }
.project__titel { font: 700 clamp(1.7rem, 2.8vw, 2.5rem)/1.15 var(--kop); letter-spacing: -.02em; }
.intro { margin-top: 1rem; }
.project__url { display: inline-block; margin-top: 1.25rem; color: var(--groen); font-weight: 700; text-underline-offset: .3em; text-decoration-thickness: 2px; }
.project__url:hover { color: #fff; }

/* Op een telefoon blijft de cirkel achter het beeld, zodat hij niet door de tekst loopt. */
@media (max-width: 55.99rem) { .projecten__naam { display: none; } }
@media (max-width: 55.99rem) { .project .ring { top: calc(clamp(3rem, 6vw, 5.5rem) + 28vw); width: 68vw; } }
@media (min-width: 56rem) {
  .project__rij { grid-template-columns: 1.25fr 1fr; }
  .project:nth-of-type(even) .project__rij { grid-template-columns: 1fr 1.25fr; }
  .project:nth-of-type(even) .project__beeld { order: 2; }
}
</style>
