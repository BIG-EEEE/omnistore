import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play, Smartphone, Star, Zap } from 'lucide-react'
import SmartImage from './SmartImage'
import { cn, money } from '../lib/utils'

/* Hero after the Skot reference, as a carousel. The headline and the ratings stay put; the grey panel changes slide by
   slide. A slide with a cut-out (the scooter) lets the product rise above the panel; a slide with a photo fills the panel.
   The panel has a stepped top edge with curved corners (a concave curve at the step, a rounded corner above it).
   Every word and number comes from the product data. */

const R = '2rem' // corner radius used by the panel and its curves

function Slide({ product, next, onNext }) {
  return (
    <>
      {/* The panel itself, plain grey. */}
      <div className="absolute inset-0 rounded-[2rem] bg-panel" style={{ borderRadius: R }} />

      {/* The step in the top edge: a bite out of the top-left, curved where it meets the panel. */}
      <div className="pointer-events-none absolute left-0 top-0 z-10 hidden h-16 w-[50%] bg-canvas lg:block" style={{ borderBottomRightRadius: R }} aria-hidden="true" />
      <div
        className="pointer-events-none absolute left-0 top-16 z-10 hidden size-8 lg:block"
        style={{ background: 'radial-gradient(circle at 100% 100%, transparent 31.5px, var(--color-canvas) 32px)' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-0 z-10 hidden size-8 lg:block"
        style={{ left: '50%', background: 'radial-gradient(circle at 100% 100%, transparent 31.5px, var(--color-canvas) 32px)' }}
        aria-hidden="true"
      />

      {/* The product: a transparent cut-out, in front of everything, breaking out above the panel. */}
      <SmartImage
        src={product.heroImage}
        alt={product.title}
        className="absolute -top-10 left-1/2 z-20 h-[112%] max-h-[42rem] w-auto max-w-[62%] -translate-x-1/2 object-contain sm:-top-24 sm:max-w-[78%] sm:-translate-x-[28%] lg:-top-32 lg:h-[132%]"
      />

      {/* Name and blurb, bottom-left, with a curved corner into the panel and the round arrow. */}
      <div className="absolute bottom-0 left-0 z-30 w-full max-w-sm bg-canvas p-5 sm:p-7" style={{ borderTopRightRadius: R, borderBottomLeftRadius: R }}>
        {/* Rounds the panel's left edge where the card starts, so that side is curved too. */}
        <span className="pointer-events-none absolute -top-8 left-0 size-8" style={{ background: 'radial-gradient(circle at 100% 0, transparent 31.5px, var(--color-canvas) 32px)' }} aria-hidden="true" />
        <p className="text-3xl font-medium tracking-tight">{product.title}</p>
        <p className="mt-0.5 text-sm text-muted">{product.category}</p>
        <p className="mt-4 max-w-[26ch] text-sm leading-relaxed">From {money(product.price)}. Rated {product.rating.toFixed(1)} by buyers, ready to ship.</p>
      </div>
      <div
        className="pointer-events-none absolute bottom-0 z-30 hidden size-8 sm:block"
        style={{ left: '24rem', background: 'radial-gradient(circle at 100% 0, transparent 31.5px, var(--color-canvas) 32px)' }}
        aria-hidden="true"
      />
      <a href="#products" aria-label={`Shop ${product.title}`} className="absolute bottom-6 right-6 z-40 grid size-14 place-items-center rounded-full bg-accent text-white shadow-float transition-transform duration-200 hover:scale-105 active:scale-95 sm:bottom-9 sm:right-auto sm:left-[22rem]">
        <ArrowUpRight className="size-5" strokeWidth={1.75} />
      </a>

      {/* The next slide, as a small card bottom-right. */}
      {next && (
        <button type="button" onClick={onNext} aria-label={`Next: ${next.title}`} className="absolute bottom-4 right-4 z-30 hidden w-64 items-center gap-3 rounded-3xl bg-surface/90 p-3 text-left transition-colors hover:bg-surface sm:flex sm:bottom-6 sm:right-6">
          <span className="size-16 shrink-0 overflow-hidden rounded-2xl bg-tile">
            <SmartImage src={next.image} alt="" className={cn('size-full', next.cutout ? 'object-contain p-1' : 'object-cover')} />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-medium">{next.title}</span>
            <span className="block truncate text-xs text-muted">{next.category}</span>
          </span>
        </button>
      )}
    </>
  )
}

export default function Hero({ products }) {
  const slides = products.filter((p) => p.heroImage).sort((a, b) => Number(Boolean(b.cutout)) - Number(Boolean(a.cutout)))
  const n = slides.length
  const [[index, dir], setPage] = useState([0, 1])
  const [playing, setPlaying] = useState(true)
  const [hover, setHover] = useState(false)
  const reduced = useReducedMotion()

  const go = useCallback((d) => setPage(([i]) => [(i + d + n) % n, d]), [n])
  const jump = (to) => setPage(([i]) => [to, to >= i ? 1 : -1])

  useEffect(() => {
    if (!playing || hover || reduced || n < 2) return undefined
    const t = setInterval(() => go(1), 7000)
    return () => clearInterval(t)
  }, [playing, hover, reduced, n, go])

  if (n === 0) return null
  const current = slides[index]
  const next = n > 1 ? slides[(index + 1) % n] : null
  const average = products.reduce((s, p) => s + p.rating, 0) / products.length

  return (
    <section id="featured" className="overflow-x-clip px-4 pb-6 pt-4 sm:px-8 lg:px-12" aria-roledescription="carousel" aria-label="Featured gadgets" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <div className="flex flex-wrap items-start justify-between gap-6">
        <h1 className="max-w-[13ch] text-[clamp(3rem,8vw,7.5rem)] font-medium leading-[0.94] tracking-[-0.045em]">
          Gadgets{' '}
          <span className="inline-flex translate-y-[-0.02em] items-center gap-1.5 align-middle">
            <span className="inline-grid size-[0.4em] place-items-center rounded-full bg-surface shadow-float"><Smartphone className="size-[50%]" strokeWidth={1.5} /></span>
            <span className="inline-grid size-[0.4em] place-items-center rounded-full bg-ink text-white"><Zap className="size-[50%]" strokeWidth={1.5} /></span>
          </span>{' '}
          worth owning
        </h1>

        <div className="hidden pt-3 lg:block">
          <div className="flex -space-x-2.5">
            {slides.slice(0, 3).map((p) => (
              <span key={p.id} className="size-9 overflow-hidden rounded-full border-2 border-canvas bg-tile">
                <SmartImage src={p.image} alt="" className={cn('size-full', p.cutout ? 'object-contain' : 'object-cover')} />
              </span>
            ))}
          </div>
          <p className="mt-2 flex items-center gap-1.5 text-sm text-muted">
            <Star className="size-3.5 fill-ink text-ink" aria-hidden="true" />
            <span className="tabular-nums">{average.toFixed(1)}</span> average rating across {products.length} gadgets
          </p>
        </div>
      </div>

      <div className="relative mt-6 min-h-[24rem] sm:min-h-[32rem] lg:min-h-[36rem]" aria-live={playing ? 'off' : 'polite'}>
        <AnimatePresence initial={false} mode="wait" custom={dir}>
          <motion.div
            key={current.id}
            custom={dir}
            initial={{ opacity: 0, x: reduced ? 0 : dir * 32 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: reduced ? 0 : dir * -32 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            drag={reduced ? false : 'x'}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.12}
            onDragEnd={(_, info) => {
              if (info.offset.x < -80) go(1)
              else if (info.offset.x > 80) go(-1)
            }}
            className="absolute inset-0"
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${n}`}
          >
            <Slide product={current} next={next} onNext={() => go(1)} />
          </motion.div>
        </AnimatePresence>

        {/* Controls: previous, next, dots and pause (only when there is more than one slide). */}
        {n > 1 && (<>
        <div className="absolute right-4 top-4 z-40 flex gap-2 sm:right-6 sm:top-6">
          <button type="button" onClick={() => go(-1)} aria-label="Previous slide" className="grid size-11 place-items-center rounded-full bg-surface/90 transition-colors hover:bg-surface active:scale-95"><ChevronLeft className="size-5" strokeWidth={1.75} /></button>
          <button type="button" onClick={() => go(1)} aria-label="Next slide" className="grid size-11 place-items-center rounded-full bg-ink text-white transition-colors hover:bg-black active:scale-95"><ChevronRight className="size-5" strokeWidth={1.75} /></button>
        </div>
        <div className="absolute bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-full bg-surface/90 p-1.5 sm:bottom-6">
          <button type="button" onClick={() => setPlaying((v) => !v)} aria-label={playing ? 'Pause slideshow' : 'Play slideshow'} className="grid size-7 place-items-center rounded-full transition-colors hover:bg-tile">
            {playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
          </button>
          <div className="flex items-center gap-1.5 pr-2">
            {slides.map((s, i) => (
              <button key={s.id} type="button" onClick={() => jump(i)} aria-label={`Show ${s.title}`} aria-current={i === index} className={cn('h-2 rounded-full transition-[width,background-color] duration-300', i === index ? 'w-6 bg-ink' : 'w-2 bg-ink/25 hover:bg-ink/50')} />
            ))}
          </div>
        </div>
        </>)}
      </div>
    </section>
  )
}
