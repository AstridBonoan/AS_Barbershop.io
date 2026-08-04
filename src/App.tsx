import { About } from './components/About'
import { Booking } from './components/Booking'
import { FloatingBookBtn } from './components/FloatingBookBtn'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { InstagramGallery } from './components/InstagramGallery'
import { Location } from './components/Location'
import { Navbar } from './components/Navbar'
import { Services } from './components/Services'
import { Team } from './components/Team'
import { Testimonials } from './components/Testimonials'

export default function App() {
  return (
    <div className="min-h-svh bg-ink text-cream">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <Team />
        <Booking />
        <Testimonials />
        <InstagramGallery />
        <Location />
      </main>
      <Footer />
      <FloatingBookBtn />
    </div>
  )
}
