import { useEffect, useState } from 'react'
import { scrollToSection } from '../lib/scrollTo'

const links = [
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About' },
  { id: 'team', label: 'Barbers' },
  { id: 'booking', label: 'Book' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'location', label: 'Visit' },
] as const

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const go = (id: string) => {
    scrollToSection(id)
    setOpen(false)
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background,box-shadow,border-color] duration-300 ${
        scrolled
          ? 'border-white/10 bg-ink/85 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-md'
          : 'border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => go('top')}
          className="group flex items-center gap-2 text-left"
        >
          <span className="font-display text-lg tracking-[0.18em] text-cream sm:text-xl">
            ASHLINE
          </span>
          <span className="hidden h-6 w-px bg-white/15 sm:block" aria-hidden />
          <span className="hidden font-body text-xs font-medium uppercase tracking-[0.28em] text-muted sm:block">
            Barbers
          </span>
        </button>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {links.map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => go(l.id)}
              className="rounded-full px-3 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-muted transition-colors hover:bg-white/5 hover:text-cream"
            >
              {l.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => go('booking')}
            className="ml-2 rounded-full bg-gold px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-ink transition hover:bg-cream"
          >
            Book
          </button>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-cream transition hover:border-gold/40 hover:bg-white/10 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <span className="flex flex-col gap-1.5">
            <span
              className={`block h-0.5 w-5 origin-center rounded-full bg-cream transition ${
                open ? 'translate-y-2 rotate-45' : ''
              }`}
            />
            <span
              className={`block h-0.5 w-5 rounded-full bg-cream transition ${open ? 'opacity-0' : ''}`}
            />
            <span
              className={`block h-0.5 w-5 origin-center rounded-full bg-cream transition ${
                open ? '-translate-y-2 -rotate-45' : ''
              }`}
            />
          </span>
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`fixed inset-0 top-[56px] z-40 bg-ink/95 backdrop-blur-xl transition-opacity duration-300 lg:hidden ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <nav
          className="mx-auto flex max-w-md flex-col gap-1 px-6 py-8"
          aria-label="Mobile primary"
        >
          {links.map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => go(l.id)}
              className="rounded-2xl border border-white/5 bg-white/[0.03] px-4 py-4 text-left text-sm font-semibold uppercase tracking-[0.22em] text-cream transition hover:border-gold/30 hover:bg-white/[0.06]"
            >
              {l.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => go('booking')}
            className="mt-4 rounded-2xl bg-gold py-4 text-center text-sm font-bold uppercase tracking-[0.2em] text-ink transition hover:bg-cream"
          >
            Book appointment
          </button>
        </nav>
      </div>
    </header>
  )
}
