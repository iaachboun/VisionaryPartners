<template>
  <section id="contact" class="contact" aria-labelledby="contact-kop">
    <div class="wrap contact__rij">
      <div>
        <h2 id="contact-kop" class="kop-l">Vertel ons wat je wilt maken.</h2>
        <p class="intro contact__intro">Een website, webshop of app: schrijf kort wat je zoekt, dan nemen we contact met je op.</p>
      </div>

      <form class="formulier" :aria-busy="status === 'bezig' ? 'true' : 'false'" @submit.prevent="sendEmail">
        <div class="veld">
          <label for="contact-naam">Naam</label>
          <input id="contact-naam" v-model="from_name" type="text" name="name" autocomplete="name"
                 :readonly="status === 'bezig'" required>
        </div>
        <div class="veld">
          <label for="contact-email">E-mailadres</label>
          <input id="contact-email" v-model="from_email" type="email" name="email" autocomplete="email"
                 :readonly="status === 'bezig'" required>
        </div>
        <div class="veld">
          <label for="contact-bericht">Je bericht</label>
          <textarea id="contact-bericht" v-model="message" name="message" rows="5"
                    :readonly="status === 'bezig'" required></textarea>
        </div>

        <button ref="knop" class="knop formulier__knop" type="submit" :disabled="status === 'bezig'">
          {{ status === 'bezig' ? 'Bezig met versturen' : 'Verstuur bericht' }}
        </button>

        <!-- Beide vakken staan altijd in de pagina, zodat een schermlezer de wijziging voorleest. -->
        <div>
          <div role="status">
            <p v-if="status === 'gelukt'" class="melding melding--gelukt">Je bericht is verzonden.</p>
          </div>
          <div role="alert">
            <p v-if="status === 'mislukt'" class="melding melding--mislukt">
              Je bericht is niet verzonden. Controleer je internetverbinding en probeer het opnieuw. Wat je hebt ingevuld, staat er nog.
            </p>
          </div>
        </div>
      </form>
    </div>
  </section>
</template>

<script>
import emailjs from 'emailjs-com';

export default {
  name: 'Contact',
  data() {
    return {
      from_name: '',
      from_email: '',
      message: '',
      status: 'idle', // idle, bezig, gelukt, mislukt
    };
  },
  mounted() {
    emailjs.init('lPe5fhuJ_5xIRTlfq');
  },
  methods: {
    async sendEmail() {
      if (this.status === 'bezig') return;
      this.status = 'bezig';

      const templateParams = {
        from_name: this.from_name,
        from_email: this.from_email,
        message: this.message,
      };

      try {
        await emailjs.send('service_i59zk1u', 'template_3un7cuk', templateParams);
        this.resetForm();
        this.status = 'gelukt';
      } catch (fout) {
        this.status = 'mislukt';
      }

      // Een uitgeschakelde knop raakt de focus kwijt; geef die terug als de bezoeker niet verder is gegaan.
      await this.$nextTick();
      if (document.activeElement === document.body && this.$refs.knop) {
        this.$refs.knop.focus({preventScroll: true});
      }
    },
    resetForm() {
      this.from_name = '';
      this.from_email = '';
      this.message = '';
    },
  },
};
</script>

<style scoped>
.contact { padding-block: var(--sectie); background: var(--zwart); }

.contact__rij {
  position: relative;
  z-index: 1; /* boven de gloed die vanuit de footer omhoog komt */
  display: grid;
  gap: 3rem clamp(3rem, 8vw, 8rem);
}
@media (min-width: 56rem) {
  .contact__rij { grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr); }
}

.contact__intro { margin-top: 1.5rem; max-width: 26em; color: var(--grijs); }

.formulier { display: grid; gap: 1.75rem; }

.veld { display: grid; gap: .5rem; }
.veld label { font-weight: 600; }
.veld input,
.veld textarea {
  width: 100%;
  padding: .85rem 1rem;
  border: 2px solid rgba(255, 255, 255, .6);
  border-radius: .5rem;
  background: var(--zwart);
  color: var(--wit);
  font-size: 1.125rem;
}
.veld textarea { display: block; min-height: 9rem; resize: vertical; }
.veld input:hover,
.veld textarea:hover { border-color: var(--wit); }
.veld input:focus-visible,
.veld textarea:focus-visible { border-color: var(--accent); outline: 2px solid var(--accent); outline-offset: 0; }
.veld [readonly] { opacity: .7; }

.formulier__knop { justify-self: start; min-width: 14rem; }
.formulier__knop:disabled { border-color: var(--wit); background: var(--zwart); color: var(--wit); cursor: progress; }

.melding { max-width: 34em; padding: 1rem 1.25rem; border-radius: .5rem; font-weight: 600; }
.melding--gelukt { background: var(--accent); color: var(--inkt); }
.melding--mislukt { background: var(--wit); color: #a30d0d; }
</style>
