<template>
  <div class="site">
    <div class="page">
      <!-- Kop -->
      <header class="top">
        <button type="button" class="logo" aria-label="Kraanvogel Loodgieters, naar boven" @click="naar('.top')">
          <LogoMark class="logo-mark" />
          <span class="logo-word">Kraanvogel<small>loodgieters</small></span>
        </button>
        <nav class="nav" aria-label="Hoofdmenu">
          <button type="button" @click="naar('.hulp')">Nu hulp</button>
          <button type="button" @click="naar('.klussen')">Klussen en prijzen</button>
          <button type="button" @click="naar('.badkamer')">Badkamers</button>
        </nav>
        <button type="button" class="btn btn-ink top-cta" @click="naar('.contact')">Monteur aanvragen</button>
      </header>

      <!-- Hero -->
      <section class="hero">
        <div class="hero-text">
          <h2>Kraan dicht, wij komen eraan.</h2>
          <p>
            Lekkage, verstopping of een koude cv in Amersfoort? Wijs aan wat er mis is.
            Je leest meteen wat je zelf kunt doen en wat het ongeveer kost.
          </p>
          <div class="hero-acties">
            <button type="button" class="btn btn-rood" @click="naar('.hulp')">Kies wat er mis is</button>
            <span>Spoeddienst dag en nacht, ook op zondag</span>
          </div>
        </div>

        <div class="grond" aria-hidden="true"></div>
        <div class="buis h hero-buis" aria-hidden="true"></div>
        <div class="bocht rb hero-bocht" aria-hidden="true"></div>

        <div class="huis">
          <svg viewBox="0 0 840 820" aria-hidden="true" focusable="false">
            <defs>
              <pattern id="kv-tegel" width="20" height="20" patternUnits="userSpaceOnUse">
                <rect width="20" height="20" fill="#F0AFA9" />
                <path d="M0 .75h20M.75 0v20" stroke="#F8D0CB" stroke-width="1.5" />
              </pattern>
              <pattern id="kv-tegel2" width="16" height="16" patternUnits="userSpaceOnUse">
                <rect width="16" height="16" fill="#FBF4DC" />
                <path d="M0 .5h16M.5 0v16" stroke="#E2CF97" stroke-width="1" />
              </pattern>
              <pattern id="kv-dak" width="26" height="16" patternUnits="userSpaceOnUse">
                <rect width="26" height="16" fill="#2C5148" />
                <path d="M0 0h26v5c0 6-6 9-13 9S0 11 0 5z" fill="#3E6A5F" />
              </pattern>
              <clipPath id="kv-zolder"><path d="M104 290 400 84 696 290z" /></clipPath>
              <clipPath id="kv-raam"><rect x="478" y="336" width="92" height="74" /></clipPath>
            </defs>

            <!-- struiken achter -->
            <path d="M700 702c-6-60 20-96 52-92 14-34 58-30 66 4 28 6 40 40 34 88z" fill="#7FAF92" />
            <path d="M742 702c0-40 22-62 48-56 26-10 54 14 52 56z" fill="#5F9379" />

            <!-- bus -->
            <g>
              <g transform="translate(-262 556)">
                <ellipse cx="136" cy="145" rx="146" ry="5" fill="#8DB59C" />
                <Buis d="M30 8H176" :w="7" /><Buis d="M22 16H170" :w="7" />
                <path d="M44 4v18M150 4v18" stroke="#15302C" stroke-width="5" />
                <path d="M6 32q0-10 10-10h152q14 0 22 10l30 40 34 9q12 4 12 16v28q0 7-7 7H12q-6 0-6-7z" fill="#F2BE3E" />
                <path d="M6 100h260v25q0 7-7 7H12q-6 0-6-7z" fill="#DDA524" />
                <path d="M160 32h10q7 0 12 6l24 34h-46z" fill="#24473F" /><path d="M166 32h8l18 40h-16z" fill="#3E6A5F" />
                <path d="M152 30v100M212 82v46" stroke="#B9851A" stroke-width="2" />
                <rect x="160" y="84" width="14" height="4" rx="2" fill="#15302C" />
                <path d="M254 86q12 3 12 12h-14z" fill="#FFF7DC" /><path d="M4 92h8v16H4z" fill="#C92A1E" />
                <circle v-for="x in [56, 208]" :key="'w' + x" :cx="x" cy="128" r="25" fill="#C58F1C" />
                <g v-for="x in [56, 208]" :key="x"><circle :cx="x" cy="128" r="19" fill="#15302C" /><circle :cx="x" cy="128" r="9" fill="#CBD6D0" /><circle :cx="x" cy="128" r="3" fill="#15302C" /></g>
                <LogoMark x="14" y="36" width="46" height="46" />
                <text x="63" y="74" class="bus-tekst">Kraanvogel</text>
              </g>
            </g>

            <!-- schoorsteen, pijp, windwijzer -->
            <path d="M566 96h56v120h-56z" fill="#B96B5F" /><path d="M602 96h20v120h-20z" fill="#9C5147" />
            <path d="M566 116h56M566 136h56M566 156h56M580 96v20M604 116v20M584 136v20" stroke="#D9968B" stroke-width="2" />
            <path d="M560 84h68v14h-68z" fill="#FBFBF6" />
            <path d="M440 30h36v12h-36z" fill="#15302C" />
            <path d="M400 78V24M378 44h44" stroke="#15302C" stroke-width="4" /><circle cx="400" cy="44" r="5" fill="#C92A1E" />
            <LogoMark x="368" y="-38" width="66" height="66" />

            <!-- schil -->
            <path d="M88 290h624v412H88z" fill="#FBFBF6" />
            <path d="M694 290h18v412h-18z" fill="#DCE5DD" />
            <!-- zolder -->
            <path d="M104 290 400 84 696 290z" fill="#EFE3BE" />
            <g clip-path="url(#kv-zolder)">
              <path d="M400 84 696 290H560L400 130z" fill="#E0CF9C" />
              <path v-for="x in [170, 260, 350, 450, 540, 630]" :key="x" :d="`M${x} 80v220`" stroke="#D9C68E" stroke-width="7" />
              <path d="M220 212h360" stroke="#C9A96A" stroke-width="10" /><path d="M220 216h360" stroke="#A98746" stroke-width="3" />
              <!-- dozen, koffer -->
              <path d="M232 250h58v40h-58z" fill="#C99660" /><path d="M232 250h58v9h-58z" fill="#B07E49" /><path d="M255 250h12v16h-12z" fill="#EAD3A6" />
              <path d="M240 224h42v26h-42z" fill="#DBAE79" /><path d="M257 224h8v12h-8z" fill="#F4E4C0" />
              <path d="M300 256q0-6 6-6h44q6 0 6 6v34h-56z" fill="#7C5C9A" /><path d="M318 250v-7h20v7" fill="none" stroke="#4C3664" stroke-width="4" /><path d="M310 250v40M346 250v40" stroke="#5E437B" stroke-width="4" />
              <!-- bol aan kabel -->
              <path d="M372 216v14" stroke="#15302C" stroke-width="2" /><circle cx="372" cy="237" r="8" fill="#FFF3B8" /><circle cx="372" cy="237" r="22" fill="#FFF3B8" opacity=".35" />
              <path d="M556 290v-30h70v30z" fill="#6FA698" /><path d="M556 260h70v8h-70z" fill="#52877A" /><path d="M566 260q-2-18 12-18t10 18M590 260q0-24 18-16 10 6 6 16" fill="#F2BE3E" />
            </g>
            <!-- dak -->
            <path d="M400 52 54 294h40L400 82l306 212h40z" fill="url(#kv-dak)" />
            <path d="M94 294 400 82l306 212h-10L400 91 104 294z" fill="#FBFBF6" />
            <path d="M400 46 392 60q8-6 16 0z" fill="#15302C" />
            <path d="M48 290h52v10H48zM700 290h52v10h-52z" fill="#FBFBF6" />

            <!-- cv-ketel -->
            <path d="M448 42h20v126h-20z" fill="#DDE4DF" /><path d="M460 42h8v126h-8z" fill="#B7C4BD" />
            <rect x="420" y="164" width="78" height="92" rx="7" fill="#FFF" /><path d="M484 164h7q7 0 7 7v78q0 7-7 7h-7z" fill="#D5DED8" />
            <path d="M420 228h78" stroke="#D5DED8" stroke-width="2" /><rect x="430" y="236" width="30" height="11" rx="2" fill="#15302C" /><circle cx="472" cy="241.5" r="5" fill="#C92A1E" />
            <path d="M450 192c8 10 12 15 12 21a12 12 0 0 1-24 0c0-6 4-11 12-21z" transform="translate(9 -14)" fill="#F2BE3E" />

            <!-- badkamer -->
            <path d="M108 302h296v184H108z" fill="url(#kv-tegel)" /><path d="M108 302h296v14H108z" fill="#D98E88" opacity=".45" /><path d="M108 476h296v10H108z" fill="#A85C5A" />
            <rect x="126" y="334" width="46" height="62" rx="23" fill="#FBFBF6" /><rect x="131" y="339" width="36" height="52" rx="18" fill="#CFE4DD" /><path d="M137 372l22-26M143 380l20-23" stroke="#FFF" stroke-width="3" stroke-linecap="round" />
            <path d="M118 416h64q0 24-22 26h-20q-22-2-22-26z" fill="#FFF" /><path d="M142 440h16l3 38h-22z" fill="#E6ECE8" /><path d="M150 416v-10q0-7 9-7" fill="none" stroke="#8B9C95" stroke-width="5" />
            <!-- wc -->
            <path d="M196 392h36v32h-36z" fill="#FFF" /><path d="M193 386h42v8h-42z" fill="#DDE4DF" /><path d="M198 424h48q0 24-22 32l3 22h-24l-3-24q-4-14-2-30z" fill="#FFF" /><path d="M196 422h54q3 0 3 3t-3 3h-54z" fill="#C9D3CD" /><path d="M224 456l3 22h-8l-3-20z" fill="#DDE4DF" />
            <!-- bad -->
            <path d="M388 340h-40q-14 0-14 14v6" fill="none" stroke="#8B9C95" stroke-width="5" /><path d="M322 360h24l5 8h-34z" fill="#5E716A" />
            <g stroke="#FFF" stroke-width="2.5" stroke-linecap="round" opacity=".9"><path v-for="i in 5" :key="i" :d="`M${316 + i * 6} 374l${(i - 3) * 2} 44`" stroke-dasharray="9 7" /></g>
            <path d="M262 424h136q-2 44-30 46h-74q-28-2-32-46z" fill="#FFF" /><path d="M350 470h18q28-2 30-46h-14q-4 40-34 46z" fill="#DDE4DF" /><path d="M256 418h146v8H256z" fill="#F4F6F3" /><path d="M284 470l-6 8M374 470l6 8" stroke="#B9851A" stroke-width="6" stroke-linecap="round" />
            <path d="M270 420q6-14 18-8 6-12 18-4 12-6 16 6 10-2 10 6z" fill="#FFF" />

            <!-- slaapkamer -->
            <path d="M416 302h278v184H416z" fill="#CDC5E6" /><path d="M416 302h278v12H416z" fill="#A99FCB" opacity=".6" /><path d="M416 474h278v12H416z" fill="#9C6B3F" />
            <rect x="472" y="330" width="104" height="86" fill="#FBFBF6" /><g clip-path="url(#kv-raam)"><path d="M478 336h92v74h-92z" fill="#F9DFA0" /><path d="M478 390q20-22 44-10t48-12v42h-92z" fill="#7FAF92" /><circle cx="548" cy="356" r="10" fill="#FFF7DC" /></g><path d="M524 336v74" stroke="#FBFBF6" stroke-width="5" />
            <path d="M462 324h124" stroke="#6C5D96" stroke-width="5" stroke-linecap="round" /><path d="M464 326h26q2 44-12 92h-14zM584 326h-22q-2 44 10 92h12z" fill="#8375B0" />
            <g><rect v-for="i in 8" :key="i" :x="474 + i * 11" y="430" width="9" height="40" rx="4" fill="#FBFBF6" /><path d="M480 438h92M480 462h92" stroke="#D5DED8" stroke-width="4" /></g>
            <path d="M596 440h92v34h-92z" fill="#7A4F2B" /><path d="M594 428q0-10 10-10h84v34h-94z" fill="#F2BE3E" /><path d="M594 438h94v14h-94z" fill="#DDA524" /><rect x="652" y="406" width="36" height="18" rx="7" fill="#FFF" /><path d="M596 474v6M684 474v6" stroke="#5B3A1D" stroke-width="7" />
            <rect x="620" y="338" width="52" height="42" fill="#15302C" /><rect x="625" y="343" width="42" height="32" fill="#CFE4DD" /><path d="M632 372q10-20 16-8t18-4v13h-34z" fill="#6FA698" /><circle cx="655" cy="352" r="4" fill="#C92A1E" />

            <!-- hal en meterkast -->
            <path d="M108 502h142v186H108z" fill="#76AC9D" /><path d="M108 502h142v12H108z" fill="#52877A" opacity=".7" /><path d="M108 678h142v10H108z" fill="#24473F" />
            <path d="M118 532h66v146h-66z" fill="#FBFBF6" /><path d="M124 538h54v140h-54z" fill="#33574E" /><path d="M184 532l18 10v132l-18 4z" fill="#DCE5DD" /><circle cx="197" cy="610" r="2.5" fill="#15302C" />
            <rect x="130" y="546" width="42" height="28" rx="3" fill="#DDE4DF" /><path v-for="i in 4" :key="'g' + i" :d="`M${128 + i * 9} 552v10`" stroke="#15302C" stroke-width="4" />
            <path d="M216 550h28" stroke="#24473F" stroke-width="4" /><path d="M222 552q-8 40-6 62h24q2-30-8-62z" fill="#C92A1E" /><path d="M232 552q10 30 8 62h-8z" fill="#9E1D13" />
            <path d="M222 678l6-46" stroke="#F2BE3E" stroke-width="6" stroke-linecap="round" />

            <!-- keuken -->
            <path d="M262 502h432v186H262z" fill="#F6D16B" /><path d="M262 502h432v12H262z" fill="#C99A2C" opacity=".5" />
            <path d="M400 560h294v70H400z" fill="url(#kv-tegel2)" /><path d="M262 678h432v10H262z" fill="#8A5A34" />
            <!-- tafel met pan -->
            <path d="M278 632h92v8h-92z" fill="#FBFBF6" /><path d="M286 640l-4 38M362 640l4 38" stroke="#FBFBF6" stroke-width="6" /><path d="M286 640l-2 18M362 640l2 18" stroke="#CDBE8C" stroke-width="6" />
            <path d="M304 608h40v18q0 6-6 6h-28q-6 0-6-6z" fill="#C92A1E" /><path d="M334 608h10v18q0 6-6 6h-6q2-10 2-24z" fill="#9E1D13" /><path d="M296 611h8M344 611h8" stroke="#15302C" stroke-width="5" stroke-linecap="round" /><path d="M304 606h40v5h-40z" fill="#E8F3F0" />
            <!-- lekvlek -->
            <path d="M290 502h72q-2 10-14 9-6 8-16 5-14 8-22-3-16 2-20-11z" fill="#8FC7C4" /><path d="M308 502h36q-4 8-18 7-14 1-18-7z" fill="#C9E8E4" />
            <g class="druppel"><path d="M324 522c4 6 6 9 6 12a6 6 0 0 1-12 0c0-3 2-6 6-12z" fill="#4E9C9B" /></g><path d="M324 566c4 6 6 9 6 12a6 6 0 0 1-12 0c0-3 2-6 6-12z" fill="#4E9C9B" />
            <!-- aanrecht -->
            <path d="M400 624h200v9H400z" fill="#FBFBF6" /><path d="M404 633h196v45H404z" fill="#24473F" /><path d="M412 638h72v40h-72z" fill="#15302C" /><path d="M492 638h48v36h-48zM546 638h48v36h-48z" fill="#3E6A5F" /><path d="M510 644h14M562 644h14" stroke="#F2BE3E" stroke-width="3" />
            <path d="M422 624h50v14q0 6-6 6h-38q-6 0-6-6z" fill="#C6D1CB" /><path d="M446 644v12q0 8 8 8t8-8 9-8h13" fill="none" stroke="#DDE4DF" stroke-width="6" />
            <path d="M438 624v-24q0-13 12-13t12 13v4" fill="none" stroke="#8B9C95" stroke-width="6" /><path d="M430 612h9" stroke="#C92A1E" stroke-width="5" stroke-linecap="round" />
            <path d="M500 612h34v12h-34z" fill="#F0AFA9" /><path d="M508 612l-3-18M516 612v-24M526 612l4-19" stroke="#9C6B3F" stroke-width="3" /><ellipse cx="516" cy="585" rx="4" ry="6" fill="#9C6B3F" />
            <!-- kookplaat en kap -->
            <path d="M604 622h58v56h-58z" fill="#FFF" /><path d="M610 642h46v28h-46z" fill="#15302C" /><path d="M614 646h38v12h-38z" fill="#F2BE3E" opacity=".7" /><circle v-for="i in 4" :key="'k' + i" :cx="604 + i * 11.5" cy="633" r="3" fill="#C92A1E" /><path d="M602 618h62v5h-62z" fill="#15302C" />
            <path d="M614 600h34v13q0 4-4 4h-26q-4 0-4-4z" fill="#7C5C9A" /><path d="M612 597h38v5h-38zM627 591h8v6h-8z" fill="#4C3664" />
            <path d="M622 502h22v34l20 18h-62l20-18z" fill="#DDE4DF" /><path d="M634 502h10v34l20 18h-22l-8-18z" fill="#B7C4BD" />
            <path d="M664 566h30v112h-30z" fill="#F0AFA9" /><path d="M664 606h30" stroke="#C97A74" stroke-width="3" /><path d="M671 584v14M671 614v18" stroke="#FBFBF6" stroke-width="4" stroke-linecap="round" />
            <!-- plank -->
            <g transform="translate(0 -20)"><path d="M490 560h90" stroke="#9C6B3F" stroke-width="6" /><path d="M498 540h14v17h-14zM516 534h12v23h-12z" fill="#FBFBF6" /><path d="M534 543h16v14h-16z" fill="#C92A1E" /><path d="M558 541q12 0 12 16h-14q-2-12 2-16z" fill="#6FA698" /></g>

            <!-- vloerranden -->
            <path d="M88 290h624v6H88zM88 486h624v5H88z" fill="#DCE5DD" />

            <!-- grond -->
            <path d="M0 702h840v118H0z" fill="#15302C" /><path d="M88 688h624v14H88z" fill="#FBFBF6" />
            <path d="M88 702h30v28H88zM682 702h30v28h-30z" fill="#DCE5DD" /><path d="M118 702h564v14H118z" fill="#0C211E" />
            <g fill="#24473F"><ellipse cx="300" cy="786" rx="22" ry="10" /><ellipse cx="342" cy="794" rx="12" ry="7" /><ellipse cx="560" cy="752" rx="16" ry="8" /><ellipse cx="60" cy="726" rx="14" ry="7" /><ellipse cx="780" cy="736" rx="24" ry="10" /><ellipse cx="450" cy="742" rx="9" ry="5" /></g>
            <path d="M598 792q10-12 20 0t20 0 18-2" fill="none" stroke="#F0AFA9" stroke-width="6" stroke-linecap="round" />
            <!-- riool -->
            <path d="M484 648h6v124h750M228 478v14h24v280h238" fill="none" stroke="#8B9C95" stroke-width="13" stroke-linejoin="round" /><path d="M484 645h9v124h747M231 478v11h24v280h232" fill="none" stroke="#B7C4BD" stroke-width="4" stroke-linejoin="round" />
            <path d="M480 730h20v10h-20zM242 730h20v10h-20zM640 762h12v20h-12z" fill="#8B9C95" />

            <!-- koper -->
            <Buis d="M0 762H140q12 0 12-12V520q0-10 10-10H396q12 0 12-12V284" :w="11" />
            <Buis d="M408 440V292q0-14 12-14h14v-22" :w="9" />
            <Buis d="M474 256v24q0 10 10 10h198q8 0 8 8v154q0 8-8 8H576" :w="7" />
            <Buis d="M408 340H388" :w="7" />
            <Buis d="M406 510v84q0 10 10 10h20" :w="7" />
            <path d="M142 676h20v12h-20zM398 474h20v10h-20z" fill="#8A4420" /><path d="M147 676h8v12h-8zM404 474h7v10h-7z" fill="#D98D55" />
            <!-- watermeter en hoofdkraan -->
            <circle cx="152" cy="598" r="16" fill="#FBFBF6" /><circle cx="152" cy="598" r="11" fill="#CFE4DD" /><path d="M152 598l6-6" stroke="#C92A1E" stroke-width="2.5" />
            <g transform="translate(152 646)"><circle r="16" fill="none" stroke="#C92A1E" stroke-width="7" /><path d="M-14 0h28M0-14v28" stroke="#C92A1E" stroke-width="5" /><circle r="5" fill="#FBFBF6" /></g>

            <!-- gevelplant links -->
            <path d="M66 702q-8-120 14-210" fill="none" stroke="#2C5148" stroke-width="4" /><g fill="#5F9379"><ellipse v-for="(b, i) in bladeren" :key="i" :cx="b[0]" :cy="b[1]" rx="13" ry="8" :transform="`rotate(${b[2]} ${b[0]} ${b[1]})`" /></g>
          </svg>

          <button v-for="p in problemen" :key="p.id" type="button" class="label" :class="'label-' + p.id" @click="kies(p.id, true)">{{ p.label }}</button>
        </div>
      </section>

      <!-- Hulp -->
      <section class="hulp">
        <div class="buis v hulp-buis" aria-hidden="true"></div>
        <div class="in hulp-kop">
          <h3>Wat is er aan de hand?</h3>
          <p>Draai de juiste kraan open. Dan weet je wat je doet tot de monteur er is.</p>
        </div>
        <div class="hulp-raster">
          <div class="kranen" role="tablist" aria-label="Kies je probleem" aria-orientation="vertical" @keydown="toets">
            <button
              v-for="p in problemen" :id="'kv-tab-' + p.id" :key="p.id" type="button" role="tab" class="kraan"
              :aria-selected="p.id === gekozen ? 'true' : 'false'" aria-controls="kv-paneel" :tabindex="p.id === gekozen ? 0 : -1"
              @click="kies(p.id)"
            >
              <svg viewBox="-30 -30 60 60" aria-hidden="true">
                <g class="wiel"><circle r="22" fill="none" stroke="currentColor" stroke-width="9" /><path d="M0-20V20M-17.3-10l34.6 20M-17.3 10l34.6-20" stroke="currentColor" stroke-width="6" /></g>
                <circle r="7" fill="#F7CFA6" /><circle r="3" fill="#8A4420" />
              </svg>
              <span>{{ p.vraag }}</span>
            </button>
          </div>

          <div id="kv-paneel" class="paneel" role="tabpanel" :aria-labelledby="'kv-tab-' + gekozen" tabindex="0">
            <div class="paneel-tekst">
              <h4>{{ actief.kop }}</h4>
              <ol>
                <li v-for="(s, i) in actief.stappen" :key="i">{{ s }}</li>
              </ol>
              <div class="prijs">
                <p class="prijs-bedrag" aria-live="polite">{{ prijs }}</p>
                <p>{{ actief.prijsuitleg }}</p>
                <label v-if="actief.van"><input v-model="avond" type="checkbox"> Het is avond of weekend</label>
              </div>
              <button type="button" class="btn btn-rood" @click="vraagAan">{{ actief.knop }}</button>
            </div>

            <div class="plaat" :class="'plaat-' + gekozen">
              <!-- hoofdkraan -->
              <svg v-if="gekozen === 'lek'" viewBox="0 0 400 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                <path d="M0 0h400v520H0z" fill="#76AC9D" />
                <path d="M0 0h400v36H0zM0 0h34v520H0zM366 0h34v520h-34z" fill="#52877A" /><path d="M34 36h332v14H34zM34 36h14v484H34z" fill="#3E6A5F" opacity=".55" />
                <Buis d="M200 0V520" :w="34" />
                <!-- meter -->
                <path d="M160 122h80v36h-80z" fill="#C28A2B" /><path d="M160 146h80v12h-80z" fill="#94651A" />
                <circle cx="200" cy="138" r="66" fill="#3F6B60" opacity=".45" transform="translate(8 10)" /><circle cx="200" cy="138" r="66" fill="#E2B04A" /><circle cx="200" cy="138" r="54" fill="#FBFBF6" /><path d="M162 100a54 54 0 0 1 76 0" fill="none" stroke="#DCE5DD" stroke-width="6" />
                <g fill="#15302C"><rect v-for="i in 5" :key="i" :x="150 + i * 15" y="112" width="12" height="18" rx="2" /></g><path d="M225 112h12v18h-12z" fill="#C92A1E" />
                <circle cx="200" cy="162" r="14" fill="#DCE5DD" /><path d="M200 162l8-8" stroke="#C92A1E" stroke-width="4" stroke-linecap="round" />
                <!-- afsluiter -->
                <path d="M172 268h56l10 26v92l-10 26h-56l-10-26v-92z" fill="#C28A2B" /><path d="M214 268h14l10 26v92l-10 26h-14z" fill="#94651A" /><path d="M172 268h10v144h-10l-10-26v-92z" fill="#E9C06A" />
                <path d="M164 256h72v16h-72zM164 408h72v16h-72z" fill="#E2B04A" /><path d="M214 256h22v16h-22zM214 408h22v16h-22z" fill="#94651A" />
                <g transform="translate(200 340)">
                  <circle r="78" fill="none" stroke="#2C5148" stroke-width="26" opacity=".45" transform="translate(9 12)" />
                  <circle r="78" fill="none" stroke="#A31F15" stroke-width="28" /><circle r="80" fill="none" stroke="#D8392B" stroke-width="18" />
                  <g stroke="#C92A1E" stroke-width="18"><path v-for="a in [0, 72, 144, 216, 288]" :key="a" d="M0 0V-70" :transform="`rotate(${a})`" /></g>
                  <path d="M-62-50A80 80 0 0 1-10-79" fill="none" stroke="#F28A7D" stroke-width="7" stroke-linecap="round" />
                  <circle r="23" fill="#E2B04A" /><circle r="12" fill="#94651A" /><circle r="8" fill="#E9C06A" />
                  <path d="M-88-84A122 122 0 0 1 88-84" fill="none" stroke="#FBFBF6" stroke-width="11" stroke-linecap="round" /><path d="M66-99 97-74 100-112z" fill="#FBFBF6" stroke="#FBFBF6" stroke-width="8" stroke-linejoin="round" />
                </g>
              </svg>

              <!-- sifon -->
              <svg v-else-if="gekozen === 'afvoer'" viewBox="0 0 400 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                <path d="M0 0h400v520H0z" fill="#F6D16B" /><path d="M0 96h400v380H0z" fill="#D9A93A" /><path d="M0 96h400v26H0z" fill="#B5841F" opacity=".6" /><path d="M0 470h400v50H0z" fill="#8A5A34" />
                <path d="M0 60h400v36H0z" fill="#FBFBF6" /><path d="M0 86h400v10H0z" fill="#DCE5DD" />
                <path d="M78 60h244v78q0 26-26 26H104q-26 0-26-26z" fill="#C6D1CB" /><path d="M280 60h42v78q0 26-26 26h-30q14-34 14-104z" fill="#A3B3AB" /><path d="M94 60h212v8H94z" fill="#8B9C95" />
                <path d="M112 72h176v12H112z" fill="#7DBDB9" />
                <path d="M124 60V12M124 24q0-60 60-60" fill="none" stroke="#8B9C95" stroke-width="20" />
                <path d="M170 164h60v20h-60z" fill="#5E716A" /><path d="M210 164h20v20h-20z" fill="#3E524B" />
                <path d="M200 184v96q0 44 40 44t40-44v-4q0-28 28-28h92" fill="none" stroke="#7C8F87" stroke-width="42" /><path d="M200 184v96q0 44 40 44t40-44v-4q0-28 28-28h92" fill="none" stroke="#EEF3EF" stroke-width="32" /><path d="M192 184v96q0 52 48 52" fill="none" stroke="#FFF" stroke-width="8" />
                <path d="M216 188v90q0 30 24 30t24-30" fill="none" stroke="#C6D1CB" stroke-width="7" />
                <g fill="#C92A1E"><path d="M172 214h56v26h-56zM252 252h56v26h-56z" /></g><g stroke="#8F1A11" stroke-width="4"><path v-for="x in [182, 192, 202, 212, 222, 262, 272, 282, 292, 302]" :key="x" :d="x < 240 ? `M${x} 216v22` : `M${x} 254v22`" /></g>
                <path d="M240 344c6 9 9 14 9 19a9 9 0 0 1-18 0c0-5 3-10 9-19z" fill="#2F7F7D" />
                <ellipse cx="236" cy="482" rx="112" ry="12" fill="#5F3A1C" /><path d="M140 384h200l-22 92q-2 8-10 8H172q-8 0-10-8z" fill="#7C5C9A" /><path d="M284 384h56l-22 92q-2 8-10 8h-40q14-40 16-100z" fill="#5E437B" /><ellipse cx="240" cy="384" rx="100" ry="15" fill="#A58BC2" /><ellipse cx="240" cy="386" rx="86" ry="10" fill="#7DBDB9" />
                <g transform="translate(58 94) scale(.8)"><path d="M46 470V300" stroke="#C99660" stroke-width="14" stroke-linecap="round" /><path d="M6 470q0-54 40-54t40 54z" fill="#C92A1E" /><path d="M52 416q34 6 34 54H62q2-34-10-54z" fill="#8F1A11" /></g>
              </svg>

              <!-- ketel -->
              <svg v-else-if="gekozen === 'cv'" viewBox="0 0 400 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                <path d="M0 0h400v520H0z" fill="#CDC5E6" /><path v-for="x in [0, 80, 160, 240, 320]" :key="x" :d="`M${x} 0h3v520h-3z`" fill="#B9AFD8" />
                <Buis d="M96 330V520" :w="20" /><Buis d="M304 330V520" :w="20" /><Buis d="M150 330v70q0 20 20 20h60q20 0 20-20v-70" :w="16" />
                <path d="M62 0h290v340q0 14-14 14H76q-14 0-14-14z" fill="#8F83BC" opacity=".6" /><path d="M50 0h290v328q0 14-14 14H64q-14 0-14-14z" fill="#FFF" /><path d="M300 0h40v328q0 14-14 14h-26z" fill="#DDE4DF" /><path d="M50 96h290" stroke="#DDE4DF" stroke-width="4" />
                <rect x="78" y="34" width="96" height="36" rx="5" fill="#15302C" /><path d="M92 58V46M104 58V46M118 58h16" stroke="#F2BE3E" stroke-width="5" stroke-linecap="round" /><circle cx="214" cy="52" r="13" fill="#DDE4DF" /><circle cx="256" cy="52" r="13" fill="#C92A1E" />
                <circle cx="195" cy="218" r="98" fill="#C6D1CB" /><circle cx="195" cy="218" r="92" fill="#15302C" /><circle cx="195" cy="218" r="82" fill="#FBFBF6" />
                <path d="M150.5 262.5A63 63 0 0 1 136.8 193.9" fill="none" stroke="#C92A1E" stroke-width="13" /><path d="M165 162.8A63 63 0 0 1 225 162.8" fill="none" stroke="#4F9A78" stroke-width="13" /><path d="M253.2 193.9A63 63 0 0 1 239.5 262.5" fill="none" stroke="#C92A1E" stroke-width="13" />
                <g class="wijzer"><path d="M191 226l4-62 4 62z" fill="#15302C" stroke="#15302C" stroke-width="3" stroke-linejoin="round" /></g><circle cx="195" cy="218" r="11" fill="#15302C" />
                <text x="195" y="266" class="plaat-tekst">bar</text><text x="157" y="192" class="plaat-tekst">1</text><text x="233" y="192" class="plaat-tekst">2</text>
                <path d="M84 366h24v22H84zM292 366h24v22h-24z" fill="#C28A2B" /><path d="M66 372h22v10H66z" fill="#C92A1E" />
                <path d="M200 420v22" stroke="#94651A" stroke-width="14" /><path d="M178 446h44" stroke="#C92A1E" stroke-width="13" stroke-linecap="round" />
              </svg>

              <!-- wc -->
              <svg v-else-if="gekozen === 'wc'" viewBox="0 0 400 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                <defs><pattern id="kv-tegel3" width="50" height="50" patternUnits="userSpaceOnUse"><rect width="50" height="50" fill="#F0AFA9" /><path d="M0 1.5h50M1.5 0v50" stroke="#F8D0CB" stroke-width="3" /></pattern></defs>
                <path d="M0 0h400v520H0z" fill="url(#kv-tegel3)" /><path d="M0 440h400v80H0z" fill="#A85C5A" /><path d="M0 440h400v10H0z" fill="#8A4543" />
                <g transform="translate(46 0)"><path d="M124 86h178v150H124z" fill="#C97A74" opacity=".55" /><path d="M110 78h178v148q0 8-8 8H118q-8 0-8-8z" fill="#FFF" /><path d="M256 78h32v148q0 8-8 8h-24z" fill="#DDE4DF" /><path d="M100 58h198q6 0 6 6v18H94V64q0-6 6-6z" fill="#F4F6F3" /><path d="M94 76h210v6H94z" fill="#C6D1CB" />
                <rect x="176" y="46" width="46" height="13" rx="4" fill="#8B9C95" />
                <path d="M100 262h208q0 88-74 112l10 82H150l8-82q-54-26-58-112z" fill="#FFF" /><path d="M262 262h46q0 88-74 112l10 82h-36l-6-84q56-24 60-110z" fill="#DDE4DF" />
                <path d="M168 232h62v24h-62z" fill="#E6ECE8" /><rect x="84" y="246" width="240" height="22" rx="11" fill="#7A4F2B" /><path d="M84 257q0 11 11 11h218q11 0 11-11z" fill="#5B3A1D" /></g>
                <g transform="translate(48 0)"><Buis d="M20 520V190q0-22 22-22h70" :w="15" />
                <path d="M2 296h36v44H2z" fill="#C28A2B" /><path d="M26 296h12v44H26z" fill="#94651A" /><path d="M38 310h16v16H38z" fill="#94651A" /><path d="M58 290v56" stroke="#C92A1E" stroke-width="17" stroke-linecap="round" /></g>
              </svg>

              <!-- raam open -->
              <svg v-else viewBox="0 0 400 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                <path d="M0 0h400v520H0z" fill="#F0CF77" /><path d="M0 430h400v90H0z" fill="#D9A93A" />
                <path d="M70 60h260v322H70z" fill="#FBFBF6" /><path d="M84 74h232v294H84z" fill="#BFD9C6" />
                <circle cx="256" cy="140" r="30" fill="#FFF7DC" /><path d="M84 300q40-60 92-34 34-54 82-22 30-14 58 4v120H84z" fill="#7FAF92" /><path d="M84 330q60-30 120-8t112-14v60H84z" fill="#5F9379" /><g transform="translate(24 6)"><path d="M210 312v-70l34-24 34 24v70z" fill="#FBFBF6" /><path d="M204 246l40-30 40 30" fill="none" stroke="#A8402F" stroke-width="10" /><path d="M234 276h20v36h-20z" fill="#24473F" /></g>
                <path d="M316 74l66-30v382l-66-58z" fill="#FBFBF6" /><path d="M326 88l46-20v336l-46-42z" fill="#D5EAE0" /><path d="M334 180l30-46M334 220l30-46" stroke="#FFF" stroke-width="6" stroke-linecap="round" /><path d="M376 220v26" stroke="#8B9C95" stroke-width="8" stroke-linecap="round" />
                <path d="M54 368h292v18H54z" fill="#FBFBF6" /><path d="M54 380h292v10H54z" fill="#D9C68E" />
                <path d="M30 40h340" stroke="#7A4F2B" stroke-width="12" stroke-linecap="round" /><circle v-for="x in [46, 68, 90, 112, 134]" :key="x" :cx="x" cy="42" r="9" fill="none" stroke="#B9851A" stroke-width="4" />
                <path d="M36 50h108c2 90 62 130 98 196-44-10-60 18-92 54-20 36-70 40-114 84z" fill="#C92A1E" /><path d="M68 50c4 110 46 170 40 280-20 14-48 24-72 54V50zM112 50c6 80 44 130 74 214l-22 20C150 200 100 140 96 50z" fill="#A31F15" />
                <path d="M0 460h400v60H0z" fill="#FFF" /><path d="M0 452h400v12H0z" fill="#15302C" /><g><circle v-for="x in [60, 150, 240, 330]" :key="'r' + x" :cx="x" cy="494" r="16" fill="#15302C" /><path v-for="x in [60, 150, 240, 330]" :key="'s' + x" :d="`M${x} 482v12`" stroke="#F2BE3E" stroke-width="4" /></g>
              </svg>
            </div>
          </div>
        </div>
      </section>

      <!-- Klussen -->
      <section class="klussen">
        <div class="buis v kl-buis1" aria-hidden="true"></div>
        <div class="bocht lr kl-bocht1" aria-hidden="true"></div>
        <div class="buis h kl-buis2" aria-hidden="true"></div>
        <div class="buis h kl-buis3" aria-hidden="true"></div>
        <div class="bocht rb2 kl-bocht2" aria-hidden="true"></div>
        <div class="buis v kl-buis4" aria-hidden="true"></div>

        <div class="kl-links">
          <h3>Klussen die wél even kunnen wachten</h3>
          <p>Plan ze op een werkdag. Je krijgt vooraf een prijs en die blijft staan, ook als wij ons verkijken.</p>
          <svg class="radiator" viewBox="0 0 440 330" aria-hidden="true">
            <ellipse cx="220" cy="322" rx="216" ry="6" fill="#D3DED5" />
            <g v-for="i in 9" :key="i" :transform="`translate(${(i - 1) * 48} 0)`">
              <path v-if="i === 1 || i === 9" d="M14 296h28l5 26H9z" fill="#A87410" />
              <rect x="5" y="70" width="46" height="236" rx="21" fill="#DDA524" />
              <rect x="5" y="70" width="35" height="236" rx="17" fill="#F2BE3E" />
              <rect x="12" y="78" width="7" height="216" rx="3.5" fill="#FADF94" />
              <rect x="25" y="104" width="7" height="168" rx="3.5" fill="#B9851A" />
            </g>
            <!-- kat -->
            <path d="M150 74c-6-34 26-58 74-56 46 0 76 20 74 56z" fill="#24473F" /><path d="M236 74c8-30 40-34 62-14 1 5 1 9 0 14z" fill="#15302C" />
            <path d="M136 72c-10-20-4-40 14-44l0-20 15 14c6-1 12-1 17 1l14-12 0 22c12 12 10 32-4 40z" fill="#24473F" /><path d="M154 15l1 12 7-4zM192 18l0 12-7-5z" fill="#F0AFA9" />
            <path d="M146 46q7 6 13 0M172 46q7 6 13 0" fill="none" stroke="#F6D16B" stroke-width="3" stroke-linecap="round" /><path d="M162 55h8l-4 4z" fill="#F0AFA9" />
            <path d="M292 62c22 4 30 26 24 52-5 22 6 30 16 22" fill="none" stroke="#24473F" stroke-width="13" stroke-linecap="round" /><path d="M228 24q6 10 2 20M246 24q8 10 5 22M264 30q7 8 6 18" fill="none" stroke="#3E6A5F" stroke-width="4" stroke-linecap="round" />
          </svg>
        </div>

        <div class="kl-rechts">
          <dl class="lijst">
            <div v-for="k in klussen" :key="k.naam">
              <dt>{{ k.naam }}</dt>
              <dd class="lijst-prijs">{{ k.prijs }}</dd>
              <dd class="lijst-uitleg">{{ k.uitleg }}</dd>
            </div>
          </dl>
          <div class="tarief">
            <h4>Liever op uurbasis?</h4>
            <p>Voorrijden kost €&nbsp;35 en daarna betaal je €&nbsp;21 per kwartier. In de avond en het weekend komt er €&nbsp;75 bij. Alles inclusief btw.</p>
          </div>
        </div>
      </section>

      <!-- Badkamer -->
      <section class="badkamer">
        <div class="buis v bk-buis" aria-hidden="true"></div>
        <div class="bk-tekst">
          <h3>Je badkamer af in twaalf werkdagen</h3>
          <p>Sloop, leidingen, tegels en sanitair door dezelfde ploeg. Wij zetten een nooddouche neer, dus je hoeft niet naar de buren.</p>
          <ol class="fases">
            <li v-for="f in fases" :key="f.naam">
              <span class="dagen" aria-hidden="true"><i v-for="d in 12" :key="d" :class="{ aan: d >= f.van && d <= f.tot }"></i></span>
              <strong>{{ f.naam }}</strong><span>dag {{ f.van }} tot en met {{ f.tot }}</span>
            </li>
          </ol>
          <p class="bk-prijs">Vanaf €&nbsp;9.800, inclusief tegelwerk</p>
          <button type="button" class="btn btn-ink" @click="plan('Nieuwe badkamer')">Badkamer bespreken</button>
        </div>

        <svg class="bad" viewBox="0 0 800 700" aria-hidden="true">
          <!-- raam -->
          <path d="M500 40h210v220H500z" fill="#FBFBF6" /><path d="M514 54h182v192H514z" fill="#F9DFA0" /><path d="M514 200q50-50 92-20t90-24v90H514z" fill="#7FAF92" /><path d="M514 224q50-20 100-6t82-10v38H514z" fill="#5F9379" /><circle cx="648" cy="104" r="22" fill="#FFF7DC" /><path d="M601 54h8v192h-8zM514 146h182v7H514z" fill="#FBFBF6" /><path d="M486 256h238v16H486z" fill="#FBFBF6" /><path d="M486 268h238v7H486z" fill="#C97A74" opacity=".6" />
          <path d="M520 214h40l-5 38q-1 4-5 4h-20q-4 0-5-4z" fill="#7C5C9A" /><path d="M548 214h12l-5 38q-1 4-5 4h-7q5-20 5-42z" fill="#5E437B" /><path d="M540 214q-34-34-26-66 24 18 26 48 0-52 28-68 6 42-18 74 20-18 38-14-10 28-48 26z" fill="#24473F" />
          <!-- lichtbaan -->
          <path d="M514 275h182l-120 300H330z" fill="#FFF" opacity=".16" />
          <!-- koper -->
          <Buis d="M0 330H210" />
          <Buis d="M210 330V92q0-46 46-46h70" />
          <path d="M108 316h12v28h-12zM196 180h28v12h-28z" fill="#8A4420" /><path d="M108 324h12v11h-12zM205 180h11v12h-11z" fill="#F7CFA6" />
          <!-- douchekop -->
          <path d="M318 42v26" stroke="#8A4420" stroke-width="16" /><path d="M262 88q8-26 56-26t56 26z" fill="#D98D55" /><path d="M322 62q44 2 52 26h-38z" fill="#B9632F" /><path d="M256 86h124v11H256z" fill="#8A4420" />
          <g class="straal" stroke="#FFF" stroke-width="4" stroke-linecap="round"><path v-for="i in 9" :key="i" :d="`M${258 + i * 12} 106L${238 + i * 16} 440`" stroke-dasharray="26 20" :stroke-dashoffset="i * 17" /></g>
          <!-- mengkraan -->
          <path d="M170 312h84v36h-84z" fill="#C28A2B" /><path d="M170 334h84v14h-84z" fill="#94651A" /><path d="M170 316h84v6h-84z" fill="#E9C06A" /><circle cx="168" cy="330" r="25" fill="#94651A" /><circle cx="165" cy="328" r="24" fill="#E2B04A" /><path d="M165 310v36M147 328h36" stroke="#94651A" stroke-width="7" stroke-linecap="round" /><circle cx="165" cy="328" r="7" fill="#C92A1E" />
          <circle cx="260" cy="330" r="25" fill="#94651A" /><circle cx="257" cy="328" r="24" fill="#E2B04A" /><path d="M257 310v36M239 328h36" stroke="#94651A" stroke-width="7" stroke-linecap="round" /><circle cx="257" cy="328" r="7" fill="#FBFBF6" />
          <path d="M212 348v30q0 14 14 14h14v20" fill="none" stroke="#94651A" stroke-width="20" /><path d="M210 348v30q0 14 14 14h14v20" fill="none" stroke="#E2B04A" stroke-width="13" />
          <!-- vloer -->
          <path d="M-200 610h1400v90H-200z" fill="#A85C5A" /><path d="M-200 610h1400v9H-200z" fill="#8A4543" />
          <!-- bad -->
          <ellipse cx="376" cy="648" rx="280" ry="14" fill="#8A4543" />
          <path d="M160 590q-22 14-14 44M592 590q22 14 14 44" stroke="#94651A" stroke-width="22" fill="none" stroke-linecap="round" /><path d="M158 590q-22 14-14 42M590 590q22 14 14 42" stroke="#E2B04A" stroke-width="12" fill="none" stroke-linecap="round" />
          <path d="M96 452h560q0 150-120 156H216Q100 602 96 452z" fill="#24473F" /><path d="M560 452h96q0 150-120 156h-70q90-30 94-156z" fill="#15302C" /><path d="M122 480q8 84 66 108" fill="none" stroke="#4C7F72" stroke-width="10" stroke-linecap="round" />
          <path d="M150 440q4-34 44-28 14-30 50-14 30-26 58 2 30-20 52 8 34-14 46 32z" fill="#FFF" /><path d="M200 440q8-20 30-14 20-18 42 0 26-12 38 14z" fill="#E3EEE9" />
          <rect x="78" y="436" width="600" height="28" rx="14" fill="#FFF" /><path d="M78 450q0 14 14 14h572q14 0 14-14z" fill="#DDE4DF" />
          <!-- eend -->
          <path d="M432 438q-8-34 22-36 0-26 24-26 22 0 22 22 0 10-6 16 22 0 32-12 6 38-26 36z" fill="#F2BE3E" /><path d="M486 438q24-4 40-36 6 38-26 36z" fill="#DDA524" /><path d="M456 398l-18 6 18 8z" fill="#C92A1E" /><circle cx="472" cy="392" r="4" fill="#15302C" />
          <!-- handdoek, kruk -->
          <path d="M560 436h84v96q-10 8-20 0t-22 0-22 0-20 0z" fill="#F6D16B" /><path d="M560 500h84v12h-84z" fill="#C92A1E" /><path d="M622 436h22v96q-10 8-22 0z" fill="#DDA524" opacity=".55" />
          <path d="M702 560h84v14h-84z" fill="#D9A878" /><path d="M714 574l-10 72M774 574l10 72M712 612h66" stroke="#9C6B3F" stroke-width="9" stroke-linecap="round" /><path d="M716 540h34v20h-34z" fill="#FFF" /><path d="M716 540h34v7h-34z" fill="#CDC5E6" /><path d="M758 526h14v34h-14z" fill="#6FA698" /><path d="M761 516h8v10h-8z" fill="#15302C" />
        </svg>
      </section>

      <!-- Contact -->
      <section class="contact">
        <div class="ct-tekst">
          <h3>Zeg het maar</h3>
          <p>Vertel kort wat er speelt. Bij spoed gaan we meteen rijden, voor andere klussen plannen we een ochtend of middag.</p>
          <form novalidate @submit.prevent="verzonden = true">
            <label for="kv-klus">Waar gaat het om?</label>
            <select id="kv-klus" v-model="form.klus">
              <option v-for="o in opties" :key="o">{{ o }}</option>
            </select>
            <div class="twee">
              <div><label for="kv-naam">Naam</label><input id="kv-naam" v-model="form.naam" type="text" autocomplete="off"></div>
              <div><label for="kv-pc">Postcode</label><input id="kv-pc" v-model="form.postcode" type="text" autocomplete="off" placeholder="3811 AB"></div>
            </div>
            <label for="kv-verhaal">Wat zie, hoor of ruik je?</label>
            <textarea id="kv-verhaal" v-model="form.verhaal" rows="3"></textarea>
            <button type="submit" class="btn btn-rood">Monteur aanvragen</button>
            <p class="melding" role="status">{{ verzonden ? 'Dit is een voorbeeldformulier, er is niets verstuurd.' : '' }}</p>
          </form>
        </div>

        <svg class="vogel" viewBox="0 0 760 760" aria-hidden="true">
          <!-- zon, water -->
          <circle cx="470" cy="250" r="190" fill="#D6E8D6" />
          <path d="M-900 640h2600v130H-900z" fill="#6FA698" /><path d="M-900 640h2600v7H-900z" fill="#A7CDBE" />
          <!-- riet achter -->
          <g v-for="(r, i) in riet" :key="i" :transform="`translate(${r[0]} ${r[1]}) scale(${r[2]})`">
            <path d="M0 0Q4-120-4-250" fill="none" stroke="#3E6A5F" stroke-width="6" /><path d="M0 0Q-34-90-60-150M4 0Q30-110 66-180" fill="none" stroke="#5F9379" stroke-width="9" stroke-linecap="round" /><rect x="-13" y="-300" width="18" height="66" rx="9" fill="#7A4F2B" /><path d="M-4-300v-24" stroke="#7A4F2B" stroke-width="4" />
          </g>
          <!-- tweede poot -->
          <path d="M214 500l-34 78 74 22" fill="none" stroke="#15302C" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" /><path d="M254 600l26-6M254 600l20 14" stroke="#15302C" stroke-width="8" stroke-linecap="round" />
          <!-- leiding wordt vogel -->
          <Buis d="M11 0V620q0 60 60 60H196q60 0 60-60V230a96 96 0 0 1 192 0v52" />
          <path d="M-4 120h30v16H-4zM241 560h30v16h-30z" fill="#8A4420" /><path d="M6 120h10v16H6zM251 560h10v16h-10z" fill="#F7CFA6" />
          <!-- staart en lijf -->
          <path d="M120 470Q40 480-10 560q50-20 74-18-20 14-28 40 50-34 104-44z" fill="#15302C" />
          <path d="M276 316q36 90-14 160-40 54-124 56-50 2-84 34 4-100 72-160 40-34 84-40 30-6 42-50z" fill="#8FA39B" />
          <path d="M276 316q36 90-14 160-40 54-124 56 96-26 118-90 16-50 0-104z" fill="#6B8178" />
          <path d="M70 520q22-78 88-112 46-22 70 4 4 60-52 92-46 24-106 16z" fill="#B9C8C0" />
          <g fill="none" stroke="#6B8178" stroke-width="5" stroke-linecap="round"><path d="M92 506q26-54 76-78M118 512q28-46 74-66M148 510q26-32 56-46" /></g>
          <path d="M54 566q40-62 100-60 44-2 74-30-4 44-54 62-60 6-120 28z" fill="#24473F" /><path d="M70 545q44-34 92-30M96 542q40-18 78-18" fill="none" stroke="#4C7F72" stroke-width="4" stroke-linecap="round" />
          <!-- hals: manchet -->
          <path d="M238 300h36v26h-36z" fill="#C28A2B" /><path d="M262 300h12v26h-12z" fill="#94651A" /><path d="M243 300h6v26h-6z" fill="#E9C06A" />
          <!-- kop -->
          <path d="M343 92h18v34h-18z" fill="#94651A" /><path d="M343 92h9v34h-9z" fill="#E2B04A" /><rect x="296" y="66" width="112" height="28" rx="14" fill="#A31F15" /><rect x="296" y="66" width="112" height="20" rx="10" fill="#D8392B" /><path d="M310 74h44" stroke="#F28A7D" stroke-width="5" stroke-linecap="round" />
          <path d="M416 214q0-32 26-34 36 0 38 44v64q0 12-12 12h-40q-12 0-12-12z" fill="#15302C" /><path d="M416 224q0-26 14-34 8 40 2 110h-4q-12 0-12-12z" fill="#FBFBF6" />
          <circle cx="452" cy="244" r="11" fill="#F2BE3E" /><circle cx="452" cy="246" r="5" fill="#15302C" />
          <path d="M412 296h72v14h-72z" fill="#E2B04A" /><path d="M462 296h22v14h-22z" fill="#94651A" /><path d="M424 310h48l-20 104q-4 8-8 0z" fill="#E2B04A" /><path d="M452 310h20l-20 104q-2 4-4 4z" fill="#94651A" />
          <g class="druppel groot"><path d="M448 434c9 14 14 21 14 29a14 14 0 0 1-28 0c0-8 5-15 14-29z" fill="#2F7F7D" /></g>
          <!-- emmer -->
          <ellipse cx="448" cy="668" rx="100" ry="10" fill="#52877A" /><path d="M366 566h164l-18 92q-2 10-12 10H396q-10 0-12-10z" fill="#C6D1CB" /><path d="M480 566h50l-18 92q-2 10-12 10h-36q14-40 16-102z" fill="#94A59D" /><path d="M372 596h152" stroke="#94A59D" stroke-width="5" /><ellipse cx="448" cy="566" rx="82" ry="15" fill="#EEF3EF" /><ellipse cx="448" cy="568" rx="70" ry="10" fill="#4E9C9B" /><path d="M422 567q26-8 52 0" fill="none" stroke="#C9E8E4" stroke-width="3" />
          <!-- rimpels -->
          <g fill="none" stroke="#A7CDBE" stroke-width="5" stroke-linecap="round"><path d="M196 706h120M226 722h60M560 690h110M600 706h50M-40 700h70" /></g>
        </svg>
      </section>

      <footer class="voet">
        <div class="voet-logo"><LogoMark class="logo-mark" licht /><span class="logo-word">Kraanvogel<small>loodgieters</small></span></div>
        <dl>
          <div><dt>Werkgebied</dt><dd>Amersfoort, Leusden, Soest, Hoogland en Bunschoten</dd></div>
          <div><dt>Gewone klussen</dt><dd>Maandag tot en met vrijdag, 7.30&nbsp;tot&nbsp;17.00&nbsp;uur</dd></div>
          <div><dt>Spoed</dt><dd>Altijd, ook als het kerst is</dd></div>
        </dl>
      </footer>
    </div>
  </div>
