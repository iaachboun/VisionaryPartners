<template>
  <footer class="voet">
    <div class="wrap voet__rij">
      <nav aria-label="Onderaan de pagina">
        <ul class="voet__links">
          <li v-for="link in links" :key="link.id"><a :href="'#' + link.id">{{ link.tekst }}</a></li>
        </ul>
      </nav>
      <div class="voet__onder">
        <p>© {{ jaar }} Visionary Partners</p>
        <a href="/Algemene-voorwaarden-2024.pdf" download="visionarypartners-algemene-voorwaarden">Algemene voorwaarden (pdf)</a>
      </div>
    </div>
    <!-- Het logo over de volle breedte, tegelijk de weg terug naar boven. -->
    <a class="voet__logo" href="#top" aria-label="Visionary Partners, terug naar boven"><Merk/></a>
  </footer>
</template>

<script>
import Merk from '@/components/Merk';

export default {
  name: 'Footer',
  components: {Merk},
  data() {
    return {
      jaar: new Date().getFullYear(),
      links: [
        {id: 'projecten', tekst: 'Projecten'},
        {id: 'waarom', tekst: 'Waarom wij'},
        {id: 'pakketten', tekst: 'Pakketten'},
        {id: 'diensten', tekst: 'Diensten'},
        {id: 'contact', tekst: 'Contact'},
      ],
    };
  },
};
</script>

<style scoped>
.voet { background: var(--zwart); }

.voet__rij {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 1.5rem 3rem;
  padding-block: 2rem;
}
.voet__links,
.voet__onder { display: flex; flex-wrap: wrap; align-items: center; gap: .25rem 1.75rem; }

.voet a {
  display: inline-block;
  padding-block: .4rem;
  text-decoration: underline 1px transparent;
  text-underline-offset: .3em;
}
.voet__links a { font-weight: 600; }
.voet__onder a { text-decoration-color: currentColor; }
.voet a:hover { color: var(--merk); text-decoration-color: currentColor; }
.voet .voet__logo { display: block; padding: clamp(1rem, 3vw, 3rem) var(--rand) clamp(1.5rem, 4vw, 4rem); }
.voet__logo .merk { width: 100%; height: auto; color: #1f211f; transition: color .4s; }
.voet__logo :deep(.merk__stip) { fill: var(--merk); }
.voet__logo:hover .merk { color: var(--merk); }
</style>
