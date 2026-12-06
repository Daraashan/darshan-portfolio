<template>
  <main>
    <SiteHeader back />

    <div class="wrap">
      <section class="page-hero">
        <span class="eyebrow">Case study · Pazy · 2025–now</span>
        <h1 class="page-title">The lead-to-demo machine. <span class="muted">A Meta lead becomes a booked demo without anyone touching a spreadsheet.</span></h1>
      </section>

      <PipelineLive />

      <dl class="facts">
        <div v-for="f in facts" :key="f.big" class="fact"><dt>{{ f.big }}</dt><dd>{{ f.small }}</dd></div>
      </dl>

      <section class="sect">
        <h2 class="sect-label">The problem</h2>
        <div class="prose"><p>Meta leads came in fast and went cold faster. By the time someone called back, the finance head had moved on. And the numbers lived in a pile of sheets nobody wanted to open.</p></div>
      </section>
      <section class="sect">
        <h2 class="sect-label">What I built</h2>
        <div class="prose">
          <p>Marg, our in-house CRM, pulls every lead in. An AI voice agent calls back within minutes and qualifies. Booked demos land on each AE's desk, and when a deal is real it's created in HubSpot from the same row.</p>
          <p>On top, Claude skills read the demo tracker and campaign data every morning, so the numbers show up without anyone asking for them.</p>
        </div>
      </section>
      <section class="sect">
        <h2 class="sect-label">What I'd change</h2>
        <div class="prose"><p>Speed to lead beats a perfect pitch. If I started again, the AI callback goes in first and everything else gets polished after.</p></div>
      </section>

      <section class="sect">
        <h2 class="sect-label">Next</h2>
        <div>
          <NuxtLink to="/automations" class="row"><span class="row-title">Things I stopped doing by hand</span><span class="row-meta"><span class="arrow">↗</span></span></NuxtLink>
          <NuxtLink to="/#contact" class="row"><span class="row-title">Want one of these? Say hi</span><span class="row-meta"><span class="arrow">↗</span></span></NuxtLink>
        </div>
      </section>
    </div>

    <SiteFooter />
  </main>
</template>

<script setup lang="ts">
useHead({ title: 'Lead-to-demo machine · Darshan Ruparel' })
const facts = [
  { big: 'Minutes', small: 'form fill to first call' },
  { big: 'One desk', small: "every AE's meetings" },
  { big: 'Daily', small: 'numbers, nobody asks' },
  { big: 'Zero', small: 'spreadsheets passed around' },
]
</script>

<style scoped>
.facts { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); margin: 32px 0 24px; border-top: 1px solid var(--line); }
.fact { padding: 18px 16px 0 0; }
.fact + .fact { padding-left: 16px; border-left: 1px solid var(--line); }
.fact dt { font-size: 20px; font-weight: 500; letter-spacing: -0.02em; }
.fact dd { font-size: 13px; color: var(--muted); }
@media (max-width: 640px) {
  .facts { grid-template-columns: repeat(2, minmax(0, 1fr)); row-gap: 16px; }
  .fact:nth-child(3) { padding-left: 0; border-left: none; }
}
</style>