</template>

<script>
import { h } from 'vue'

// Koperen buis: vier lijnen op elkaar, dezelfde verdeling als de css-buizen.
const Buis = ({ d, w = 22 }) => [['#8A4420', 1], ['#B9632F', .82], ['#D98D55', .5], ['#F7CFA6', .18]].map(([stroke, f]) =>
  h('path', { d, fill: 'none', stroke, 'stroke-width': w * f }))
Buis.props = ['d', 'w']

const LogoMark = ({ licht }) => {
  const ink = licht ? '#F3F7F2' : '#15302C'
  const koper = licht ? '#D98D55' : '#B9632F'
  return h('svg', { viewBox: '0 0 96 96', 'aria-hidden': 'true' }, [
    h('path', { d: 'M55 7h8v9h-8z', fill: ink }),
    h('rect', { x: 46, y: 2, width: 26, height: 7.5, rx: 3.75, fill: licht ? '#E5503F' : '#C92A1E' }),
    h('path', { d: 'M46 60V31a13 13 0 0 1 26 0v4', fill: 'none', stroke: ink, 'stroke-width': 9 }),
    h('rect', { x: 65, y: 34, width: 14, height: 6, rx: 1.5, fill: ink }),
    h('path', { d: 'M67 41.5h10L72 58z', fill: koper }),
    h('path', { d: 'M72 64c3 4.5 5 7 5 9.8a5 5 0 0 1-10 0c0-2.8 2-5.3 5-9.8z', fill: koper }),
    h('path', { d: 'M50.5 48c1.5 17-6 28-21 28.5C18 77 9 79 2 87c0-9 3-15 8-20-4 .5-6 1.5-9 3.5C6 58 17 53.5 29 52.5c7-.6 11-2 12.5-6.5z', fill: ink }),
    h('path', { d: 'M37 72v22M28 74l-5 9 10 3', fill: 'none', stroke: ink, 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })
  ])
}
LogoMark.props = { licht: Boolean }

