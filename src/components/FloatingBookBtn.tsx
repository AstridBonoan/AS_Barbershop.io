import { scrollToSection } from '../lib/scrollTo'

export function FloatingBookBtn() {
  return (
    <div className="fixed bottom-6 right-4 z-40 md:hidden">
      <button
        type="button"
        onClick={() => scrollToSection('booking')}
        className="rounded-full bg-gold px-5 py-3 text-xs font-bold uppercase tracking-[0.22em] text-ink shadow-[0_18px_50px_rgba(0,0,0,0.55)] ring-1 ring-black/20 transition active:scale-[0.98] hover:bg-cream"
      >
        Book now
      </button>
    </div>
  )
}
