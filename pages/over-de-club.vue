<script setup lang="ts">
useSeoMeta({
  title: 'Over de club | TTV Maastricht',
  description: 'Leer TTV Maastricht kennen: een gezellige tafeltennisvereniging voor recreanten en competitiespelers, opgericht in 1967.'
})
</script>

<template>
  <main class="info-page">
    <section class="shell section">
      <div class="kicker">/ SINDS 1967</div>
      <div class="page-heading">
        <h1>Over de club</h1>
        <p>Sportief, gezellig en voor iedereen die met plezier wil tafeltennissen.</p>
      </div>
      <div class="club-about club-about-page">
        <div>
          <h2>Een plek aan tafel voor iedereen</h2>
          <p>TTV Maastricht is een vereniging voor iedereen die met plezier wil tafeltennissen: recreatief of in competitie, beginner of ervaren speler. Sportiviteit en gezelligheid gaan bij ons samen.</p>
          <p>De vereniging werd in 1967 opgericht. Onze zaal in Caberg is onlangs vernieuwd en biedt ruimte aan maximaal acht tafels. Na het spelen is er ook plek om samen na te praten.</p>
          <NuxtLink to="/proefspelen" class="text-link">Kom een keer proefspelen <span>↗</span></NuxtLink>
        </div>
        <img src="/images/vernieuwde-sportzaal-origineel.jpg" alt="Vernieuwde sportzaal van TTV Maastricht" loading="lazy">
      </div>
      <div class="club-facts">
        <div><strong>1967</strong><span>Opgericht</span></div>
        <div><strong>NTTB</strong><span>Aangesloten vereniging</span></div>
        <div><strong>Caberg</strong><span>Maastricht</span></div>
      </div>

      <section class="competition-section" aria-labelledby="competition-heading">
        <div class="kicker">/ SAMEN IN COMPETITIE</div>
        <h2 id="competition-heading">Twee manieren om wedstrijden te spelen</h2>
        <p class="competition-intro">Bij TTV Maastricht kun je meedoen aan de NTTB-competitie op zaterdag en aan de regionale Euregio DUO-competitie doordeweeks. Beide competities hebben hun eigen speelvorm en niveau-indeling.</p>
        <div class="competition-grid">
          <article class="competition-card">
            <span class="competition-label">/ ZATERDAG</span>
            <h3>NTTB-competitie</h3>
            <p>In de reguliere seniorencompetitie spelen teams in trio-opstelling: drie spelers nemen het op tegen een team van een andere vereniging. Een teamwedstrijd bestaat uit tien partijen. De NTTB organiseert ook een aparte DUO-competitie voor de jeugd.</p>
            <a class="competition-link" href="https://limburg.nttb.nl/wedstrijdsport/competitie/afdelingscompetitie-nttb/" target="_blank" rel="noopener noreferrer">Programma, uitslagen en standen bij de NTTB <span aria-hidden="true">↗</span></a>
            <p class="competition-app-note">De officiële NTTB-app biedt competitie-informatie en het digitale wedstrijdformulier.</p>
            <div class="app-links" aria-label="NTTB-app downloaden">
              <a href="https://apps.apple.com/nl/app/nttb/id1507799913" target="_blank" rel="noopener noreferrer">NTTB-app voor iPhone en iPad</a>
              <a href="https://play.google.com/store/apps/details?id=nl.nttb.dwf" target="_blank" rel="noopener noreferrer">NTTB-app voor Android</a>
            </div>
          </article>
          <article class="competition-card">
            <span class="competition-label">/ DOOR DE WEEK</span>
            <h3>Euregio DUO-competitie</h3>
            <p>In deze regionale competitie speel je met twee spelers tegen een duo van een andere vereniging. Per wedstrijd zijn er vijf partijen: iedere speler speelt twee enkelpartijen en samen speel je een dubbel. De wedstrijden en uitslagen zijn te volgen via TTapp.</p>
            <a class="competition-link" href="https://ttapp.nl/" target="_blank" rel="noopener noreferrer">Open TTapp in je browser <span aria-hidden="true">↗</span></a>
            <div class="app-links" aria-label="TTapp downloaden">
              <a href="https://apps.apple.com/nl/app/ttapp/id1028916533" target="_blank" rel="noopener noreferrer">TTapp voor iPhone en iPad</a>
              <a href="https://play.google.com/store/apps/details?id=nl.ttapp" target="_blank" rel="noopener noreferrer">TTapp voor Android</a>
            </div>
          </article>
        </div>
      </section>

      <NuxtLink to="/bestuur" class="text-link">Bekijk de bestuursleden <span aria-hidden="true">↗</span></NuxtLink>
    </section>
  </main>
</template>
