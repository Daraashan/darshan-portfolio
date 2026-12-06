<template>
  <div v-if="films?.length" class="films">
    <a v-for="film in films" :key="film.url" :href="film.url" target="_blank" rel="noopener" class="film" :title="`${film.title} (${film.year})`">
      <div class="poster">
        <img v-if="film.image" :src="film.image" :alt="film.title" loading="lazy">
        <span v-else>{{ film.title }}</span>
      </div>
      <span class="rating mono">{{ film.rating || '·' }}</span>
    </a>
  </div>
</template>

<script setup lang="ts">
const { data: films } = await useFetch('/api/letterboxd')
</script>

<style scoped>
.films { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 8px; width: 100%; }
.film { display: flex; flex-direction: column; gap: 6px; }
.poster { aspect-ratio: 2 / 3; border-radius: 6px; overflow: hidden; background: var(--hover); box-shadow: inset 0 0 0 1px var(--line); display: flex; align-items: center; justify-content: center; padding: 4px; font-size: 11px; color: var(--muted); text-align: center; }
.poster img { width: 100%; height: 100%; object-fit: cover; margin: -4px; width: calc(100% + 8px); height: calc(100% + 8px); max-width: none; transition: transform .4s var(--ease); }
.film:hover img { transform: translateY(-3px); }
.rating { color: var(--muted); font-size: 11px; }
@media (max-width: 640px) { .films { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
</style>
