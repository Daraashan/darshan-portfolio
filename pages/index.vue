<template>
  <main>
    <SiteHeader />

    <section class="wrap hero">
      <h1 class="hero-title">
        I build the machines that bring deals in.
        <span class="muted">Growth at Pazy. Before that, the first sales hire at DevDynamics.</span>
      </h1>
      <p class="hero-body">Lead-gen, outbound and paid, wired together with a lot of Claude. Off the clock it's cooking, films and long walks around Bangalore.</p>
      <StatusLine />
      <PipelineLive class="hero-pipe" />
      <div class="hero-ctas">
        <NuxtLink to="/work/lead-to-demo" class="btn-primary">How I built this <span aria-hidden="true">→</span></NuxtLink>
        <button class="btn-ghost" @click="copy">{{ copied ? 'Email copied ✓' : 'Copy my email' }}</button>
      </div>
    </section>

    <div class="wrap">
      <section ref="r1" class="sect reveal" :class="{ in: s1 }">
        <h2 class="sect-label">Work</h2>
        <div>
          <component :is="w.href ? NuxtLink : 'div'" v-for="w in work" :key="w.title" :to="w.href || undefined" class="row work-row">
            <span class="work-left"><span class="row-title">{{ w.title }}</span><span class="row-sub">{{ w.sub }}</span></span>
            <span class="row-meta">{{ w.meta }} <span v-if="w.href" class="arrow" aria-hidden="true">↗</span></span>
          </component>
        </div>
      </section>

      <section ref="r2" class="sect reveal" :class="{ in: s2 }">
        <h2 class="sect-label">Experience</h2>
        <div>
          <div v-for="e in experience" :key="e.company" class="row work-row">
            <span class="work-left"><span class="row-title">{{ e.role }}</span><span class="row-sub">{{ e.company }}</span></span>
            <span class="row-meta">{{ e.dates }}</span>
          </div>
        </div>
      </section>

      <section ref="r6" class="sect reveal" :class="{ in: s6 }">
        <h2 class="sect-label">Reading</h2>
        <div>
          <p class="sect-lede">What shaped how I do growth.</p>
          <div v-for="b in reading" :key="b.title" class="row work-row">
            <span class="work-left"><span class="row-title">{{ b.title }} <span class="row-sub">· {{ b.author }}</span></span><span class="row-sub">{{ b.why }}</span></span>
            <span class="row-meta mono">{{ b.type.toLowerCase() }}</span>
          </div>
        </div>
      </section>

      <section ref="r3" class="sect reveal" :class="{ in: s3 }">
        <h2 class="sect-label">Seen lately</h2>
        <div class="photos">
          <button v-for="(p, i) in photos" :key="p" class="photo" :aria-label="`Open photo ${i + 1}`" @click="lightbox = i">
            <img :src="p" alt="" loading="lazy">
          </button>
        </div>
      </section>

      <section ref="r4" class="sect reveal" :class="{ in: s4 }">
        <h2 class="sect-label">Watching</h2>
        <div class="stack-gap">
          <Letterboxd />
          <a href="https://letterboxd.com/darshanfinn" target="_blank" rel="noopener" class="mono muted link">more on Letterboxd ↗</a>
        </div>
      </section>

      <section ref="r5" class="sect reveal" :class="{ in: s5 }">
        <h2 class="sect-label">Go experience</h2>
        <div>
          <button v-for="r in recs" :key="r.title" class="row rec" @click="toggleRec(r.title)">
            <span class="rec-body">
              <Transition name="swap" mode="out-in">
                <span v-if="openRec === r.title" :key="quote(r)" class="rec-quote">“{{ quote(r) }}”</span>
                <span v-else key="t"><span class="row-title">{{ r.title }}</span> <span class="row-sub">· {{ r.meta }}</span></span>
              </Transition>
            </span>
            <span class="row-meta mono">{{ openRec === r.title ? 'tap again' : r.type.toLowerCase() }}</span>
          </button>
        </div>
      </section>

      <section id="contact" ref="r7" class="sect reveal" :class="{ in: s7 }">
        <h2 class="sect-label">Contact</h2>
        <div>
          <p class="contact-lede">Growth chat, a book rec or a film rec. I reply.</p>
          <button class="row contact-row" @click="copy">
            <span class="row-title">{{ EMAIL }}</span><span class="row-meta mono">{{ copied ? 'copied ✓' : 'copy' }}</span>
          </button>
          <a v-for="c in contacts" :key="c.label" :href="c.href" target="_blank" rel="noopener" class="row contact-row">
            <span class="row-title">{{ c.label }}</span><span class="row-meta">{{ c.handle }} <span class="arrow" aria-hidden="true">↗</span></span>
          </a>
        </div>
      </section>
    </div>

    <SiteFooter />

    <Teleport to="body">
      <Transition name="fade">
        <div v-if="lightbox !== null" class="lightbox" role="dialog" aria-modal="true" aria-label="Photo" @click.self="lightbox = null">
          <button class="lb-btn lb-close" aria-label="Close" @click="lightbox = null">✕</button>
          <button class="lb-btn lb-prev" aria-label="Previous photo" @click="step(-1)">‹</button>
          <img :src="photos[lightbox]" alt="" class="lb-img">
          <button class="lb-btn lb-next" aria-label="Next photo" @click="step(1)">›</button>
        </div>
      </Transition>
    </Teleport>
  </main>
</template>

<script setup lang="ts">
import { experience, photos, recs, reading } from '~/data/site'

const NuxtLink = resolveComponent('NuxtLink')
const { copied, copy } = useCopyEmail()

