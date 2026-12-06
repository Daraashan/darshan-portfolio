<template>
  <main>
    <SiteHeader back />

    <div class="wrap">
      <section class="page-hero">
        <span class="eyebrow">Automations</span>
        <h1 class="page-title">Things I stopped doing by hand. <span class="muted">Three chores that used to eat my week, and what runs them now.</span></h1>
      </section>

      <div class="stories">
        <article v-for="a in automations" :key="a.title" class="panel story">
          <header class="panel-top">
            <h2 class="story-title">{{ a.title }}</h2>
            <NuxtLink v-if="a.href" :to="a.href" class="mono see">full story <span class="arrow" aria-hidden="true">↗</span></NuxtLink>
          </header>
          <div class="ba">
            <div class="side before">
              <span class="tag mono"><span class="dot" />before</span>
              <p>{{ a.before }}</p>
            </div>
            <div class="side after">
              <span class="tag mono"><span class="dot" />after</span>
              <p>{{ a.after }}</p>
            </div>
          </div>
          <footer class="built mono">built with {{ a.builtWith.join(' · ') }}</footer>
        </article>
      </div>

      <section class="sect">
        <h2 class="sect-label">Fun stat</h2>
        <div class="stat">
          <p><span class="stat-num num">{{ formatCompact(tokens.monthTotal) }}</span> Claude tokens used in {{ monthName }} so far. This is where they go.</p>
          <div class="spark" aria-hidden="true">
            <span v-for="(d, i) in tokens.days" :key="d.date" :class="{ last: i === tokens.days.length - 1 }" :style="{ height: Math.max(8, (d.total / maxDay) * 100) + '%' }" :title="`${d.date}: ${formatCompact(d.total)}`" />
          </div>
        </div>
      </section>
    </div>

    <SiteFooter />
  </main>
</template>

<script setup lang="ts">
import tokens from '~/data/tokens.json'
import { automations } from '~/data/site'

useHead({ title: 'Automations · Darshan Ruparel' })
const maxDay = Math.max(1, ...tokens.days.map(d => d.total))
const monthName = new Date(tokens.month + '-01T00:00:00').toLocaleDateString('en-IN', { month: 'long' })
</script>

<style scoped>
.stories { display: flex; flex-direction: column; gap: 16px; padding-bottom: 56px; }
.story-title { font-size: 16px; font-weight: 500; letter-spacing: -0.01em; }
.panel-top { align-items: center; }
.see { color: var(--muted); transition: color .15s; }
.see:hover { color: var(--accent); }
.see .arrow { display: inline-block; transition: transform .2s var(--ease); }
.see:hover .arrow { transform: translate(2px, -2px); }
.ba { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
.side { padding: 18px 16px 20px; display: flex; flex-direction: column; gap: 10px; }
.side + .side { border-left: 1px solid var(--line); }
.side p { font-size: 14.5px; line-height: 1.6; }
.before p { color: var(--muted); }
.after p { color: var(--text); }
.after { background: color-mix(in srgb, var(--accent-soft) 45%, transparent); }
.tag { display: inline-flex; align-items: center; gap: 7px; color: var(--muted); }
.dot { width: 7px; height: 7px; border-radius: 50%; border: 1px solid var(--faint); }
.after .tag { color: var(--accent); }
.after .dot { background: var(--accent); border-color: var(--accent); }
.built { padding: 10px 16px; border-top: 1px solid var(--line); color: var(--faint); }
.stat { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 16px 24px; }
.stat p { color: var(--text-2); max-width: 380px; }
.stat-num { font-weight: 500; color: var(--text); }
.spark { display: flex; align-items: flex-end; gap: 3px; height: 28px; width: 140px; }
.spark span { flex: 1; background: var(--line-strong); border-radius: 1px; }
.spark span.last { background: var(--accent); }
@media (max-width: 600px) {
  .ba { grid-template-columns: minmax(0, 1fr); }
  .side + .side { border-left: none; border-top: 1px solid var(--line); }
}
</style>
