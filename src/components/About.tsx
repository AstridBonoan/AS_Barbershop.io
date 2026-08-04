import { SectionReveal } from './SectionReveal'

export function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-ink py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <SectionReveal className="order-2 lg:order-1">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold">About</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-cream sm:text-4xl md:text-5xl">
            Built on craftsmanship, not trends
          </h2>
          <p className="mt-6 text-pretty leading-relaxed text-muted">
            Ashline started with a simple promise: treat every cut like a signature piece.
            Our chairs are slower, our standards are higher, and our space is designed to feel
            quiet, confident, and intentional.
          </p>
          <p className="mt-4 text-pretty leading-relaxed text-muted">
            From consultation to final detail, we prioritize precision, comfort, and respect for
            your time—so you leave looking sharp and feeling grounded.
          </p>
          <ul className="mt-8 space-y-3 text-sm text-cream/90">
            {[
              'Consult-first approach—no guesswork',
              'Single-use towels and sanitized tools',
              'Premium finishes tailored to your routine',
            ].map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                {item}
              </li>
            ))}
          </ul>
        </SectionReveal>

        <SectionReveal className="order-1 lg:order-2">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 shadow-[0_30px_90px_rgba(0,0,0,0.55)]">
            <img
              src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1200&q=80"
              alt="Barbershop interior with chairs and warm lighting"
              className="aspect-[4/5] w-full object-cover transition duration-700 hover:scale-[1.03]"
              loading="lazy"
              decoding="async"
              width={800}
              height={1000}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/10 bg-black/40 p-4 backdrop-blur-md">
              <p className="font-display text-lg tracking-wide text-cream">The studio floor</p>
              <p className="mt-1 text-xs uppercase tracking-[0.25em] text-muted">
                Designed for focus & comfort
              </p>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  )
}
