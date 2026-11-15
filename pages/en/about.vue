<script setup lang="ts">
useSeoMeta({
  title: 'About the club | TTV Maastricht',
  description: 'Meet TTV Maastricht, a friendly table tennis club for recreational and competitive players, founded in 1967.'
})
</script>

<template>
  <main class="info-page">
    <section class="shell section">
      <div class="kicker">/ EST. 1967</div>
      <div class="page-heading">
        <h1>About the club</h1>
        <p>Sport, fun and a place for everyone who enjoys table tennis.</p>
      </div>
      <div class="club-about club-about-page">
        <div>
          <h2>A place at the table for everyone</h2>
          <p>TTV Maastricht is a club for everyone who enjoys table tennis: recreational or competitive, beginner or experienced. We bring sport and good company together.</p>
          <p>The club was founded in 1967. Our hall in Caberg was recently renovated and can accommodate up to eight tables. There is also space to relax together after playing.</p>
          <NuxtLink to="/en/try-it" class="text-link">Come and try it out <span>↗</span></NuxtLink>
        </div>
        <img src="/images/vernieuwde-sportzaal-origineel.jpg" alt="Renovated TTV Maastricht sports hall" loading="lazy">
      </div>
      <div class="club-facts">
        <div><strong>1967</strong><span>Founded</span></div>
        <div><strong>NTTB</strong><span>Affiliated club</span></div>
        <div><strong>Caberg</strong><span>Maastricht</span></div>
      </div>

      <section class="competition-section" aria-labelledby="competition-heading">
        <div class="kicker">/ PLAYING IN COMPETITIONS</div>
        <h2 id="competition-heading">Two ways to play matches</h2>
        <p class="competition-intro">At TTV Maastricht you can join the NTTB competition on Saturdays or the regional Euregio DUO competition on weekdays. Each competition has its own format and levels.</p>
        <div class="competition-grid">
          <article class="competition-card">
            <span class="competition-label">/ SATURDAYS</span>
            <h3>NTTB competition</h3>
            <p>In the regular senior competition, teams play in a trio format: three players face a team from another club. Each fixture consists of ten individual matches. The NTTB also runs a separate DUO competition for youth players.</p>
            <a class="competition-link" href="https://limburg.nttb.nl/wedstrijdsport/competitie/afdelingscompetitie-nttb/" target="_blank" rel="noopener noreferrer">NTTB fixtures, results and standings <span aria-hidden="true">↗</span></a>
            <p class="competition-app-note">The official NTTB app includes competition information and the digital match form.</p>
            <div class="app-links" aria-label="Download the NTTB app">
              <a href="https://apps.apple.com/nl/app/nttb/id1507799913" target="_blank" rel="noopener noreferrer">NTTB app for iPhone and iPad</a>
              <a href="https://play.google.com/store/apps/details?id=nl.nttb.dwf" target="_blank" rel="noopener noreferrer">NTTB app for Android</a>
            </div>
          </article>
          <article class="competition-card">
            <span class="competition-label">/ WEEKDAYS</span>
            <h3>Euregio DUO competition</h3>
            <p>This regional competition is played by two-player teams against another club. Each fixture has five individual matches: each player plays two singles and the pair plays one doubles match. Fixtures and results are available in TTapp.</p>
            <a class="competition-link" href="https://ttapp.nl/" target="_blank" rel="noopener noreferrer">Open TTapp in your browser <span aria-hidden="true">↗</span></a>
            <div class="app-links" aria-label="Download TTapp">
              <a href="https://apps.apple.com/nl/app/ttapp/id1028916533" target="_blank" rel="noopener noreferrer">TTapp for iPhone and iPad</a>
              <a href="https://play.google.com/store/apps/details?id=nl.ttapp" target="_blank" rel="noopener noreferrer">TTapp for Android</a>
            </div>
          </article>
        </div>
      </section>

      <NuxtLink to="/en/board" class="text-link">Meet the board members <span aria-hidden="true">↗</span></NuxtLink>
    </section>
  </main>
</template>
