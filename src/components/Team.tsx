import { SectionReveal } from './SectionReveal'

const barbers = [
  {
    name: 'Marcus Cole',
    role: 'Lead Barber',
    specialty: 'Low fades, texture crops',
    years: '12+ years',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Elena Vance',
    role: 'Master Stylist',
    specialty: 'Beard architecture, lineups',
    years: '9+ years',
    img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Jordan Reyes',
    role: 'Senior Barber',
    specialty: 'Tapers, kids cuts',
    years: '7+ years',
    img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Samir Okonkwo',
    role: 'Barber',
    specialty: 'Classic cuts, hot towel',
    years: '5+ years',
    img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=800&q=80',
  },
] as const

export function Team() {
  return (
    <section id="team" className="scroll-mt-24 bg-charcoal py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionReveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold">The team</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-cream sm:text-4xl md:text-5xl">
            Barbers who care about the finish
          </h2>
          <p className="mt-4 text-pretty text-muted">
            Meet the people behind the chair—trained, consistent, and obsessed with clean lines.
          </p>
        </SectionReveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {barbers.map((b, i) => (
            <SectionReveal key={b.name} delay={i * 0.06}>
              <article className="group overflow-hidden rounded-3xl border border-white/10 bg-slate/50 transition hover:border-gold/35">
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img
                    src={b.img}
                    alt={b.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                    loading="lazy"
                    decoding="async"
                    width={600}
                    height={800}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent opacity-90" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-gold">
                      {b.role}
                    </p>
                    <h3 className="mt-1 font-display text-xl text-cream">{b.name}</h3>
                  </div>
                </div>
                <div className="space-y-2 px-5 py-5">
                  <p className="text-sm text-muted">{b.specialty}</p>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cream/70">
                    {b.years}
                  </p>
                </div>
              </article>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
