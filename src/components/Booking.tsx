import { useState } from 'react'
import type { FormEvent } from 'react'
import { SectionReveal } from './SectionReveal'

const serviceOptions = [
  'Signature fade',
  'Beard sculpt & trim',
  'Hot towel shave',
  'Lineup & detail',
  'Kids cut',
  'The full chair',
] as const

export function Booking() {
  const [submitted, setSubmitted] = useState(false)

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
    window.setTimeout(() => setSubmitted(false), 3200)
  }

  return (
    <section id="booking" className="scroll-mt-24 bg-ink py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <SectionReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold">Booking</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-cream sm:text-4xl md:text-5xl">
              Schedule your cut
            </h2>
            <p className="mt-4 max-w-md text-pretty text-muted">
              Choose a time that fits your week. This is a demo form—wire it to your calendar or
              booking platform when you are ready to go live.
            </p>
            <div className="mt-10 hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate/80 to-charcoal p-8 lg:block">
              <p className="font-display text-2xl text-cream">Walk-ins welcome</p>
              <p className="mt-2 text-sm text-muted">
                Tuesday–Saturday, 10a–7p. Sundays by appointment.
              </p>
              <div className="mt-6 h-px bg-white/10" />
              <p className="mt-6 text-xs uppercase tracking-[0.3em] text-gold">Pro tip</p>
              <p className="mt-2 text-sm text-cream/80">
                Book the first morning slot for the quietest floor and the freshest focus.
              </p>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.08}>
            <form
              onSubmit={onSubmit}
              className="rounded-3xl border border-white/10 bg-charcoal/80 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur-md sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="sm:col-span-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                    Full name
                  </span>
                  <input
                    required
                    name="name"
                    placeholder="Alex Morgan"
                    className="mt-2 w-full rounded-2xl border border-white/10 bg-ink/80 px-4 py-3 text-sm text-cream outline-none ring-gold/30 transition placeholder:text-muted/60 focus:border-gold/40 focus:ring-2"
                  />
                </label>
                <label>
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                    Preferred date
                  </span>
                  <input
                    required
                    type="date"
                    name="date"
                    className="mt-2 w-full rounded-2xl border border-white/10 bg-ink/80 px-4 py-3 text-sm text-cream outline-none ring-gold/30 transition focus:border-gold/40 focus:ring-2"
                  />
                </label>
                <label>
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                    Preferred time
                  </span>
                  <select
                    name="time"
                    required
                    className="mt-2 w-full rounded-2xl border border-white/10 bg-ink/80 px-4 py-3 text-sm text-cream outline-none ring-gold/30 transition focus:border-gold/40 focus:ring-2"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Select a window
                    </option>
                    <option>10:00 AM</option>
                    <option>11:30 AM</option>
                    <option>1:00 PM</option>
                    <option>2:30 PM</option>
                    <option>4:00 PM</option>
                    <option>5:30 PM</option>
                  </select>
                </label>
                <label className="sm:col-span-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                    Service
                  </span>
                  <select
                    name="service"
                    required
                    className="mt-2 w-full rounded-2xl border border-white/10 bg-ink/80 px-4 py-3 text-sm text-cream outline-none ring-gold/30 transition focus:border-gold/40 focus:ring-2"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Choose a service
                    </option>
                    {serviceOptions.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="sm:col-span-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                    Notes (optional)
                  </span>
                  <textarea
                    name="notes"
                    rows={3}
                    placeholder="Texture preferences, photos, or accessibility needs."
                    className="mt-2 w-full resize-none rounded-2xl border border-white/10 bg-ink/80 px-4 py-3 text-sm text-cream outline-none ring-gold/30 transition placeholder:text-muted/60 focus:border-gold/40 focus:ring-2"
                  />
                </label>
              </div>

              <button
                type="submit"
                className="mt-8 w-full rounded-full bg-gold py-3.5 text-sm font-bold uppercase tracking-[0.22em] text-ink transition hover:bg-cream"
              >
                Request appointment
              </button>

              {submitted && (
                <p
                  className="mt-4 text-center text-sm text-gold"
                  role="status"
                  aria-live="polite"
                >
                  Thanks—your request is logged. We will confirm shortly.
                </p>
              )}
            </form>
          </SectionReveal>
        </div>
      </div>
    </section>
  )
}
