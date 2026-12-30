<template>
  <Header basis="/"/>
  <main>
    <div class="boven">
      <section id="top" class="opening">
        <p class="naam opening__naam" aria-hidden="true">Visionary Partners</p>
        <span class="ring opening__ring" aria-hidden="true"></span>
        <div class="wrap opening__tekst">
          <h1 class="kop-xl"><span class="groen">Website</span> laten maken in Utrecht</h1>
          <p class="intro">
            Visionary Partners bouwt websites, webshops en apps voor bedrijven in Utrecht en omgeving.
            Op maat, snel op elke telefoon en binnen twee weken online.
          </p>
          <div class="knoppen">
            <a class="knop" href="#contact">Vraag een voorstel aan</a>
            <a class="knop knop--lijn" href="#werk">Bekijk werk uit Utrecht</a>
          </div>
        </div>
      </section>

      <section class="aanbod" aria-labelledby="aanbod-kop">
        <div class="wrap">
          <h2 id="aanbod-kop" class="kop-l"><span class="groen">Wat</span> we voor je bouwen</h2>
          <ul class="kaarten">
            <li v-for="dienst in diensten" :key="dienst.naam" class="kaart">
              <h3 class="kop-m">{{ dienst.naam }}</h3>
              <p>{{ dienst.tekst }}</p>
            </li>
          </ul>
          <a class="link" href="/#pakketten">Bekijk wat er in elk pakket zit</a>
        </div>
      </section>
    </div>

    <section id="werk" class="werk" aria-labelledby="werk-kop">
      <span class="ring werk__ring" aria-hidden="true"></span>
      <div class="wrap werk__rij">
        <a class="werk__beeld" href="https://carcleaningdeadmiraal.nl/" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">
          <img :src="carcleaning" alt="" width="1280" height="800">
        </a>
        <div>
          <h2 id="werk-kop" class="kop-l">Gemaakt voor een bedrijf <span class="groen">in Utrecht</span></h2>
          <p class="intro">
            Car Cleaning de Admiraal doet auto detailing in Utrecht. Op hun website bekijken klanten de
            behandelingen, de tarieven en eerder werk, en ze maken er meteen een afspraak.
          </p>
          <p class="werk__links">
            <a class="link" href="https://carcleaningdeadmiraal.nl/" target="_blank" rel="noopener">Bekijk carcleaningdeadmiraal.nl<span class="verborgen"> (opent in een nieuw tabblad)</span></a>
            <a class="link" href="/#projecten">Bekijk al onze projecten</a>
          </p>
        </div>
      </div>
    </section>

    <section class="stappen" aria-labelledby="stappen-kop">
      <div class="wrap">
        <h2 id="stappen-kop" class="kop-l">Van eerste bericht tot <span class="groen">livegang</span></h2>
        <ol class="stappen__lijst">
          <li v-for="stap in stappen" :key="stap.naam">
            <h3 class="kop-m">{{ stap.naam }}</h3>
            <p>{{ stap.tekst }}</p>
          </li>
        </ol>
      </div>
    </section>

    <section class="vragen" aria-labelledby="vragen-kop">
      <div class="wrap vragen__rij">
        <h2 id="vragen-kop" class="kop-l"><span class="groen">Veelgestelde</span> vragen</h2>
        <dl>
          <div v-for="v in vragen" :key="v.vraag" class="vraag">
            <dt class="kop-m">{{ v.vraag }}</dt>
            <dd>{{ v.antwoord }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <div class="onder"><Contact/></div>
  </main>
  <Footer basis="/"/>
</template>

<script>
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Contact from '@/components/Contact';
import carcleaning from '@/assets/img/projecten/carcleaning.webp';

export default {
  name: 'Utrecht',
  components: {Header, Footer, Contact},
  created() {
    this.carcleaning = carcleaning;
    this.diensten = [
      {
        naam: 'Website',
        tekst: 'Laat zien wat je doet en word gevonden. Met zakelijke mail, een ontwerp dat op elke telefoon werkt en een technische basis die Google goed kan lezen.',
      },
      {
        naam: 'Webshop',
        tekst: 'Verkoop je producten online. Je beheert je aanbod zelf in een adminpaneel, ziet je statistieken en koppelt je bezorgdienst.',
      },
      {
        naam: 'App',
        tekst: 'Een app op maat voor je klanten of je team, in de App Store en de Play Store.',
      },
      {
        naam: 'Hosting en onderhoud',
        tekst: 'Wij houden je site veilig en snel, met een SSL-certificaat, updates en maandelijkse back-ups. Ook als je site er al staat.',
      },
    ];
    this.stappen = [
      {naam: 'Je vertelt wat je zoekt', tekst: 'Stuur een kort bericht. We nemen contact op, luisteren naar je wensen en denken mee.'},
      {naam: 'Je krijgt een voorstel', tekst: 'Daarin staat wat we bouwen, wat het kost en wanneer het klaar is.'},
      {naam: 'Wij ontwerpen en bouwen', tekst: 'Onze programmeurs hebben minstens acht jaar ervaring. Domeinnaam, hosting en certificaten regelen wij.'},
      {naam: 'Je site gaat live', tekst: 'Je past daarna zelf je teksten aan in het CMS. Voor hulp zijn we 24/7 bereikbaar.'},
    ];
    this.vragen = [
      {
        vraag: 'Wat kost een website laten maken in Utrecht?',
        antwoord: 'Dat hangt af van het aantal pagina’s, het ontwerp en wat de site moet kunnen, zoals afspraken plannen of producten verkopen. Je krijgt vooraf een voorstel met de prijs, zodat je weet waar je aan toe bent.',
      },
      {
        vraag: 'Hoe snel staat mijn website online?',
        antwoord: 'Binnen twee weken. Voor een uitgebreide webshop of app spreken we samen een datum af.',
      },
      {
        vraag: 'Kan ik mijn website zelf aanpassen?',
        antwoord: 'Ja. Met het CMS verander je op elk moment zelf je teksten.',
      },
      {
        vraag: 'Kom ik met mijn website in Google?',
        antwoord: 'We bouwen je site zo dat Google hem goed kan lezen: snel, geschikt voor mobiel en met duidelijke teksten. Een vaste plek in Google kan niemand beloven, wij ook niet.',
      },
      {
        vraag: 'Kunnen jullie mijn bestaande website verbeteren?',
        antwoord: 'Ja. We kunnen je site vernieuwen, sneller maken of de hosting en het onderhoud overnemen.',
      },
      {
        vraag: 'Werken jullie alleen in Utrecht?',
        antwoord: 'Nee. We werken ook voor bedrijven buiten Utrecht en omgeving.',
      },
    ];
  },
};
</script>

<style scoped>
/* Dezelfde gloed als op de homepage. */
.boven, .onder { position: relative; overflow: hidden; }
.boven { background: radial-gradient(circle at 104% 40%, #18c729, #0b5c13 32%, #000 68%); }
.onder { background: radial-gradient(ellipse 95% 62% at 62% 104%, #18c729, #0b5c13 45%, #000 100%); }

.opening { position: relative; padding: clamp(9rem, 15vw, 14rem) 0 clamp(5rem, 9vw, 8rem); }
.opening__tekst { position: relative; z-index: 1; }
.opening .kop-xl { max-width: 11em; }
.opening .intro { margin-top: 1.75rem; }
.opening__naam { bottom: 0; left: 50%; transform: translateX(-50%); }
.opening__ring { top: 16%; right: -9rem; width: 34rem; }
.knoppen { display: flex; flex-wrap: wrap; gap: .75rem; margin-top: 2.25rem; }

.aanbod { position: relative; padding-block: clamp(3rem, 6vw, 5rem) var(--sectie); }
.kaarten { display: grid; gap: 1.25rem; margin-top: clamp(2.5rem, 4vw, 3.5rem); }
.kaart { padding: 1.75rem; border: 1px solid rgba(24, 199, 41, .35); border-radius: 1.5rem; background: #000; }
.kaart p { margin-top: .8rem; color: var(--grijs); }

.link { display: inline-block; font-weight: 700; text-underline-offset: .3em; text-decoration-thickness: 2px; }
.aanbod .link { margin-top: 2rem; }
.werk .link { color: var(--groen); }
.link:hover, .werk .link:hover { color: #fff; text-decoration-thickness: 3px; }

.werk { position: relative; overflow: hidden; padding-block: var(--sectie); }
.werk__ring { top: 50%; left: 0; width: 40rem; transform: translate(-50%, -50%); }
.werk__rij { position: relative; z-index: 1; display: grid; gap: 2.5rem clamp(2.5rem, 6vw, 6rem); align-items: center; }
.werk__beeld { display: block; overflow: hidden; border-radius: 1rem; box-shadow: 0 0 0 1px rgba(255, 255, 255, .14); }
.werk__beeld img { width: 100%; height: auto; }
.werk .intro { margin-top: 1.25rem; }
.werk__links { display: flex; flex-wrap: wrap; gap: .5rem 2rem; margin-top: 1.5rem; }

.stappen { padding-block: clamp(3rem, 6vw, 5rem); }
.stappen__lijst { display: grid; gap: 2.5rem; margin-top: clamp(2.5rem, 5vw, 4rem); counter-reset: stap; }
.stappen__lijst li { counter-increment: stap; }
.stappen__lijst li::before {
  content: counter(stap);
  display: grid; place-items: center;
  width: 3.25rem; height: 3.25rem; margin-bottom: 1.25rem;
  border: 2px solid var(--ring); border-radius: 50%;
  box-shadow: 0 0 14px rgba(0, 221, 22, .5), inset 0 0 14px rgba(0, 221, 22, .3);
  font: 700 1.25rem/1 var(--kop);
}
.stappen__lijst p { margin-top: .7rem; max-width: 30em; color: var(--grijs); }

.vragen { padding-block: var(--sectie); }
.vragen__rij { display: grid; gap: 2.5rem; }
.vragen dl { margin: 0; }
.vraag { padding-block: 1.75rem; border-top: 1px solid var(--lijn); }
.vraag dd { margin: .7rem 0 0; max-width: 38em; color: var(--grijs); }

@media (max-width: 55.99rem) {
  .boven { background: radial-gradient(ellipse 130% 45% at 110% 50%, #128f1e, #0a4d10 45%, #000 100%); }
  /* Op een telefoon blijft de cirkel achter het beeld, zodat hij niet door de tekst loopt. */
  .opening__ring { display: none; }
  .werk__ring { top: calc(var(--sectie) + 28vw); width: 68vw; }
}
@media (min-width: 40rem) {
  .kaarten, .stappen__lijst { grid-template-columns: 1fr 1fr; }
}
@media (min-width: 56rem) {
  .werk__rij { grid-template-columns: 1.25fr 1fr; }
}
@media (min-width: 75rem) {
  .kaarten { grid-template-columns: repeat(4, 1fr); }
  .stappen__lijst { grid-template-columns: repeat(4, 1fr); gap: 2rem; }
  .vragen__rij { grid-template-columns: 5fr 7fr; }
}
</style>