const work = [
  { title: 'Lead-to-demo machine', sub: 'Meta ads to AI callbacks to booked demos, end to end', meta: 'Pazy · 2025', href: '/work/lead-to-demo' },
  { title: 'Things I stopped doing by hand', sub: 'Three chores that now run themselves, before and after', meta: 'Automations', href: '/automations' },
  { title: 'Outbound from zero', sub: 'First sales hire: ICP, lists, sequences, first meetings', meta: 'DevDynamics · 2024', href: '' },
]
const contacts = [
  { label: 'LinkedIn', handle: 'darshan-ruparel', href: 'https://www.linkedin.com/in/darshan-ruparel/' },
  { label: 'X', handle: '@darshanfin', href: 'https://x.com/darshanfin' },
  { label: 'GitHub', handle: '@Daraashan', href: 'https://github.com/Daraashan' },
]

const { el: r1, shown: s1 } = useReveal()
const { el: r2, shown: s2 } = useReveal()
const { el: r3, shown: s3 } = useReveal()
const { el: r4, shown: s4 } = useReveal()
const { el: r5, shown: s5 } = useReveal()
const { el: r6, shown: s6 } = useReveal()
const { el: r7, shown: s7 } = useReveal()

const lightbox = ref<number | null>(null)
const step = (d: number) => { if (lightbox.value !== null) lightbox.value = (lightbox.value + d + photos.length) % photos.length }
onMounted(() => {
  const onKey = (e: KeyboardEvent) => {
    if (lightbox.value === null) return
    if (e.key === 'Escape') lightbox.value = null
    if (e.key === 'ArrowRight') step(1)
    if (e.key === 'ArrowLeft') step(-1)
  }
  window.addEventListener('keydown', onKey)
  onUnmounted(() => window.removeEventListener('keydown', onKey))
})

const openRec = ref<string | null>(null)
const recIndex = ref<Record<string, number>>({})
function toggleRec(title: string) {
  if (openRec.value === title) {
    const r = recs.find(x => x.title === title)!
    recIndex.value[title] = ((recIndex.value[title] ?? 0) + 1) % r.quotes.length
  } else openRec.value = title
}
const quote = (r: typeof recs[number]) => r.quotes[recIndex.value[r.title] ?? 0]
</script>

<style scoped>
.hero { padding-top: 64px; padding-bottom: 72px; display: flex; flex-direction: column; gap: 20px; }
.hero-title { font-size: clamp(30px, 5vw, 42px); font-weight: 500; line-height: 1.12; letter-spacing: -0.035em; max-width: 640px; }
.hero-title .muted { display: block; color: var(--muted); }
.hero-body { font-size: 16px; color: var(--text-2); max-width: 560px; }
.hero-pipe { margin-top: 20px; }
.hero-ctas { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
.btn-primary, .btn-ghost { display: inline-flex; align-items: center; gap: 8px; height: 40px; padding: 0 16px; border-radius: 10px; font-size: 14px; font-weight: 500; transition: background .15s, color .15s, transform .15s var(--ease); }
.btn-primary { background: var(--text); color: var(--bg); }
.btn-primary:hover { background: var(--accent); color: #fff; }
.btn-ghost { color: var(--text-2); }
.btn-ghost:hover { background: var(--hover); color: var(--text); }
.btn-primary:active, .btn-ghost:active { transform: scale(.98); }

.work-row { align-items: center; }
.work-left { display: flex; flex-direction: column; min-width: 0; }
.stack-gap { display: flex; flex-direction: column; gap: 14px; align-items: flex-start; }

.photos { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 8px; }
.photo { aspect-ratio: 3 / 4; border-radius: 8px; overflow: hidden; background: var(--hover); cursor: zoom-in; }
.photo img { width: 100%; height: 100%; object-fit: cover; transition: transform .5s var(--ease); }
.photo:hover img { transform: scale(1.05); }

.rec { width: 100%; text-align: left; }
.rec:hover .row-title { color: var(--accent); }
.rec-body { min-width: 0; }
.rec-quote { color: var(--text); }
.swap-enter-active, .swap-leave-active { transition: opacity .18s, transform .18s; }
.swap-enter-from { opacity: 0; transform: translateY(3px); }
.swap-leave-to { opacity: 0; transform: translateY(-3px); }

.sect-lede { color: var(--muted); margin-bottom: 14px; }
.sect-lede + .row { border-top: 1px solid var(--line); padding-top: 14px; }

.contact-lede { color: var(--text-2); margin-bottom: 14px; }
.contact-row { width: 100%; text-align: left; }
.contact-row:first-of-type { padding-top: 14px; border-top: 1px solid var(--line); }
.contact-row:hover .row-title { color: var(--accent); }

.lightbox { position: fixed; inset: 0; z-index: 100001; background: rgba(8, 8, 7, .94); display: flex; align-items: center; justify-content: center; }
.lb-img { max-width: 90vw; max-height: 88vh; object-fit: contain; border-radius: 6px; }
.lb-btn { position: absolute; color: #fff; opacity: .6; width: 56px; height: 56px; font-size: 20px; }
.lb-btn:hover { opacity: 1; }
.lb-close { top: 16px; right: 16px; }
.lb-prev, .lb-next { top: 50%; transform: translateY(-50%); font-size: 40px; }
.lb-prev { left: 8px; } .lb-next { right: 8px; }
.fade-enter-active, .fade-leave-active { transition: opacity .2s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

@media (max-width: 640px) {
  .hero { padding-top: 32px; padding-bottom: 48px; }
  .photos { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .photo:nth-child(n + 4) { display: none; }
  .work-row { flex-direction: column; align-items: flex-start; gap: 4px; }
}
</style>
