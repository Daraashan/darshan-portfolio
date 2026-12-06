<template>
  <p class="status mono">
    <span class="num">{{ time || '--:--' }} in Bangalore</span>
    <template v-if="weather"><span class="dot">·</span><span>{{ weather.temp }}°C, {{ weather.desc }}</span></template>
    <template v-if="track"><span class="dot">·</span><a :href="track.url" target="_blank" rel="noopener" class="song">{{ track.playing ? 'listening to' : 'last played' }} <span class="song-title">{{ track.title }}</span></a></template>
  </p>
</template>

<script setup lang="ts">
const { data: weather } = await useFetch('/api/weather')
const { data: track } = await useFetch('/api/spotify')
const time = ref('')
const tick = () => { time.value = new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' }) }
onMounted(() => {
  tick()
  const t = setInterval(tick, 10000)
  onUnmounted(() => clearInterval(t))
})
</script>

<style scoped>
.status { display: flex; flex-wrap: wrap; gap: 4px 8px; color: var(--muted); }
.dot { color: var(--faint); }
.song:hover .song-title { color: var(--accent); }
.song-title { color: var(--text-2); transition: color .15s; }
</style>
