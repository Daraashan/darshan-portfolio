<template>
  <figure class="pipe" aria-label="Animated diagram of my lead-to-demo pipeline: Meta ad, Marg CRM, AI call, demo, HubSpot deal">
    <div class="pipe-top">
      <span class="mono status"><span class="pulse" />lead-to-demo</span>
      <span class="mono muted">simulated · runs like the real one</span>
    </div>

    <div class="track" :style="{ '--n': stations.length }">
      <div class="rail">
        <div class="rail-fill" :style="{ width: fill }" />
        <span class="packet" :class="{ hidden: resetting || active < 0 }" :style="{ left: fill }" />
      </div>
      <div v-for="(s, i) in stations" :key="s.name" class="station" :class="{ on: i <= active && !resetting, now: i === active && !resetting }">
        <span class="node" />
        <span class="s-name">{{ s.name }}</span>
        <span class="s-sub">{{ s.sub }}</span>
      </div>
    </div>

    <div class="log mono" aria-live="off">
      <div v-for="l in log" :key="l.id" class="log-line">
        <span class="t num">{{ l.t }}</span><span>{{ l.text }}</span>
      </div>
    </div>
  </figure>
</template>

<script setup lang="ts">
const stations = [
  { name: 'Meta ad', sub: 'form fill', event: 'new lead from a Meta lead form' },
  { name: 'Marg', sub: 'our CRM', event: 'scored and routed in Marg' },
  { name: 'AI call', sub: 'in minutes', event: 'AI agent calls back, qualifies' },
  { name: 'Demo', sub: 'AE desk', event: "demo booked on the AE's calendar" },
  { name: 'HubSpot', sub: 'deal', event: 'deal created in HubSpot' },
]
const active = ref(-1)
const resetting = ref(false)
const log = ref<{ id: number; t: string; text: string }[]>([])
let id = 0
const fill = computed(() => active.value < 0 ? '0%' : `${(active.value / (stations.length - 1)) * 100}%`)

const clock = () => new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Kolkata', hour12: false })
function push(text: string) {
  log.value = [...log.value, { id: id++, t: clock(), text }].slice(-3)
}

let timer: ReturnType<typeof setTimeout> | undefined
function tick() {
  if (active.value < stations.length - 1) {
    active.value++
    push(stations[active.value].event)
    timer = setTimeout(tick, active.value === stations.length - 1 ? 2600 : 1300)
  } else {
    resetting.value = true
    timer = setTimeout(() => {
      active.value = -1
      resetting.value = false
      timer = setTimeout(tick, 500)
    }, 450)
  }
}

onMounted(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    active.value = stations.length - 1
    stations.slice(-3).forEach(s => push(s.event))
    return
  }
  timer = setTimeout(tick, 600)
})
onUnmounted(() => clearTimeout(timer))
</script>

<style scoped>
.pipe { border: 1px solid var(--line); border-radius: 14px; background: var(--surface); overflow: hidden; }
.pipe-top { display: flex; justify-content: space-between; gap: 12px; flex-wrap: wrap; padding: 12px 16px; border-bottom: 1px solid var(--line); }
.status { display: inline-flex; align-items: center; gap: 8px; color: var(--text); }
.pulse { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 0 0 var(--accent); animation: ping 2s ease-out infinite; }
@keyframes ping { 0% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--accent) 55%, transparent); } 100% { box-shadow: 0 0 0 7px transparent; } }

.track { position: relative; display: grid; grid-template-columns: repeat(var(--n), minmax(0, 1fr)); padding: 28px 0 22px; }
.rail { position: absolute; top: 33px; left: calc(100% / var(--n) / 2); right: calc(100% / var(--n) / 2); height: 1px; background: var(--line-strong); }
.rail-fill { height: 100%; background: var(--accent); transition: width 1.1s var(--ease); }
.rail { z-index: 0; }
.packet { position: absolute; top: -9px; width: 19px; height: 19px; margin-left: -9.5px; border-radius: 50%; background: color-mix(in srgb, var(--accent) 22%, transparent); transition: left 1.1s var(--ease), opacity .3s; pointer-events: none; }
.packet::after { content: ''; position: absolute; inset: 6px; border-radius: 50%; background: var(--accent); }
.packet.hidden { opacity: 0; }
.station { position: relative; display: flex; flex-direction: column; align-items: center; gap: 2px; text-align: center; }
.node { width: 11px; height: 11px; border-radius: 3px; border: 1px solid var(--line-strong); background: var(--surface); margin-bottom: 12px; transition: background .35s, border-color .35s, transform .35s var(--ease); position: relative; z-index: 1; }
.station.on .node { background: var(--accent); border-color: var(--accent); }
.station.now .node { transform: scale(1.25); }
.s-name { font-size: 13px; font-weight: 500; color: var(--muted); transition: color .35s; }
.station.on .s-name { color: var(--text); }
.s-sub { font-family: var(--font-mono); font-size: 11px; color: var(--faint); }

.log { border-top: 1px solid var(--line); padding: 12px 16px; height: 84px; display: flex; flex-direction: column; justify-content: flex-end; gap: 4px; color: var(--muted); overflow: hidden; }
.log-line { display: flex; gap: 12px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.log-line:last-child { color: var(--text); }
.t { color: var(--faint); }
.log-line:last-child { animation: line-in .35s var(--ease); }
@keyframes line-in { from { opacity: 0; transform: translateY(4px); } }

@media (max-width: 520px) {
  .s-sub { display: none; }
  .s-name { font-size: 12px; }
}
</style>