export default {
  name: 'StudioKraanvogel',
  components: { Buis, LogoMark },
  data() {
    return {
      gekozen: 'lek',
      avond: false,
      verzonden: false,
      form: { klus: 'Er lekt water', naam: '', postcode: '', verhaal: '' },
      bladeren: [[70, 676, 20], [54, 650, -30], [72, 622, 25], [54, 596, -25], [74, 568, 30], [60, 540, -30], [82, 516, 35], [70, 492, -40]],
      riet: [[600, 650, 1.1], [650, 660, .85], [710, 650, 1], [120, 654, .7], [330, 652, .62]],
      problemen: [
        {
          id: 'lek', label: 'Lekkage', vraag: 'Er lekt water', kop: 'Draai de hoofdkraan dicht',
          stappen: [
            'De hoofdkraan zit bijna altijd in de meterkast, naast de watermeter. Draai hem met de klok mee dicht.',
            'Zet daarna boven en beneden een kraan open, dan loopt de leiding leeg.',
            'Lekt het bij een lamp of stopcontact? Schakel die groep uit in de meterkast en blijf uit de plas.'
          ],
          van: 125, tot: 240, prijsuitleg: 'Voorrijden, een uur werk en een nieuw stuk leiding.', knop: 'Monteur aanvragen'
        },
        {
          id: 'afvoer', label: 'Verstopping', vraag: 'De afvoer zit dicht', kop: 'Emmer eronder, sifon eraf',
          stappen: [
            'Laat geen water meer lopen en gebruik ook de vaatwasser of wasmachine even niet.',
            'Zet een emmer onder de sifon en draai de twee ringen met de hand los. Vaak zit het daar.',
            'Gebruik geen gootsteenontstopper. Die bijt in de leiding, en later in onze handen.'
          ],
          van: 95, tot: 190, prijsuitleg: 'Voorrijden en ontstoppen met de veer. Meestal binnen een uur klaar.', knop: 'Monteur aanvragen'
        },
        {
          id: 'cv', label: 'Cv-storing', vraag: 'De cv doet niets', kop: 'Kijk eerst naar de druk',
          stappen: [
            'De wijzer op de ketel hoort tussen 1,5 en 2 bar te staan. Lager? Vul bij met de vulslang.',
            'Noteer de storingscode op het scherm en druk daarna één keer op reset.',
            'Komt de storing terug, laat de ketel dan uit staan. Een tweede reset lost niets op.'
          ],
          van: 110, tot: 260, prijsuitleg: 'Voorrijden, uitlezen en de gangbare onderdelen, die in de bus liggen.', knop: 'Monteur aanvragen'
        },
        {
          id: 'wc', label: 'Wc loopt door', vraag: 'De wc blijft lopen', kop: 'Sluit het kraantje naast de wc',
          stappen: [
            'Draai het stopkraantje op de leiding naar de stortbak met de klok mee dicht.',
            'Til het deksel van de stortbak en kijk of de vlotter ergens achter blijft hangen.',
            'Doorspoelen kan nu met een emmer water. Er is geen haast, morgen is ook goed.'
          ],
          van: 85, tot: 150, prijsuitleg: 'Voorrijden en een nieuwe vlotterkraan of rubber.', knop: 'Monteur aanvragen'
        },
        {
          id: 'gas', label: 'Gaslucht', vraag: 'Ik ruik gas', kop: 'Ramen open en naar buiten',
          stappen: [
            'Zet ramen en deuren open en draai de gaskraan bij de meter dicht als je er veilig bij kunt.',
            'Raak geen schakelaars, deurbel of vuur aan.',
            'Ga naar buiten en bel daar het landelijke storingsnummer voor gas en stroom. Zij gaan voor, niet wij.'
          ],
          vast: 'Melden is gratis', prijsuitleg: 'Is de leiding afgesloten, dan repareren wij hem vanaf €\u00a0140.', knop: 'Reparatie aanvragen'
        }
      ],
      klussen: [
        { naam: 'Cv-ketel nakijken', prijs: '€\u00a098', uitleg: 'Schoonmaken, afstellen en de waterdruk controleren.' },
        { naam: 'Cv-ketel vervangen', prijs: 'vanaf €\u00a01.890', uitleg: 'Oude ketel mee, nieuwe in één dag aan de muur.' },
        { naam: 'Keukenkraan plaatsen', prijs: '€\u00a0115', uitleg: 'Jij kiest de kraan, wij brengen de flexslangen mee.' },
        { naam: 'Toilet vervangen', prijs: 'vanaf €\u00a0345', uitleg: 'Staand of hangend, inclusief afvoeren van het oude.' },
        { naam: 'Radiator bijplaatsen', prijs: 'vanaf €\u00a0410', uitleg: 'Ook oude gietijzeren exemplaren. Kat niet inbegrepen.' }
      ],
      fases: [
        { naam: 'Slopen', van: 1, tot: 2 },
        { naam: 'Leidingen leggen', van: 3, tot: 5 },
        { naam: 'Tegelen', van: 6, tot: 10 },
        { naam: 'Sanitair afmonteren', van: 11, tot: 12 }
      ]
    }
  },
  computed: {
    actief() {
      return this.problemen.find(p => p.id === this.gekozen)
    },
    prijs() {
      const p = this.actief
      if (!p.van) return p.vast
      const extra = this.avond ? 75 : 0
      return `€\u00a0${p.van + extra} tot €\u00a0${p.tot + extra}`
    },
    opties() {
      return [...this.problemen.map(p => p.vraag), ...this.klussen.map(k => k.naam), 'Nieuwe badkamer', 'Iets anders']
    }
  },
  methods: {
    naar(sel) {
      const rustig = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      this.$el.querySelector(sel).scrollIntoView({ behavior: rustig ? 'auto' : 'smooth', block: 'start' })
    },
    kies(id, scroll) {
      this.gekozen = id
      if (scroll) {
        this.naar('.hulp')
        this.$el.querySelector('#kv-tab-' + id).focus({ preventScroll: true })
      }
    },
    toets(e) {
      const n = this.problemen.length
      const i = this.problemen.findIndex(p => p.id === this.gekozen)
      const doel = { ArrowDown: (i + 1) % n, ArrowRight: (i + 1) % n, ArrowUp: (i + n - 1) % n, ArrowLeft: (i + n - 1) % n, Home: 0, End: n - 1 }[e.key]
      if (doel === undefined) return
      e.preventDefault()
      this.kies(this.problemen[doel].id)
      this.$nextTick(() => this.$el.querySelector('#kv-tab-' + this.gekozen).focus())
    },
    vraagAan() {
      this.plan(this.actief.vraag)
    },
    plan(klus) {
      this.form.klus = klus
      this.verzonden = false
      this.naar('.contact')
    }
  }
}
</script>

