<template>
  <header
      ref="kop"
      class="balk"
      :class="{ 'balk--dicht': gescrold || menuOpen }"
      @keydown.esc="sluitMetEscape"
      @focusout="bijFocusUit"
  >
    <div class="wrap balk__rij">
      <a class="thuis" :href="basis || '#top'" @click="sluitMenu">
        <Merk class="thuis__logo" :klein="gescrold && !menuOpen" :vast="false" :label="basis ? 'Visionary Partners, naar de homepage' : 'Visionary Partners, naar boven'"/>
      </a>

      <button
          ref="knop"
          class="menuknop"
          type="button"
          aria-controls="hoofdmenu"
          :aria-expanded="menuOpen ? 'true' : 'false'"
          :aria-label="menuOpen ? 'Menu sluiten' : 'Menu openen'"
          @click="menuOpen ? sluitMenu() : openMenu()"
      >
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2.5"
             stroke-linecap="round" aria-hidden="true">
          <path v-if="menuOpen" d="M6 6l16 16M22 6L6 22"/>
          <path v-else d="M3 9h22M3 19h22"/>
        </svg>
      </button>

      <nav id="hoofdmenu" class="menu" :class="{ 'menu--open': menuOpen }" aria-label="Hoofdmenu">
        <ul class="menu__lijst">
          <li v-for="link in links" :key="link.id">
            <a
                class="menu__link"
                :class="{ 'menu__link--contact': link.id === 'contact' }"
                :href="(link.id === 'contact' ? '' : basis) + '#' + link.id"
                :aria-current="actief === link.id ? 'true' : null"
                @click="sluitMenu"
            >{{ link.tekst }}</a>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>

<script>
import Merk from '@/components/Merk';

export default {
  name: 'Header',
  components: {Merk},
  props: {
    // Op een pagina met een eigen adres is dit '/', zodat de links naar de secties op de homepage wijzen.
    basis: {type: String, default: ''},
  },
  data() {
    return {
      links: [
        {id: 'waarom', tekst: 'Waarom wij'},
        {id: 'pakketten', tekst: 'Pakketten'},
        {id: 'diensten', tekst: 'Diensten'},
        {id: 'projecten', tekst: 'Projecten'},
        {id: 'studio', tekst: 'Studio'},
        {id: 'contact', tekst: 'Contact'},
      ],
      gescrold: false,
      menuOpen: false,
      actief: '',
    };
  },
  mounted() {
    this.bijScroll();
    window.addEventListener('scroll', this.bijScroll, {passive: true});

    // Zelfde grens als in de CSS: op een breed scherm bestaat het uitklapmenu niet.
    this.breed = window.matchMedia('(min-width: 56rem)');
    this.breed.addEventListener('change', this.sluitMenu);

    // Een smalle strook rond het midden van het scherm bepaalt welke sectie actief is.
    this.kijker = new IntersectionObserver((items) => {
      items.forEach(({isIntersecting, target}) => {
        if (isIntersecting) this.actief = target.id;
        else if (this.actief === target.id) this.actief = '';
      });
    }, {rootMargin: '-45% 0px -54% 0px'});
    this.links.forEach(({id}) => {
      const sectie = document.getElementById(id);
      if (sectie) this.kijker.observe(sectie);
    });
  },
  beforeUnmount() {
    window.removeEventListener('scroll', this.bijScroll);
    this.breed.removeEventListener('change', this.sluitMenu);
    this.kijker.disconnect();
    this.sluitMenu();
  },
  methods: {
    bijScroll() {
      this.gescrold = window.scrollY > 16;
    },
    openMenu() {
      this.menuOpen = true;
      document.body.classList.add('vergrendeld');
    },
    sluitMenu() {
      if (!this.menuOpen) return;
      this.menuOpen = false;
      document.body.classList.remove('vergrendeld');
    },
    sluitMetEscape() {
      if (!this.menuOpen) return;
      this.sluitMenu();
      this.$refs.knop.focus();
    },
    bijFocusUit(event) {
      // Wie voorbij het laatste item tabt, komt niet achter het open menu terecht.
      if (event.relatedTarget && !this.$refs.kop.contains(event.relatedTarget)) this.sluitMenu();
    },
  },
};
</script>

<style scoped>
.balk {
  --hoogte: 5rem;
  position: sticky;
  top: 0;
  z-index: 50;
  height: var(--hoogte);
  margin-bottom: calc(var(--hoogte) * -1); /* ligt over de hero heen */
  color: var(--wit);
  transition: background-color .25s;
}
.balk--dicht { background: var(--zwart); }

.balk__rij {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
}

.thuis {
  position: relative;
  z-index: 1;
  flex: none;
  padding-block: .5rem;
}
.thuis__logo { width: 7.6rem; height: auto; }

.menuknop {
  position: relative;
  z-index: 1;
  display: grid;
  place-items: center;
  width: 3rem;
  height: 3rem;
  margin-right: -.6rem;
  padding: 0;
  border: 0;
  background: none;
}

.menu__link { text-decoration: none; }

@media (max-width: 55.99rem) {
  .menu {
    position: fixed;
    inset: 0;
    overflow-y: auto;
    padding: calc(var(--hoogte) + 1.5rem) var(--rand) 2rem;
    background: var(--zwart);
    visibility: hidden;
    opacity: 0;
    transition: opacity .2s, visibility .2s;
  }
  .menu--open { visibility: visible; opacity: 1; }

  .menu__link {
    display: block;
    padding-block: .7rem;
    font-family: var(--kop);
    font-size: clamp(2.4rem, 11vw, 3.5rem);
    font-weight: 700;
    letter-spacing: -.02em;
    line-height: 1.1;
  }
  .menu__link[aria-current] { color: var(--merk); }
  .menu__link--contact {
    display: inline-block;
    margin-top: 1.25rem;
    padding: .7rem 1.6rem .85rem;
    border-radius: 99rem;
    background: var(--merk);
    color: var(--inkt);
  }
  .menu__link--contact[aria-current] { color: var(--inkt); }
}

@media (min-width: 56rem) {
  .menuknop { display: none; }

  .menu__lijst { display: flex; align-items: center; gap: clamp(1.25rem, 2.4vw, 2.25rem); }
  .menu__link {
    display: block;
    padding-block: .5rem;
    font-weight: 600;
    text-decoration: underline 2px transparent;
    text-underline-offset: .45em;
    transition: color .2s, text-decoration-color .2s;
  }
  .menu__link:hover { color: var(--merk); }
  .menu__link[aria-current] { color: var(--merk); text-decoration-color: currentColor; }

  .menu__link--contact {
    padding: .5rem 1.3rem;
    border-radius: 99rem;
    background: var(--merk);
    color: var(--inkt);
    text-decoration: none;
    transition: background-color .2s;
  }
  .menu__link--contact:hover,
  .menu__link--contact[aria-current] { background: var(--wit); color: var(--inkt); }
}
</style>
