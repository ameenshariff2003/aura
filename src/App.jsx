import { useState, useEffect } from 'react'
import { BrowserRouter } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Verticals from './components/Verticals'
import Gallery from './components/Gallery'
import EventsSlider from './components/EventsSlider'
import Testimonials from './components/Testimonials'
import Clients from './components/Clients'
import Contact from './components/Contact'
import Footer from './components/Footer'
import WhatsAppFAB from './components/WhatsAppFAB'
import Preloader from './components/Preloader'

export default function App() {
  const [dark, setDark] = useState(true)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  return (
    <BrowserRouter>
    <Preloader/>
      <div className="bg-cream dark:bg-ink text-ink dark:text-cream transition-colors duration-500">
        <Navbar dark={dark} setDark={setDark} />
        <main>
          <Hero />
          <About />
          <Services />
          <Verticals />
          <Gallery />
          <EventsSlider />
          <Testimonials />
          <Clients />
          <Contact />
        </main>
        <Footer />
        <WhatsAppFAB />
      </div>
    </BrowserRouter>
  )
}