<style scoped>
@font-face { font-family: 'KV Mitr'; src: url('./fonts/kraanvogel-mitr-500.woff2') format('woff2'); font-weight: 500; font-display: swap; }
@font-face { font-family: 'KV Atkinson'; src: url('./fonts/kraanvogel-atkinson-400.woff2') format('woff2'); font-weight: 400; font-display: swap; }
@font-face { font-family: 'KV Atkinson'; src: url('./fonts/kraanvogel-atkinson-700.woff2') format('woff2'); font-weight: 700; font-display: swap; }

.site { container-type: inline-size; background: #F4F7F2; color: #15302C; font: 400 18px/1.55 'KV Atkinson', Verdana, sans-serif; text-align: left; }
.page {
  --ink: #15302C; --rood: #C92A1E; --lucht: #BFD9C6; --wit: #F4F7F2; --roze: #F0AFA9;
  --pad: max(72px, calc((100cqw - 1296px) / 2));
  --pw: 22px;
  --ax: var(--pad);
  --bx: calc(var(--pad) + 548px);
  --r: 58px;
  --hw: 764px;
  position: relative; overflow: hidden; background: var(--lucht);
}
.page *, .page *::before, .page *::after { box-sizing: border-box; }
.page button, .page input, .page select, .page textarea { font: inherit; color: inherit; }
.page button { background: none; border: 0; padding: 0; margin: 0; cursor: pointer; text-align: left; }
.page h2, .page h3, .page h4, .page p, .page ol, .page dl, .page dd, .page dt { margin: 0; padding: 0; color: inherit; }
.page ol { list-style: none; }
.page svg { display: block; }
.page :focus-visible { outline: 3px solid var(--ink); outline-offset: 3px; box-shadow: 0 0 0 3px #FFF; }
h2, h3, h4, .logo-word { font-family: 'KV Mitr', 'KV Atkinson', sans-serif; font-weight: 500; }
h3 { font-size: 50px; line-height: 1.08; letter-spacing: -.015em; text-wrap: balance; }

/* buizen */
.buis, .bocht { position: absolute; pointer-events: none; }
.buis.v { width: var(--pw); background: linear-gradient(90deg, #8A4420 9%, #B9632F 9% 25%, #D98D55 25% 41%, #F7CFA6 41% 59%, #D98D55 59% 75%, #B9632F 75% 91%, #8A4420 91%); }
.buis.h { height: var(--pw); background: linear-gradient(180deg, #8A4420 9%, #B9632F 9% 25%, #D98D55 25% 41%, #F7CFA6 41% 59%, #D98D55 59% 75%, #B9632F 75% 91%, #8A4420 91%); }
.bocht { --i: calc(var(--r) - var(--pw)); width: var(--r); height: var(--r);
  background: radial-gradient(circle at var(--c), transparent calc(var(--i) - .5px), #8A4420 var(--i) calc(var(--i) + var(--pw) * .09), #B9632F calc(var(--i) + var(--pw) * .1) calc(var(--i) + var(--pw) * .25), #D98D55 calc(var(--i) + var(--pw) * .26) calc(var(--i) + var(--pw) * .41), #F7CFA6 calc(var(--i) + var(--pw) * .42) calc(var(--i) + var(--pw) * .59), #D98D55 calc(var(--i) + var(--pw) * .6) calc(var(--i) + var(--pw) * .75), #B9632F calc(var(--i) + var(--pw) * .76) calc(var(--i) + var(--pw) * .91), #8A4420 calc(var(--i) + var(--pw) * .92) calc(var(--r) - .5px), transparent var(--r)); }
.bocht.rb { --c: 100% 100%; }
.bocht.lr { --c: 100% 0%; }
.bocht.rb2 { --c: 0% 100%; }

/* knoppen */
.page .btn { display: inline-block; font-weight: 700; padding: 15px 24px; border-radius: 6px; line-height: 1.25; transition: background-color .15s, transform .15s; }
.page .btn-rood { background: var(--rood); color: #FFF; }
.page .btn-rood:hover { background: #A81F15; }
.page .btn-ink { background: var(--ink); color: #FFF; }
.page .btn-ink:hover { background: #2C5148; }
.page .btn:active { transform: translateY(2px); }

/* kop */
.top { position: relative; z-index: 3; display: flex; align-items: center; gap: 40px; height: 96px; padding: 0 var(--pad); }
.logo, .voet-logo { display: flex; align-items: center; gap: 12px; }
.logo-mark { width: 58px; height: 58px; flex: none; }
.logo-word { font-size: 27px; line-height: .95; letter-spacing: -.01em; }
.logo-word small { display: block; font: 400 16px/1.2 'KV Atkinson', sans-serif; letter-spacing: 0; margin-top: 3px; }
.nav { display: flex; gap: 32px; margin-left: auto; }
.page .nav button { padding: 10px 0; text-decoration: underline 2px transparent; text-underline-offset: 6px; transition: text-decoration-color .15s; }
.page .nav button:hover { text-decoration-color: var(--rood); }
.page .top-cta { padding: 12px 20px; }

/* hero */
.hero { --gr: calc(var(--hw) * 118 / 840); position: relative; height: 804px; }
.hero-text { position: relative; z-index: 2; width: 590px; margin-left: var(--pad); padding-top: 40px; }
.hero h2 { font-size: 98px; line-height: .98; letter-spacing: -.03em; }
.hero-text > p { font-size: 20px; line-height: 1.5; max-width: 480px; margin-top: 26px; }
.hero-acties { display: flex; align-items: center; gap: 22px; margin-top: 28px; line-height: 1.35; }
.hero-acties span { max-width: 230px; text-wrap: balance; }
.page .hero-acties .btn { font-size: 20px; padding: 18px 28px; white-space: nowrap; }
.grond { position: absolute; left: 0; right: 0; bottom: 0; height: var(--gr); background: var(--ink); }
.huis { position: absolute; bottom: 0; right: calc(var(--pad) - 60px); width: var(--hw); }
.huis svg { width: 100%; height: auto; overflow: visible; }
.hero-buis { --y: calc(var(--hw) * 58 / 840 - 11px); bottom: var(--y); left: calc(var(--ax) + var(--r)); right: calc(var(--pad) - 60px + var(--hw) - 2px); }
.hero-buis::after { content: ''; position: absolute; right: -10px; top: -4px; width: 26px; height: 30px; border-radius: 3px; background: linear-gradient(180deg, #8A4420 20%, #D98D55 20% 40%, #F7CFA6 40% 58%, #D98D55 58% 78%, #8A4420 78%); }
.hero-bocht { bottom: calc(var(--hw) * 58 / 840 - 11px + var(--pw) - var(--r)); left: var(--ax); }
.bus-tekst { font: 500 15px 'KV Mitr', sans-serif; fill: #15302C; }
.page .label { position: absolute; background: #FFF; font-weight: 700; font-size: 16px; line-height: 1; padding: 10px 12px; border-radius: 5px; box-shadow: 0 3px 0 rgba(21, 48, 44, .35); white-space: nowrap; transition: background-color .15s, color .15s; }
.label::after { content: ''; position: absolute; top: 100%; left: 18px; border: 8px solid transparent; border-top-color: #FFF; border-bottom: 0; }
.page .label:hover { background: var(--rood); color: #FFF; }
.label:hover::after { border-top-color: var(--rood); }
.label-lek { left: 40.5%; top: 64.5%; }
.label-afvoer { left: 53.5%; top: 66.5%; }
.label-cv { left: 58%; top: 18%; }
.label-wc { left: 20.5%; top: 41%; }
.label-gas { left: 73%; top: 67%; }

.druppel { animation: kv-drup 1.9s ease-in infinite; }
@keyframes kv-drup { 0%, 15% { transform: translateY(0); opacity: 1; } 75% { transform: translateY(72px); opacity: 1; } 80%, 100% { transform: translateY(76px); opacity: 0; } }
.druppel.groot { animation-name: kv-drup2; animation-duration: 2.4s; }
@keyframes kv-drup2 { 0% { transform: translateY(-14px); opacity: 0; } 20% { transform: translateY(0); opacity: 1; } 78% { transform: translateY(96px); opacity: 1; } 84%, 100% { transform: translateY(100px); opacity: 0; } }

/* hulp */
.hulp { position: relative; background: var(--ink); color: #EEF5EF; padding: 56px var(--pad) 96px; }
.page .hulp :focus-visible { outline-color: #F7CFA6; box-shadow: none; }
.hulp-buis { left: var(--ax); top: min(-1px, calc(var(--r) - var(--hw) * 58 / 840 - 12px)); bottom: 0; }
.hulp-kop { padding-left: 64px; }
.hulp-kop p { margin-top: 14px; font-size: 20px; color: #C8DACE; }
.hulp-raster { position: relative; display: grid; grid-template-columns: 372px 1fr; gap: 48px; margin-top: 44px; }
.kranen { display: flex; flex-direction: column; justify-content: space-between; margin-left: -21px; padding: 6px 0; }
.page .kraan { display: flex; align-items: center; gap: 22px; font: 500 25px/1.15 'KV Mitr', sans-serif; padding: 14px 0; color: #C8DACE; border-radius: 6px; }
.kraan svg { width: 64px; height: 64px; flex: none; color: #9DB8AB; }
.wiel { transition: transform .5s cubic-bezier(.3, .1, .2, 1), color .2s; }
.page .kraan:hover { color: #FFF; }
.page .kraan[aria-selected='true'] { color: #FFF; }
.kraan[aria-selected='true'] .wiel { color: #E5402F; transform: rotate(150deg); }
.kraan[aria-selected='true'] span { text-decoration: underline 4px #E5402F; text-underline-offset: 9px; }
.paneel { display: grid; grid-template-columns: 1fr 350px; background: var(--wit); color: var(--ink); border-radius: 10px; overflow: hidden; min-height: 580px; }
.paneel-tekst { padding: 40px 40px 40px 44px; display: flex; flex-direction: column; align-items: flex-start; }
.paneel h4 { font-size: 34px; line-height: 1.12; letter-spacing: -.01em; }
.paneel ol { counter-reset: s; margin: 24px 0 28px; display: grid; gap: 16px; }
.paneel li { counter-increment: s; position: relative; padding-left: 40px; }
.paneel li::before { content: counter(s); position: absolute; left: 0; top: -3px; font: 500 25px/1.3 'KV Mitr', sans-serif; color: var(--rood); }
.prijs { margin-top: auto; padding-top: 20px; border-top: 2px solid #C9D8CD; align-self: stretch; margin-bottom: 24px; }
.prijs-bedrag { font: 500 30px/1.2 'KV Mitr', sans-serif; }
.prijs label { display: inline-flex; align-items: center; gap: 10px; margin-top: 10px; min-height: 32px; cursor: pointer; }
.prijs input { width: 20px; height: 20px; accent-color: var(--rood); }
.page .paneel :focus-visible { outline-color: var(--ink); }
.plaat { position: relative; min-height: 340px; }
.plaat { overflow: hidden; }
.plaat svg { position: absolute; inset: -1px; width: calc(100% + 2px); height: calc(100% + 2px); max-width: none; }
.plaat-tekst { font: 700 22px 'KV Atkinson', sans-serif; text-anchor: middle; fill: #15302C; }
.wijzer { transform-origin: 195px 218px; animation: kv-wijzer 1.2s cubic-bezier(.3, 1.5, .5, 1) both; }
@keyframes kv-wijzer { from { transform: rotate(-115deg); } to { transform: rotate(-6deg); } }

/* klussen */
.klussen { position: relative; background: var(--wit); display: grid; grid-template-columns: 500px 1fr; gap: 120px; padding: 104px var(--pad) 110px; }
.kl-links { padding-left: 64px; display: flex; flex-direction: column; }
.kl-links p { margin-top: 20px; }
.radiator { position: relative; z-index: 1; width: 440px; margin-top: auto; padding-top: 40px; }
/* de radiator staat 110px van de onderkant; aansluitingen tellen vanaf onder */
.kl-buis1 { left: var(--ax); top: 0; bottom: calc(168px + var(--r) - 22px); }
.kl-bocht1 { left: var(--ax); bottom: 146px; }
.kl-buis2 { left: calc(var(--ax) + var(--r) - 1px); width: 24px; bottom: 146px; }
.kl-buis3 { left: calc(var(--ax) + 484px); width: 30px; bottom: 146px; }
.kl-bocht2 { left: calc(var(--bx) + var(--pw) - var(--r)); bottom: calc(146px + var(--pw) - var(--r)); }
.kl-buis4 { left: var(--bx); bottom: 0; height: calc(146px + var(--pw) - var(--r)); }
.lijst > div { display: grid; grid-template-columns: 1fr auto; gap: 2px 24px; padding: 21px 0; border-bottom: 2px solid #CBD9CE; }
.lijst > div:first-child { padding-top: 6px; }
.lijst dt, .lijst .lijst-prijs { font: 500 26px/1.25 'KV Mitr', sans-serif; }
.lijst .lijst-prijs { white-space: nowrap; }
.lijst-uitleg { grid-column: 1; color: #3F5A53; }
.tarief { margin-top: 34px; }
.tarief h4 { font-size: 22px; }
.tarief p { margin-top: 6px; max-width: 58ch; }

/* badkamer */
.badkamer { position: relative; height: 760px; background-color: var(--roze); background-image: linear-gradient(#F8D0CB 3px, transparent 3px), linear-gradient(90deg, #F8D0CB 3px, transparent 3px); background-size: 60px 60px; background-position: calc(var(--bx) - 20px) 0; overflow: hidden; }
.bk-buis { left: var(--bx); top: 0; bottom: 0; z-index: 3; }
.bk-tekst { position: absolute; z-index: 2; left: 0; top: 0; bottom: 0; width: calc(var(--bx) + 11px); padding: 84px 72px 0 var(--pad); background: #F0AFA9; }
.bk-tekst > p { margin-top: 18px; }
.page .fases { margin-top: 28px; display: grid; gap: 12px; }
.fases li { display: grid; grid-template-columns: 1fr auto; column-gap: 16px; align-items: baseline; }
.dagen { grid-column: 1 / -1; display: grid; grid-template-columns: repeat(12, 1fr); gap: 3px; margin-bottom: 4px; }
.dagen i { height: 16px; background: #F8D0CB; }
.dagen i.aan { background: var(--ink); }
.page .bk-tekst .bk-prijs { font: 500 24px/1.3 'KV Mitr', sans-serif; margin: 28px 0 18px; }
.bad { position: absolute; left: calc(var(--bx) + 11px); bottom: 0; width: 800px; height: 700px; overflow: visible; }
.straal { animation: kv-straal 1s linear infinite; }
@keyframes kv-straal { to { stroke-dashoffset: -46; } }

/* contact */
.contact { position: relative; background: var(--lucht); height: 760px; }
.ct-tekst { position: relative; z-index: 2; width: 480px; margin-left: var(--pad); padding-top: 72px; }
.ct-tekst > p { margin-top: 14px; }
.vogel { position: absolute; left: var(--bx); top: 0; width: 760px; height: 760px; max-width: none; overflow: visible; }
form { margin-top: 24px; }
form label { display: block; font-weight: 700; margin-bottom: 5px; }
.page form input, .page form select, .page form textarea { display: block; width: 100%; background: #FFF; border: 2px solid var(--ink); border-radius: 5px; padding: 10px 12px; margin-bottom: 14px; line-height: 1.4; min-height: 49px; }
.page form textarea { resize: vertical; }
.page form input::placeholder { color: #5F736B; }
.twee { display: grid; grid-template-columns: 1fr 160px; gap: 16px; }
.melding { min-height: 28px; margin-top: 8px; font-weight: 700; }

/* voet */
.voet { position: relative; z-index: 2; background: var(--ink); color: #DCE9E0; padding: 48px var(--pad); display: flex; gap: 88px; align-items: flex-start; }
.voet .logo-word { color: #F3F7F2; }
.voet dl { flex: 1; display: grid; grid-template-columns: 1.2fr 1.1fr .8fr; gap: 40px; font-size: 17px; }
.voet dt { font-weight: 700; color: #FFF; }

@media (prefers-reduced-motion: reduce) {
  .druppel, .straal, .wijzer { animation: none; }
  .wijzer { transform: rotate(-6deg); }
  .wiel, .page .btn { transition: none; }
}

/* tussenmaat */
@container (max-width: 1240px) {
  .page { --pad: 40px; }
  .page { --hw: 640px; }
  .hero { height: 720px; }
  .hero-text { width: 440px; }
  .hero h2 { font-size: 72px; }
  .paneel { grid-template-columns: 1fr; }
  .plaat { order: -1; height: 340px; }
  .klussen { gap: 80px; }
  .voet { gap: 40px; }
}
@container (max-width: 1060px) {
  .page { --pad: 22px; --pw: 16px; --r: 42px; --ax: 20px; --bx: 20px; --in: 60px; }
  h3 { font-size: 34px; }
  .nav { display: none; }
  .top { height: 76px; gap: 12px; justify-content: space-between; padding: 0 20px; }
  .logo-mark { width: 46px; height: 46px; }
  .logo { gap: 8px; }
  .logo-word { font-size: 21px; }
  .logo-word small { font-size: 14px; }
  .page .top-cta { padding: 11px 11px; font-size: 15px; white-space: nowrap; }
  .page { --hw: min(118cqw, 640px); }
  .hero { height: auto; padding-bottom: calc(var(--hw) * 1.05); }
  .hero-text { width: auto; margin: 0; padding: 22px 20px 0; }
  .hero h2 { font-size: clamp(48px, 15.4cqw, 92px); }
  .hero-text > p { font-size: 18px; margin-top: 18px; }
  .hero-acties { margin-top: 22px; gap: 16px; font-size: 16px; }
  .page .hero-acties .btn { font-size: 18px; padding: 16px 16px; white-space: nowrap; }

  .huis { right: -9cqw; }
  .label { display: none; }
  .hero-bocht, .hero-buis::after { display: none; }
  .buis.hero-buis { height: calc(var(--hw) * 11 / 840); bottom: calc(var(--hw) * 52.5 / 840); left: var(--ax); right: calc(var(--hw) - 9cqw - 2px); }

  .hulp { padding: 40px 20px 56px; }
  .hulp-buis { top: calc(var(--hw) * -58 / 840 - 9px); }
  .hulp-buis::before { content: ''; position: absolute; inset: 0 -4px auto; height: 18px; background: linear-gradient(90deg, #8A4420 22%, #D98D55 22% 40%, #F7CFA6 40% 60%, #D98D55 60% 78%, #8A4420 78%); border-radius: 2px; }
  .hulp-kop { padding-left: 40px; }
  .hulp-kop p { font-size: 18px; }
  .hulp-raster { grid-template-columns: 1fr; gap: 24px; margin-top: 20px; }
  .kranen { margin-left: -18px; }
  .page .kraan { font-size: 21px; gap: 12px; padding: 5px 0; }
  .kraan svg { width: 52px; height: 52px; }
  .paneel { position: relative; min-height: 0; }
  .plaat { height: 300px; min-height: 0; }
  .paneel-tekst { padding: 28px 22px 30px; }
  .paneel h4 { font-size: 27px; }

  .klussen { display: block; padding: 60px 20px 56px var(--in); }
  .kl-links { padding: 0; }
  .radiator { position: relative; z-index: 1; width: 100%; max-width: 440px; margin-top: 0; padding-top: 28px; }
  .kl-buis1 { bottom: 0; }
  .kl-bocht1, .kl-buis2, .kl-buis3, .kl-bocht2, .kl-buis4 { display: none; }
  .kl-rechts { margin-top: 40px; }
  .lijst dt, .lijst .lijst-prijs { font-size: 20px; }
  .lijst > div { gap: 4px 12px; }
  .lijst-uitleg { grid-column: 1 / -1; }

  .badkamer { height: auto; background-size: 40px 40px; }
  .bk-tekst { position: relative; width: auto; margin-left: var(--in); padding: 56px 20px 28px 0; background: none; }
  .bk-tekst::before { content: ''; position: absolute; inset: 0 0 0 calc(var(--in) * -1); background: #F0AFA9; z-index: -1; }
  .bad { position: relative; left: 28px; width: calc(100% - 28px); max-width: 800px; height: auto; margin-top: 24px; }

  .contact { height: auto; }
  .ct-tekst { width: auto; margin: 0; padding: 56px 20px 0 var(--in); }
  .twee { grid-template-columns: 1fr 120px; gap: 12px; }
  .vogel { position: relative; left: 20px; width: 516px; height: 516px; }
  .contact::before { content: ''; position: absolute; left: var(--bx); top: 0; bottom: 505px; width: var(--pw); background: linear-gradient(90deg, #8A4420 9%, #B9632F 9% 25%, #D98D55 25% 41%, #F7CFA6 41% 59%, #D98D55 59% 75%, #B9632F 75% 91%, #8A4420 91%); }

  .voet { display: block; padding: 40px 20px; }
  .voet dl { grid-template-columns: 1fr; gap: 18px; margin-top: 28px; }
}
</style>
