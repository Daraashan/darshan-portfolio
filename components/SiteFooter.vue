<template>
  <footer class="wrap">
    <div class="footer">
      <span>© {{ year }} Darshan Ruparel · Bangalore</span>
      <div class="right">
        <button class="pss" title="Summon the cats" @click="triggerCat">pss pss pss</button>
        <span class="sep">·</span>
        <button class="pss" @click="show">⌘K</button>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const year = new Date().getFullYear()
const { show } = useCommandMenu()
</script>

<style scoped>
.footer { display: flex; flex-wrap: wrap; gap: 12px; justify-content: space-between; align-items: center; padding-top: 32px; padding-bottom: 48px; border-top: 1px solid var(--line); font-size: 13px; color: var(--muted); }
.right { display: flex; align-items: center; gap: 10px; }
.pss { color: var(--muted); font-size: 13px; padding: 6px 0; transition: color .15s; }
.pss:hover { color: var(--text); }
.pss:last-child { font-family: var(--font-mono); font-size: 12px; }
.sep { color: var(--faint); }
</style>
