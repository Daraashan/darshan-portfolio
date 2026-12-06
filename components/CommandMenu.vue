<template>
  <Teleport to="body">
    <Transition name="cmdk">
      <div v-if="open" class="backdrop" @click.self="hide">
        <div class="panel" role="dialog" aria-modal="true" aria-label="Command menu" @keydown="onKey">
          <label class="search">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
            <input ref="input" v-model="query" type="text" placeholder="Jump to a page or do something…" aria-label="Search" aria-controls="cmdk-list" :aria-activedescendant="`cmdk-${active}`">
            <kbd>esc</kbd>
          </label>
          <div id="cmdk-list" class="list" role="listbox">
            <template v-for="group in groups" :key="group.name">
              <div v-if="group.items.length" class="group">{{ group.name }}</div>
              <button
                v-for="item in group.items" :id="`cmdk-${item.index}`" :key="item.label"
                class="item" :class="{ on: item.index === active }" role="option" :aria-selected="item.index === active"
                @mouseenter="active = item.index" @click="run(item)">
                <span>{{ item.label }}</span><span class="hint">{{ item.hint }}</span>
              </button>
            </template>
            <p v-if="!flat.length" class="empty">Nothing matches. Try "work" or "email".</p>
          </div>
          <div class="foot"><span>↑↓ to move</span><span>↵ to open</span><span class="secret">type "cook" for a surprise</span></div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
type Item = { label: string; hint: string; group: string; run: () => void; index?: number }
const { open, hide } = useCommandMenu()
const { toggle } = useTheme()
const { copy, copied } = useCopyEmail()
const router = useRouter()
const query = ref('')
const active = ref(0)
const input = ref<HTMLInputElement | null>(null)

const go = (to: string) => () => router.push(to)
const all = reactive<Item[]>([
  { group: 'Pages', label: 'Home', hint: '/', run: go('/') },
  { group: 'Pages', label: 'Lead-to-demo machine', hint: 'case study', run: go('/work/lead-to-demo') },
  { group: 'Pages', label: 'Automations', hint: 'before / after', run: go('/automations') },
  { group: 'Pages', label: 'Now', hint: '/now', run: go('/now') },
  { group: 'Actions', label: 'Copy email', hint: 'C', run: () => copy() },
  { group: 'Actions', label: 'Toggle dark mode', hint: 'D', run: () => toggle() },
  { group: 'Actions', label: 'Open LinkedIn', hint: '↗', run: () => window.open('https://www.linkedin.com/in/darshan-ruparel/', '_blank') },
  { group: 'Actions', label: 'Summon the cats', hint: 'pss pss', run: () => triggerCat() },
])

const flat = computed(() => {
  const q = query.value.trim().toLowerCase()
  return all.filter(i => `${i.label} ${i.hint}`.toLowerCase().includes(q)).map((i, index) => ({ ...i, index }))
})
const groups = computed(() => ['Pages', 'Actions'].map(name => ({ name, items: flat.value.filter(i => i.group === name) })))
watch(query, () => (active.value = 0))

function run(item: Item) {
  item.run()
  if (item.label !== 'Copy email') hide()
  else setTimeout(hide, 600)
}
function onKey(e: KeyboardEvent) {
  const n = flat.value.length
  if (e.key === 'ArrowDown') { e.preventDefault(); if (n) active.value = (active.value + 1) % n }
  else if (e.key === 'ArrowUp') { e.preventDefault(); if (n) active.value = (active.value - 1 + n) % n }
  else if (e.key === 'Enter') { e.preventDefault(); const item = flat.value[active.value]; if (item) run(item) }
}

let lastFocus: Element | null = null
watch(open, async (v) => {
  if (v) {
    lastFocus = document.activeElement
    query.value = ''
    await nextTick()
    input.value?.focus()
  } else {
    (lastFocus as HTMLElement | null)?.focus?.()
  }
})

onMounted(() => {
  const handler = (e: KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); open.value = !open.value }
    else if (e.key === 'Escape' && open.value) hide()
  }
  window.addEventListener('keydown', handler)
  onUnmounted(() => window.removeEventListener('keydown', handler))
})
watch(copied, (v) => {
  const item = all.find(i => i.label === 'Copy email')
  if (item) item.hint = v ? 'copied ✓' : 'C'
})
</script>

<style scoped>
.backdrop { position: fixed; inset: 0; z-index: 100002; background: rgba(10, 10, 9, .35); backdrop-filter: blur(2px); display: flex; justify-content: center; align-items: flex-start; padding: 12vh 16px 16px; }
.panel { width: 100%; max-width: 580px; background: var(--surface); border: 1px solid var(--line); border-radius: 14px; box-shadow: 0 1px 2px rgba(0,0,0,.06), 0 24px 60px -12px rgba(0, 0, 0, .3); overflow: hidden; display: flex; flex-direction: column; max-height: 70vh; }
.search { display: flex; align-items: center; gap: 12px; padding: 0 20px; height: 60px; border-bottom: 1px solid var(--line); color: var(--muted); }
.search input { flex: 1; border: none; background: transparent; font: 16px var(--font-sans); color: var(--text); outline: none; }
kbd { font-family: var(--font-sans); font-size: 12px; padding: 2px 8px; border: 1px solid var(--line); border-radius: 6px; }
.list { overflow-y: auto; padding: 8px; }
.group { padding: 10px 12px 6px; font-size: 13px; color: var(--muted); }
.item { width: 100%; display: flex; justify-content: space-between; align-items: center; height: 44px; padding: 0 12px; border: none; border-radius: 10px; background: none; font-size: 15px; text-align: left; cursor: pointer; }
.item.on { background: var(--hover); }
.hint { font-size: 13px; color: var(--faint); }
.empty { padding: 40px 12px; text-align: center; color: var(--muted); font-size: 15px; }
.foot { display: flex; gap: 16px; padding: 10px 20px; border-top: 1px solid var(--line); font-size: 12px; color: var(--faint); }
.secret { margin-left: auto; }
.cmdk-enter-active { transition: opacity .18s ease-out; }
.cmdk-leave-active { transition: opacity .14s ease-in; }
.cmdk-enter-active .panel { transition: transform .18s var(--ease); }
.cmdk-enter-from, .cmdk-leave-to { opacity: 0; }
.cmdk-enter-from .panel { transform: scale(.97) translateY(-6px); }
@media (max-width: 520px) { .secret { display: none; } }
</style>
