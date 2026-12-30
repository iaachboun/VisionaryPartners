<template>
  <Header/>
  <main>
    <div class="boven">
      <Hero/>
      <Waarom/>
      <Pakketten/>
    </div>
    <Voordelen/>
    <Projects/>
    <Studio/>
    <div class="onder">
      <VolgendeStap/>
      <Contact/>
    </div>
  </main>
  <Footer/>
</template>

<script setup>
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Waarom from '@/components/Waarom';
import Pakketten from '@/components/Pakketten';
import Voordelen from '@/components/Voordelen';
import Projects from '@/components/Projects';
import Studio from '@/components/Studio';
import VolgendeStap from '@/components/VolgendeStap';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
</script>

<style>
.boven, .onder { position: relative; overflow: hidden; }
/* Dezelfde gloed als op de oorspronkelijke site. */
.boven { background: radial-gradient(circle at 104% 46%, #18c729, #0b5c13 32%, #000 68%); }
.onder { background: radial-gradient(ellipse 95% 62% at 62% 104%, #18c729, #0b5c13 45%, #000 100%); }
@media (max-width: 56rem) {
  .boven { background: radial-gradient(ellipse 130% 45% at 110% 50%, #128f1e, #0a4d10 45%, #000 100%); }
}
</style>
