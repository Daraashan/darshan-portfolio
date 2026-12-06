<template>
  <header class="wrap header">
    <NuxtLink to="/" class="me" :aria-label="back ? 'Back to home' : 'Home'">
      <img src="/avatar.jpeg" alt="" class="avatar">
      <span>Darshan Ruparel</span>
    </NuxtLink>
    <nav aria-label="Main">
      <NuxtLink v-for="l in links" :key="l.to" :to="l.to" class="nav-link">{{ l.label }}</NuxtLink>
      <button class="icon-btn kbd" aria-label="Open command menu" title="Command menu" @click="show">⌘K</button>
      <button class="icon-btn" :aria-label="theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'" :title="theme === 'dark' ? 'Light mode' : 'Dark mode'" @click="toggle">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="8.5" /><path d="M12 3.5v17" /><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" /></svg>
      </button>
    </nav>
  </header>
</template>

<script setup lang="ts">
defineProps<{ back?: boolean }>()
const { theme, toggle } = useTheme()
const { show } = useCommandMenu()
const links = [
  { to: '/work/lead-to-demo', label: 'Work' },
  { to: '/automations', label: 'Automations' },
  { to: '/now', label: 'Now' },
]
</script>

<style scoped>
.header { display: flex; justify-content: space-between; align-items: center; gap: 16px; padding-top: 28px; padding-bottom: 28px; }
.me { display: inline-flex; align-items: center; gap: 10px; font-weight: 500; font-size: 14px; }
.avatar { width: 26px; height: 26px; border-radius: 50%; object-fit: cover; }
nav { display: flex; align-items: center; gap: 2px; }
.nav-link { font-size: 14px; color: var(--muted); padding: 8px 10px; border-radius: 8px; transition: color .15s, background .15s; }
.nav-link:hover { color: var(--text); background: var(--hover); }
.nav-link.router-link-active { color: var(--text); }
.icon-btn { display: inline-flex; align-items: center; justify-content: center; min-width: 36px; height: 36px; border-radius: 8px; color: var(--muted); transition: color .15s, background .15s; }
.icon-btn:hover { color: var(--text); background: var(--hover); }
.kbd { font-family: var(--font-mono); font-size: 12px; padding: 0 8px; margin-left: 6px; }
@media (max-width: 600px) {
  .nav-link { display: none; }
  .me span { display: none; }
}
</style>
