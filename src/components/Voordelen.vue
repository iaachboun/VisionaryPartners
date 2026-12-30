<template>
  <section id="diensten" class="voordelen">
    <div class="wrap">
      <h2 class="kop-l">Zo maken we jouw website uniek<span class="punt">.</span></h2>

      <div class="cms">
        <div>
          <h3 class="groot">CMS-systeem</h3>
          <p class="intro">
            Je past zelf je teksten aan, op elk moment. Zo houd je de volledige controle
            over wat er op je website staat.
          </p>
          <label for="cms-titel">Probeer het: verander de titel</label>
          <input id="cms-titel" v-model="titel" type="text" maxlength="40" autocomplete="off">
        </div>
        <Browservenster adres="Jouw website">
          <div class="pagina">
            <p class="titel">{{ titel.trim() || 'Jouw titel' }}</p>
            <span class="balk"></span>
            <span class="balk balk--kort"></span>
          </div>
        </Browservenster>
      </div>

      <div class="twee">
        <div>
          <h3 class="groot">Maatwerk</h3>
          <p class="intro">
            Jouw bedrijf is uniek, dus je website ook. We maken samen met jou een online
            product dat past bij wie je bent.
          </p>
        </div>
        <div>
          <h3 class="groot">SEO-optimalisatie</h3>
          <p class="intro">
            Onze SEO-experts werken aan een hogere plek in Google. Zo word je beter
            zichtbaar en bereik je meer mogelijke klanten.
          </p>
        </div>
      </div>

      <div class="drie">
        <div>
          <h3 class="kop-m">Gezamenlijke ideeën</h3>
          <p>We luisteren naar je eisen en wensen, denken mee over je website of app en vullen aan met onze ervaring.</p>
        </div>
        <div>
          <h3 class="kop-m">Website-onderhoud</h3>
          <p>Je site draait in onze beveiligde cloudomgeving, met 99,9% uptime en altijd de nieuwste versies en beveiligingsupdates.</p>
        </div>
        <div>
          <h3 class="kop-m">Punctuele oplevering</h3>
          <p>Je website is klaar op het afgesproken moment. Certificaten, domeinnaam en hosting regelen wij vooraf.</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import Browservenster from '@/components/Browservenster';

export default {
  name: "Voordelen",
  components: { Browservenster },
  data() {
    return { titel: "Nieuw in onze winkel" }
  }
}
</script>

<style scoped>
.voordelen { background: var(--diep); padding-block: var(--sectie); }
.kop-l { max-width: 13em; }

.groot {
  font-family: var(--kop); font-weight: 700; letter-spacing: -.02em;
  font-size: clamp(1.6rem, 2.5vw, 2.2rem); line-height: 1.15;
}
.groot + .intro { margin-top: 1rem; }

.cms { display: grid; gap: 2.5rem; margin-top: clamp(3rem, 6vw, 5.5rem); }
.cms > * { min-width: 0; }
label { display: block; margin-top: 2rem; font-weight: 600; }
input {
  width: 100%; max-width: 30rem; min-height: 3.5rem; margin-top: .5rem; padding: .5rem 1rem;
  background: var(--zwart); border: 2px solid var(--grijs); border-radius: .5rem; color: #fff; font-size: 1.125rem;
}
input:focus-visible { border-color: var(--merk); }

.pagina {
  display: flex; flex-direction: column; justify-content: flex-end;
  min-height: clamp(16rem, 28vw, 25rem);
  padding: clamp(1.5rem, 3vw, 2.75rem);
  background: var(--papier); color: var(--inkt);
}
.titel {
  margin-bottom: 1.5rem;
  font-family: var(--kop); font-weight: 700; letter-spacing: -.02em;
  font-size: clamp(1.8rem, 3.2vw, 3rem); line-height: 1.1; overflow-wrap: anywhere;
}
.balk { height: .6rem; background: #cfd2cd; }
.balk--kort { width: 62%; margin-top: .6rem; }

.twee, .drie { display: grid; gap: 2.5rem; }
.twee { margin-top: clamp(3.5rem, 7vw, 6.5rem); }
.drie {
  margin-top: clamp(3rem, 6vw, 5rem); padding-top: clamp(2rem, 3vw, 2.75rem);
  border-top: 1px solid var(--lijn);
}
.drie p { margin-top: .6rem; max-width: 34em; color: var(--grijs); }

@media (min-width: 48rem) {
  .cms { grid-template-columns: 1fr 1fr; gap: clamp(2rem, 6vw, 6rem); align-items: center; }
  .twee { grid-template-columns: 1fr 1fr; gap: clamp(2rem, 6vw, 6rem); }
  .drie { grid-template-columns: repeat(3, 1fr); gap: clamp(1.5rem, 4vw, 4rem); }
}
</style>
