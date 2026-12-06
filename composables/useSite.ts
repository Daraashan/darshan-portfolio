export const EMAIL = 'darshanruparel420@gmail.com'

export function useTheme() {
  const theme = useState<'light' | 'dark'>('theme', () => 'light')
  onMounted(() => {
    theme.value = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'
  })
  function toggle() {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
    document.documentElement.setAttribute('data-theme', theme.value)
    try { localStorage.setItem('theme', theme.value) } catch {}
  }
  return { theme, toggle }
}

export function useCommandMenu() {
  const open = useState('cmdk-open', () => false)
  return { open, show: () => (open.value = true), hide: () => (open.value = false) }
}

export function useCopyEmail() {
  const copied = ref(false)
  async function copy() {
    try { await navigator.clipboard.writeText(EMAIL) } catch {}
    copied.value = true
    setTimeout(() => (copied.value = false), 2000)
  }
  return { copied, copy }
}

/** Fades an element in the first time it scrolls into view. */
export function useReveal() {
  const el = ref<HTMLElement | null>(null)
  const shown = ref(false)
  onMounted(() => {
    if (!el.value || !('IntersectionObserver' in window)) { shown.value = true; return }
    const ob = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { shown.value = true; ob.disconnect() }
    }, { threshold: 0.08 })
    ob.observe(el.value)
  })
  return { el, shown }
}

export function formatCompact(n: number) {
  return new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: n >= 1e9 ? 2 : 0 }).format(n)
}
