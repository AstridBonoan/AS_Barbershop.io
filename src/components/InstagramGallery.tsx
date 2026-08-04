import { SectionReveal } from './SectionReveal'

const shots = [
  {
    src: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=900&q=80',
    alt: 'Close-up fade haircut',
  },
  {
    src: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=900&q=80',
    alt: 'Barber tools on counter',
  },
  {
    src: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f4?auto=format&fit=crop&w=900&q=80',
    alt: 'Barber cutting hair',
  },
  {
    src: 'https://images.unsplash.com/photo-1622287162008-9d31f04d5a5b?auto=format&fit=crop&w=900&q=80',
    alt: 'Client in chair',
  },
  {
    src: 'https://images.unsplash.com/photo-1521490683712-35a1cb2354b9?auto=format&fit=crop&w=900&q=80',
    alt: 'Beard trim detail',
  },
  {
    src: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=900&q=80',
    alt: 'Shop interior lighting',
  },
] as const

export function InstagramGallery() {
  return (
    <section id="gallery" className="scroll-mt-24 bg-ink py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionReveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold">
              Instagram
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-cream sm:text-4xl md:text-5xl">
              Fresh fades from the floor
            </h2>
            <p className="mt-3 max-w-xl text-pretty text-muted">
              Follow along for daily cuts, behind-the-scenes, and limited appointment drops.
            </p>
          </div>
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.22em] text-cream transition hover:border-gold/40 hover:bg-white/10"
          >
            @ashline.barbers
          </a>
        </SectionReveal>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {shots.map((s, i) => (
            <SectionReveal key={s.src} delay={i * 0.04}>
              <div className="group relative aspect-square overflow-hidden rounded-2xl border border-white/10 bg-slate/40 sm:aspect-[4/5]">
                <img
                  src={s.src}
                  alt={s.alt}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.05]"
                  loading="lazy"
                  decoding="async"
                  width={600}
                  height={600}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
