<template>
  <main>
    <SiteHeader back />

    <div class="wrap">
      <section class="page-hero">
        <span class="eyebrow"><span class="dot" />updated {{ updatedLabel }}</span>
        <h1 class="page-title">Now. <span class="muted">What has my attention this month.</span></h1>
      </section>

      <section class="sect">
        <h2 class="sect-label">This month</h2>
        <div>
          <div v-for="i in now.items" :key="i.label" class="row now-row">
            <span class="now-label">{{ i.label }}</span>
            <span class="now-main"><span class="row-title">{{ i.title }}</span><span class="row-sub">{{ i.note }}</span></span>
          </div>
        </div>
      </section>

      <section v-if="track || film" class="sect">
        <h2 class="sect-label">Live</h2>
        <div>
          <a v-if="track" :href="track.url" target="_blank" rel="noopener" class="row now-row">
            <span class="now-label">{{ track.playing ? 'Playing' : 'Last played' }}</span>
            <span class="now-main"><span class="row-title">{{ track.title }}</span><span class="row-sub">{{ track.artist }}</span></span>
          </a>
          <a v-if="film" :href="film.url" target="_blank" rel="noopener" class="row now-row">
            <span class="now-label">Last watched</span>
            <span class="now-main"><span class="row-title">{{ film.title }} <span class="row-sub">{{ film.year }}</span></span><span class="row-sub mono">{{ film.rating || 'no rating yet' }}</span></span>
          </a>
        </div>
      </section>

      <p class="foot muted">Inspired by <a href="https://nownownow.com" target="_blank" rel="noopener" class="link">nownownow.com</a></p>
    </div>

    <SiteFooter />
  </main>
</template>

<script setup lang="ts">
import { now } from '~/data/site'

useHead({ title: 'Now · Darshan Ruparel' })
const { data: track } = await useFetch('/api/spotify')
const { data: films } = await useFetch('/api/letterboxd')
const film = computed(() => films.value?.[0])

const updatedLabel = computed(() => {
  const days = Math.floor((Date.now() - new Date(now.updated + 'T12:00:00+05:30').getTime()) / 86400000)
  if (days <= 0) return 'today'
  if (days === 1) return 'yesterday'
  if (days < 30) return `${days} days ago`
  return new Date(now.updated).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
})
</script>

<style scoped>
.eyebrow { display: inline-flex; align-items: center; gap: 8px; }
.dot { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); }
.now-row { justify-content: flex-start; gap: 24px; }
.now-label { flex: 0 0 150px; color: var(--muted); }
.now-main { display: flex; flex-direction: column; min-width: 0; }
a.now-row:hover .row-title { color: var(--accent); }
.foot { padding: 0 0 48px; font-size: 13px; }
@media (max-width: 640px) { .now-row { flex-direction: column; gap: 2px; } .now-label { flex: none; } }
</style>
