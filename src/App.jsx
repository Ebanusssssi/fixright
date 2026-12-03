import About from './components/About'
import CallToAction from './components/CallToAction'
import Faq from './components/Faq'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Process from './components/Process'
import Reviews from './components/Reviews'
import Services from './components/Services'
import Stats from './components/Stats'
import Work from './components/Work'

export default function App() {
  return (
    <div className="min-w-0 bg-ink font-sans text-base leading-normal text-text">
      <Hero />
      <Stats />
      <Services />
      <Work />
      <Process />
      <About />
      <Reviews />
      <Faq />
      <CallToAction />
      <Footer />
    </div>
  )
}
