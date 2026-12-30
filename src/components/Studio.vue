<template>
  <section id="studio" class="studio">
    <div class="watermerk studio__watermerk" aria-hidden="true"></div>
    <div class="wrap">
      <h2 class="kop-l">Uit onze studio<span class="punt">.</span></h2>
      <p class="intro studio__intro">Eigen ontwerpen, los van onze klantprojecten. Zo zie je wat we voor jouw branche kunnen maken. Open er een en klik gerust rond.</p>

      <ul class="lijst">
        <li v-for="ontwerp in ontwerpen" :key="ontwerp.naam" class="ontwerp">
          <button class="ontwerp__knop" type="button" @click="open(ontwerp)">
            <img class="ontwerp__beeld" :src="ontwerp.beeld" alt="" width="1440" height="900" loading="lazy">
            <span class="ontwerp__kop">
              <img class="ontwerp__logo" :src="ontwerp.logo" alt="">
              <span class="kop-m">{{ ontwerp.naam }}</span>
            </span>
            <span class="ontwerp__doel">{{ ontwerp.doel }}</span>
            <span class="ontwerp__open">Open het ontwerp</span>
          </button>
        </li>
      </ul>
    </div>

    <dialog ref="venster" class="venster" aria-labelledby="venster-titel" @close="gesloten">
      <template v-if="gekozen">
        <div class="venster__balk">
          <Merk klein class="venster__merk"/>
          <p id="venster-titel"><strong>{{ gekozen.naam }}</strong>, ontwerp van Visionary Partners</p>
          <button class="venster__sluit" type="button" @click="$refs.venster.close()">Sluiten</button>
        </div>
        <div :key="gekozen.naam" class="venster__site">
          <Merk klein class="venster__laden"/>
          <component :is="gekozen.site" class="venster__ontwerp"/>
        </div>
      </template>
    </dialog>
  </section>
</template>

<script>
import {defineAsyncComponent, markRaw} from 'vue';
import Merk from '@/components/Merk';
import lokroep from '@/assets/img/studio/lokroep.webp';
import kraanvogel from '@/assets/img/studio/kraanvogel.webp';
import lommerd from '@/assets/img/studio/lommerd.webp';
import korstmos from '@/assets/img/studio/korstmos.webp';
import trapgevel from '@/assets/img/studio/trapgevel.webp';
import lokroepLogo from '@/studio/logos/lokroep.svg';
import kraanvogelLogo from '@/studio/logos/kraanvogel.svg';
import lommerdLogo from '@/studio/logos/lommerd.svg';
import korstmosLogo from '@/studio/logos/korstmos.svg';
import trapgevelLogo from '@/studio/logos/trapgevel.svg';

// Een ontwerp wordt pas opgehaald als iemand het opent.
const site = (laad) => markRaw(defineAsyncComponent(laad));

export default {
  name: 'Studio',
  components: {Merk},
  data() {
    return {gekozen: null};
  },
  created() {
    this.ontwerpen = [
      {
        naam: 'De Lokroep',
        doel: 'Kapsalon in Utrecht. Je kiest behandeling, dag en tijd en ziet meteen hoelang het duurt en wat het kost.',
        beeld: lokroep,
        logo: lokroepLogo,
        site: site(() => import('@/studio/Lokroep.vue')),
      },
      {
        naam: 'Kraanvogel Loodgieters',
        doel: 'Loodgieter in Amersfoort. Wie een lek heeft, leest direct wat te doen, wat het kost en vraagt hulp aan.',
        beeld: kraanvogel,
        logo: kraanvogelLogo,
        site: site(() => import('@/studio/Kraanvogel.vue')),
      },
      {
        naam: 'Lommerd',
        doel: 'Webshop en showroom voor houten tuinmeubelen. Klanten stellen hun loungestoel samen in hout en stof en plannen een bezoek.',
        beeld: lommerd,
        logo: lommerdLogo,
        site: site(() => import('@/studio/Lommerd.vue')),
      },
      {
        naam: 'Korstmos',
        doel: 'Desembakkerij in Nijmegen. Klanten zien wat er uit de oven komt en bestellen hun brood vooruit.',
        beeld: korstmos,
        logo: korstmosLogo,
        site: site(() => import('@/studio/Korstmos.vue')),
      },
      {
        naam: 'Trapgevel',
        doel: 'Fietsenmaker in Haarlem. Je wijst op de fiets aan wat er stuk is en ziet de vaste prijs van de reparatie.',
        beeld: trapgevel,
        logo: trapgevelLogo,
        site: site(() => import('@/studio/Trapgevel.vue')),
      },
    ];
  },
  methods: {
    open(ontwerp) {
      this.gekozen = ontwerp;
      document.body.classList.add('vergrendeld');
      this.$refs.venster.showModal();
      this.$refs.venster.scrollTop = 0;
    },
    gesloten() {
      this.gekozen = null;
      document.body.classList.remove('vergrendeld');
    },
  },
};
</script>

