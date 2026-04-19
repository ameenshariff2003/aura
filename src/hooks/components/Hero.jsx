import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
// import { heroSlides } from '../data/content'
import av from "../assests/av/av.png"
import event from "../assests/corporate/event.png"
import wed from "../assests/wed/wed.png"
import exibi from "../assests/exibi/exb.png"



export default function Hero() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)

  const heroSlides = [
  {
    id: 1,
    image: wed,
    tag: 'Wedding',
    title: ['Crafting', 'Moments That', 'Last Forever'],
  },
  {
    id: 2,
    image: event,
    tag: 'Corporates events',
    title: ['Elevating', 'Business Into', 'Experience'],
  },
  {
    id: 3,
    image: av,
    tag: 'AV Production',
    title: ['Spectacles', 'Built to', 'Inspire'],
  },{
  id: 4,
  image: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=1800&q=85',
  tag: 'Personal Events',
  title: ['Celebrating', 'Life’s', 'Special Moments'],
},
{
  id: 5,
  image: exibi,
  tag: 'Exhibitions',
  title: ['Showcasing', 'Ideas That', 'Stand Out'],
}

]

  const goTo = (index) => {
    setDirection(index > current ? 1 : -1)
    setCurrent(index)
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1)
      setCurrent(prev => (prev + 1) % heroSlides.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  const slideVariants = {
    enter: (dir) => ({ opacity: 0, scale: 1.05, x: dir > 0 ? 40 : -40 }),
    center: { opacity: 1, scale: 1, x: 0, transition: { duration: 1.4, ease: [0.16, 1, 0.3, 1] } },
    exit: (dir) => ({ opacity: 0, scale: 0.98, x: dir > 0 ? -40 : 40, transition: { duration: 0.8, ease: 'easeIn' } }),
  }

  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (delay) => ({
      opacity: 1, y: 0,
      transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: delay * 0.15 },
    }),
    exit: { opacity: 0, y: -20, transition: { duration: 0.4 } },
  }

  return (
    <section id="home" className="relative h-screen min-h-[700px] overflow-hidden">

      {/* Background Slides */}
      <AnimatePresence custom={direction} initial={false}>
        <motion.div
          key={current}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          className="absolute inset-0"
        >
          <img
            src={heroSlides[current].image}
            alt={heroSlides[current].tag}
            className="w-full h-full object-cover"
            loading={current === 0 ? 'eager' : 'lazy'}
          />
          {/* Gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-black/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center px-6 md:px-16 lg:px-24 pt-20 ">
        <div className="max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div key={`text-${current}`} className="space-y-0">

              {/* Tag */}
              <motion.p
                custom={0}
                variants={textVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="section-tag text-gold mb-5 flex items-center gap-3"
              >
                <span className="w-8 h-px bg-gold inline-block" />
                {heroSlides[current].tag}
              </motion.p>

              {/* Title */}
              {heroSlides[current].title.map((line, i) => (
                <motion.h1
                  key={i}
                  custom={i + 1}
                  variants={textVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="text-display-xl font-display font-light text-white leading-[1.02] mb-4 block"
                >
                  {i === 1 ? <em className="italic text-gold-light">{line}</em> : line}
                </motion.h1>
              ))}

              {/* Sub */}
              {/* <motion.p
                custom={4}
                variants={textVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="mt-6 text-white/70 text-base md:text-lg font-light leading-relaxed max-w-md"
              >
                {heroSlides[current].sub}
              </motion.p> */}

              {/* Buttons */}
              <motion.div
                custom={5}
                variants={textVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="mt-10 flex flex-wrap gap-4"
              >
                <a href="#services" className="btn-primary">
                  Explore Services
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
                <a href="#portfolio" className="btn-outline">View Portfolio</a>
              </motion.div>

            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Slide Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {heroSlides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-[2px] transition-all duration-500 ${i === current ? 'w-10 bg-gold' : 'w-6 bg-white/30 hover:bg-white/60'}`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 right-8 md:right-16 z-20 flex flex-col items-center gap-2">
        <span className="text-white/40 text-[0.6rem] tracking-[0.3em] uppercase [writing-mode:vertical-rl]">
          Scroll
        </span>
        <div className="w-px h-12 bg-gradient-to-b from-gold to-transparent animate-scroll-line" />
      </div>

      {/* Slide Counter */}
      <div className="absolute bottom-10 right-16 md:right-28 z-20 text-white/40 text-xs font-light tracking-widest hidden md:block">
        <span className="text-gold font-medium">{String(current + 1).padStart(2, '0')}</span>
        <span className="mx-1">/</span>
        {String(heroSlides.length).padStart(2, '0')}
      </div>

      {/* Logo reveal animation on load */}
      <motion.div
        initial={{ scaleX: 1 }}
        animate={{ scaleX: 0 }}
        transition={{ duration: 1, delay: 0.2, ease: [0.76, 0, 0.24, 1] }}
        className="absolute inset-0 bg-ink origin-right z-30 pointer-events-none"
      />
    </section>
  )
}
