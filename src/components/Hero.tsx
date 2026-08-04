import { motion } from 'framer-motion'
import { scrollToSection } from '../lib/scrollTo'

const poster =
  'https://images.unsplash.com/photo-1503951914875-452162b0f3f4?auto=format&fit=crop&w=2000&q=80'
const videoSrc =
  'https://videos.pexels.com/video-files/3991619/3991619-hd_1280_720_25fps.mp4'

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink pb-16 pt-28 sm:items-center sm:pb-24 sm:pt-32"
    >
      <div className="absolute inset-0">
        <video
          className="h-full w-full object-cover opacity-90"
          autoPlay
          muted
          loop
          playsInline
          poster={poster}
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-transparent to-ink/40" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-gold">
            Ashline — Downtown
          </p>
          <h1 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-cream sm:text-5xl md:text-6xl lg:text-7xl">
            Sharp Cuts. Clean Looks. Confidence Built.
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
            Precision fades, refined beard work, and a calm chair-side experience. Walk in
            polished. Walk out unmistakable.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => scrollToSection('booking')}
              className="rounded-full bg-gold px-8 py-3.5 text-center text-sm font-bold uppercase tracking-[0.2em] text-ink shadow-[0_16px_50px_rgba(201,169,98,0.25)] transition hover:-translate-y-0.5 hover:bg-cream"
            >
              Book appointment
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('services')}
              className="rounded-full border border-white/20 bg-white/5 px-8 py-3.5 text-center text-sm font-semibold uppercase tracking-[0.2em] text-cream backdrop-blur-sm transition hover:border-gold/50 hover:bg-white/10"
            >
              View services
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
