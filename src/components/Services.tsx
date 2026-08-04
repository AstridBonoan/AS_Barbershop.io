import { SectionReveal } from './SectionReveal'

const services = [
  {
    title: 'Signature fade',
    price: '$45',
    desc: 'Seamless taper with crisp weight lines and a natural finish.',
  },
  {
    title: 'Beard sculpt & trim',
    price: '$30',
    desc: 'Shape, symmetry, and sharp edges—never bulky, always intentional.',
  },
  {
    title: 'Hot towel shave',
    price: '$55',
    desc: 'Steam, oil, and a blade glide for the cleanest skin feel.',
  },
  {
    title: 'Lineup & detail',
    price: '$25',
    desc: 'Hairline cleanup and razor precision for camera-ready edges.',
  },
  {
    title: 'Kids cuts',
    price: '$35',
    desc: 'Patient pacing and styles that hold up through the week.',
  },
  {
    title: 'The full chair',
    price: '$85',
    desc: 'Cut + beard + hot towel finish—our complete grooming ritual.',
  },
] as const

export function Services() {
  return (
    <section id="services" className="scroll-mt-24 bg-charcoal py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold">Services</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-cream sm:text-4xl md:text-5xl">
            Crafted for every texture
          </h2>
          <p className="mt-4 max-w-2xl text-pretty text-muted">
            Transparent pricing, premium products, and barbers who obsess over the small
            details—because that is where confidence shows up first.
          </p>
        </SectionReveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <SectionReveal key={s.title} delay={i * 0.05} className="h-full">
              <article className="group flex h-full flex-col rounded-3xl border border-white/10 bg-slate/60 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)] transition hover:-translate-y-1 hover:border-gold/35 hover:shadow-[0_28px_80px_rgba(0,0,0,0.45)]">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-xl font-medium tracking-wide text-cream">
                    {s.title}
                  </h3>
                  <span className="shrink-0 rounded-full bg-gold/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-gold">
                    {s.price}
                  </span>
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">{s.desc}</p>
                <div className="mt-6 h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition group-hover:via-gold/40" />
              </article>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
