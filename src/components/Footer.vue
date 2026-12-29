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
  </footer>
</template>

<script>
export default {
  name: 'Footer',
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
.voet { position: relative; background: var(--zwart); }

/* De gloed steekt boven de footer uit en loopt zo zonder naad door achter Contact.
   Hij blijft donker genoeg voor witte tekst (AA). */
.voet::before {
  content: '';
  position: absolute;
  inset: auto 0 0;
  height: 48rem;
  background: radial-gradient(ellipse 85% 100% at 60% 100%, rgba(255, 255, 255, .1), rgba(255, 255, 255, .04) 45%, rgba(255, 255, 255, 0) 100%);
  pointer-events: none;
}

.voet__rij {
  position: relative;
  z-index: 1;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 1.5rem 3rem;
  padding-block: 2rem 3rem;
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
</style>
