<template>
  <section id="projecten" class="projecten">
    <div class="wrap">
      <h2 class="kop-l">Onze projecten</h2>
      <ul class="lijst">
        <li v-for="project in projecten" :key="project.url" class="project">
          <a class="project__link" :href="project.url" target="_blank" rel="noopener">
            <Browservenster class="project__venster" :adres="project.adres">
              <img class="project__beeld" :src="project.beeld" :alt="'Homepage van ' + project.naam" width="1280" height="800" loading="lazy">
            </Browservenster>
            <h3 class="kop-m">{{ project.naam }}</h3>
            <p class="project__doel">{{ project.doel }}</p>
            <span class="project__url">Bekijk {{ project.adres }}<span class="verborgen"> (opent in een nieuw tabblad)</span></span>
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>

<script>
import Browservenster from '@/components/Browservenster';
import huizenbot from '@/assets/img/projecten/huizenbot.webp';
import flexpersoneel from '@/assets/img/projecten/flexpersoneel.webp';
import carcleaning from '@/assets/img/projecten/carcleaning.webp';
import vitanovacare from '@/assets/img/projecten/vitanovacare.webp';

export default {
  name: 'Projects',
  components: {Browservenster},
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
.projecten { padding-block: var(--sectie); background: var(--zwart); }

.lijst { display: grid; gap: 3.5rem 2.5rem; margin-top: clamp(2.5rem, 5vw, 4rem); }

.project__link { display: block; text-decoration: none; }
.project__venster { margin-bottom: 1.5rem; }
.project__beeld { width: 100%; height: auto; }
.project__doel { max-width: 34em; margin-top: .6rem; color: var(--grijs); }
.project__url {
  display: inline-block;
  margin-top: .9rem;
  color: var(--merk);
  font-weight: 700;
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: .3em;
}
.project__link:hover .project__url { text-decoration-thickness: 4px; }

.verborgen { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

@media (min-width: 50rem) {
  .lijst { grid-template-columns: repeat(12, 1fr); row-gap: 6rem; }
  .project:nth-child(4n + 1), .project:nth-child(4n) { grid-column: span 7; }
  .project:nth-child(4n + 2), .project:nth-child(4n + 3) { grid-column: span 5; }
}
</style>
