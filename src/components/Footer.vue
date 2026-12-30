<template>
  <footer class="voet">
    <div class="wrap voet__rij">
      <a class="voet__logo" href="#top" aria-label="Visionary Partners, terug naar boven"><Merk/></a>
      <nav aria-label="Onderaan de pagina">
        <ul class="voet__links">
          <li v-for="link in links" :key="link.id"><a :href="(link.id === 'contact' ? '' : basis) + '#' + link.id">{{ link.tekst }}</a></li>
          <li><a href="/website-laten-maken-utrecht/">Website laten maken in Utrecht</a></li>
        </ul>
      </nav>
      <div class="voet__onder">
        <p>© {{ jaar }} Visionary Partners</p>
        <p>Pecanlaan 14, 3545 AE Utrecht</p>
        <a href="/Algemene-voorwaarden-2024.pdf" download="visionarypartners-algemene-voorwaarden">Algemene voorwaarden (pdf)</a>
      </div>
    </div>
  </footer>
</template>

<script>
import Merk from '@/components/Merk';

export default {
  name: 'Footer',
  components: {Merk},
  props: {
    // Op een pagina met een eigen adres is dit '/', zodat de links naar de secties op de homepage wijzen.
    basis: {type: String, default: ''},
  },
  data() {
    return {
      jaar: new Date().getFullYear(),
      links: [
        {id: 'waarom', tekst: 'Waarom wij'},
        {id: 'pakketten', tekst: 'Pakketten'},
        {id: 'diensten', tekst: 'Diensten'},
        {id: 'projecten', tekst: 'Projecten'},
        {id: 'studio', tekst: 'Studio'},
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
  align-items: center;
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
.voet__logo .merk { width: 7.6rem; height: auto; }
</style>
