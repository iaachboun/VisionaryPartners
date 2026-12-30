// Vult de gebouwde HTML-bestanden met de tekst van de pagina. In de browser neemt Vue die HTML over.
const fs = require('fs');
const path = require('path');

const dist = path.join(__dirname, '../dist');
const {paginas} = require('../node_modules/.cache/vooraf/vooraf.js');
const LEEG = '<div id="app"></div>';

(async () => {
  for (const [bestand, maak] of Object.entries(paginas)) {
    const pad = path.join(dist, bestand);
    const html = fs.readFileSync(pad, 'utf8');
    if (!html.includes(LEEG)) throw new Error(`Geen lege app gevonden in ${bestand}`);
    const inhoud = await maak();
    if (!inhoud.includes('<h1')) throw new Error(`Geen h1 in ${bestand}`);
    fs.writeFileSync(pad, html.replace(LEEG, () => `<div id="app">${inhoud}</div>`));
    console.log(`${bestand}: ${Math.round(inhoud.length / 1024)} kB tekst en opmaak`);
  }
})().catch((fout) => {
  console.error(fout);
  process.exit(1);
});