<style scoped>
.studio { position: relative; overflow: hidden; padding-block: var(--sectie); background: var(--antraciet); color: #fff; }
.studio > .wrap { position: relative; }
.studio__watermerk { top: -9rem; right: 4vw; width: clamp(16rem, 34vw, 36rem); color: rgba(0, 0, 0, .2); }
.studio__intro { margin-top: 1.25rem; }

.lijst { display: grid; gap: 3rem 2.5rem; margin-top: clamp(2.5rem, 5vw, 4rem); }

.ontwerp__knop {
  display: block;
  width: 100%;
  padding: 0;
  border: 0;
  background: none;
  text-align: left;
}
.studio :focus-visible { outline-color: #fff; }

.ontwerp__beeld { width: 100%; height: auto; border-radius: .5rem; }
.ontwerp__kop { display: flex; align-items: center; gap: .8rem; margin-top: 1.25rem; }
.ontwerp__logo { width: 3.25rem; height: 3.25rem; padding: .35rem; border-radius: .4rem; background: #fff; object-fit: contain; }
.ontwerp__doel { display: block; max-width: 34em; margin-top: .6rem; }
.ontwerp__open {
  display: inline-block;
  margin-top: .75rem;
  font-weight: 700;
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: .3em;
}
.ontwerp__knop:hover .ontwerp__open { text-decoration-thickness: 4px; }

.venster {
  width: 100%;
  max-width: none;
  height: 100%;
  max-height: none;
  margin: 0;
  padding: 0;
  border: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  background: var(--diep);
}
.venster__merk { flex: none; width: auto; height: 2.1rem; }
.venster__balk p { flex: 1; }
/* Terwijl een ontwerp laadt, staat ons beeldmerk in beeld. */
.venster__laden { position: absolute; top: 34vh; left: 50%; width: auto; height: 6rem; transform: translateX(-50%); }
.venster__ontwerp { position: relative; }
.venster__balk {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: .6rem var(--rand);
  background: var(--zwart);
  color: #fff;
  line-height: 1.3;
}
.venster__sluit {
  flex: none;
  min-height: 2.75rem;
  padding: 0 1.4rem;
  border: 0;
  border-radius: .5rem;
  background: var(--merk);
  color: var(--inkt);
  font-weight: 700;
}
.venster__sluit:focus-visible { outline-color: #fff; }
/* Eigen laag, zodat niets uit een ontwerp over de balk heen valt. */
.venster__site { position: relative; z-index: 0; scroll-margin-top: 4rem; }
.venster__site :deep([id]) { scroll-margin-top: 5rem; }

@media (min-width: 50rem) {
  .lijst { grid-template-columns: repeat(12, 1fr); row-gap: 5rem; }
  .ontwerp { grid-column: span 4; }
  .ontwerp:nth-child(1) { grid-column: span 7; }
  .ontwerp:nth-child(2) { grid-column: span 5; }
}
</style>
