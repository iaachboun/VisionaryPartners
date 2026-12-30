<template>
  <section class="stap" aria-labelledby="stap-kop">
    <div class="wrap">
      <div class="stap__vlak">
        <span class="ring stap__ring" aria-hidden="true"></span>
        <div class="stap__tekst">
          <h2 id="stap-kop" class="kop-l">Klaar voor de volgende stap?</h2>
          <p class="intro">Kies Visionary Partners voor een website die goed werkt, er goed uitziet en past bij wat jij wilt bereiken.</p>
        </div>
        <a class="knop stap__knop" href="#contact">Stuur ons een bericht</a>
      </div>
    </div>
  </section>
</template>

<script>
export default {name: 'VolgendeStap'};
</script>

<style scoped>
.stap { position: relative; padding-block: 3rem clamp(3rem, 6vw, 5rem); }
.stap__vlak {
  position: relative;
  overflow: hidden;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 2rem 3rem;
  padding: clamp(2rem, 5vw, 4.5rem);
  border-radius: 1.5rem;
  background: linear-gradient(100deg, #18c729, #0c7d18);
  color: #000;
}
.stap__ring { right: -9rem; top: 50%; width: 32rem; transform: translateY(-50%); border-color: rgba(0, 0, 0, .35); box-shadow: none; }
.stap__tekst { position: relative; flex: 1 1 24rem; max-width: 38rem; }
.intro { margin-top: 1rem; font-weight: 500; }
.stap__knop { position: relative; min-height: 4rem; padding-inline: 2.2rem; border-color: #000; background: #000; color: #fff; font-size: 1.1rem; }
.stap__knop:hover { background: #fff; border-color: #fff; color: #000; }
</style>
