import { SectionReveal } from './SectionReveal'

const mapEmbedSrc =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.215688795837!2d-73.98784468459418!3d40.75797467932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5e1f70244!2sTimes%20Sq!5e0!3m2!1sen!2sus!4v1715700000000!5m2!1sen!2sus'

export function Location() {
  return (
    <section id="location" className="scroll-mt-24 bg-charcoal py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold">Visit</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-cream sm:text-4xl md:text-5xl">
            Find us downtown
          </h2>
          <p className="mt-3 max-w-2xl text-pretty text-muted">
            Replace the map embed with your shop’s Google Maps “Share → Embed” snippet anytime.
            Address below is a placeholder for layout.
          </p>
        </SectionReveal>

        <SectionReveal className="mt-10 overflow-hidden rounded-3xl border border-white/10 shadow-[0_24px_80px_rgba(0,0,0,0.45)]" delay={0.06}>
          <div className="aspect-[16/10] w-full bg-slate lg:aspect-[21/9]">
            <iframe
              title="Ashline location map"
              src={mapEmbedSrc}
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </SectionReveal>
      </div>
    </section>
  )
}
