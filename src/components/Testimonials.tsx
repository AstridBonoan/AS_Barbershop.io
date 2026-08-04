import { useMemo, useState } from 'react'
import { SectionReveal } from './SectionReveal'

const reviews = [
  {
    name: 'Chris P.',
    quote:
      'Best fade I have had in years. Consultation was clear, chair was comfortable, and the line-up is razor sharp.',
    rating: 5,
  },
  {
    name: 'Devon M.',
    quote:
      'Luxury feel without the attitude. Hot towel shave was unreal—skin felt brand new walking out.',
    rating: 5,
  },
  {
    name: 'Jordan L.',
    quote:
      'They actually listen. My beard has never looked this balanced. Booking online was easy too.',
    rating: 5,
  },
  {
    name: 'Riley S.',
    quote:
      'Brought my son for a kids cut—patient, fast, and he left feeling like a champ. We are regulars now.',
    rating: 5,
  },
] as const

function Stars({ n }: { n: number }) {
  return (
    <div className="flex gap-1" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span
          key={i}
          className={i < n ? 'text-gold' : 'text-white/15'}
          aria-hidden
        >
          ★
        </span>
      ))}
    </div>
  )
}

export function Testimonials() {
  const [index, setIndex] = useState(0)
  const total = reviews.length

  const active = useMemo(() => reviews[index], [index])

  function prev() {
    setIndex((i) => (i - 1 + total) % total)
  }

  function next() {
    setIndex((i) => (i + 1) % total)
  }

  return (
    <section id="reviews" className="scroll-mt-24 bg-charcoal py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionReveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold">
              Testimonials
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-cream sm:text-4xl md:text-5xl">
              Trusted by regulars
            </h2>
            <p className="mt-3 max-w-xl text-pretty text-muted">
              Real feedback from clients who value consistency, comfort, and a premium finish.
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={prev}
              className="h-11 w-11 rounded-full border border-white/10 bg-white/5 text-cream transition hover:border-gold/40 hover:bg-white/10"
              aria-label="Previous review"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={next}
              className="h-11 w-11 rounded-full border border-white/10 bg-white/5 text-cream transition hover:border-gold/40 hover:bg-white/10"
              aria-label="Next review"
            >
              ›
            </button>
          </div>
        </SectionReveal>

        <SectionReveal className="mt-12" delay={0.06}>
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <figure className="rounded-3xl border border-white/10 bg-slate/50 p-8 sm:p-10">
              <Stars n={active.rating} />
              <blockquote className="mt-6 font-display text-2xl leading-snug text-cream sm:text-3xl">
                “{active.quote}”
              </blockquote>
              <figcaption className="mt-8 text-sm font-semibold uppercase tracking-[0.22em] text-muted">
                {active.name}
              </figcaption>
            </figure>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {reviews.map((r, i) => (
                <button
                  key={r.name}
                  type="button"
                  onClick={() => setIndex(i)}
                  className={`rounded-2xl border p-5 text-left transition ${
                    i === index
                      ? 'border-gold/40 bg-gold/10'
                      : 'border-white/10 bg-ink/40 hover:border-white/20'
                  }`}
                >
                  <Stars n={r.rating} />
                  <p className="mt-3 line-clamp-3 text-sm text-muted">{r.quote}</p>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-cream/80">
                    {r.name}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  )
}
