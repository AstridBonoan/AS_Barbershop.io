import { scrollToSection } from '../lib/scrollTo'

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink pb-10 pt-14">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 sm:px-6 lg:flex-row lg:justify-between lg:px-8">
        <div>
          <p className="font-display text-2xl tracking-[0.12em] text-cream">ASHLINE</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
            Precision grooming for people who notice details. Book online or walk in when we have
            space.
          </p>
          <button
            type="button"
            onClick={() => scrollToSection('booking')}
            className="mt-6 rounded-full bg-gold px-6 py-2.5 text-xs font-bold uppercase tracking-[0.22em] text-ink transition hover:bg-cream"
          >
            Book now
          </button>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">Hours</p>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              <li>Mon — Closed</li>
              <li>Tue–Fri — 10:00a – 8:00p</li>
              <li>Sat — 9:00a – 7:00p</li>
              <li>Sun — By appointment</li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">Contact</p>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              <li>214 King Street, Suite 4</li>
              <li>New York, NY 10012</li>
              <li>
                <a className="text-cream underline-offset-4 hover:underline" href="tel:+12125550123">
                  (212) 555-0123
                </a>
              </li>
              <li>
                <a
                  className="text-cream underline-offset-4 hover:underline"
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>
          <div className="lg:col-span-1">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">Explore</p>
            <ul className="mt-4 space-y-2 text-sm">
              {[
                ['services', 'Services'],
                ['team', 'Barbers'],
                ['reviews', 'Reviews'],
                ['gallery', 'Gallery'],
              ].map(([id, label]) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(id)}
                    className="text-muted transition hover:text-cream"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-12 max-w-6xl border-t border-white/10 px-4 pt-8 text-center text-xs text-muted sm:px-6 lg:px-8">
        © {new Date().getFullYear()} Ashline. All rights reserved.
      </div>
    </footer>
  )
}
