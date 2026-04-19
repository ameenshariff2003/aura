import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { verticals } from '../data/content'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function Verticals() {
  const [active, setActive] = useState(0)
  const { ref: headRef, isInView: headVisible } = useScrollReveal()

  return (
    <section id="verticals" className="py-24 px-6 md:px-16 lg:px-24 bg-cream dark:bg-ink">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12"
        >
          <span className="section-tag">✦ Our Event Verticals</span>
          <h2 className="text-display-md font-display font-light mt-3">
            Three Worlds of <em className="italic text-gold">Expertise</em>
          </h2>
          <div className="gold-divider" />
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={headVisible ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.3 }}
          className="flex gap-0 border-b border-cream-3 dark:border-ink-4 mb-12 overflow-x-auto"
        >
          {verticals.map((v, i) => (
            <button
              key={v.id}
              onClick={() => setActive(i)}
              className={`
                relative px-6 md:px-10 py-4 text-[0.72rem] tracking-[0.16em] uppercase font-light
                transition-all duration-300 whitespace-nowrap flex-shrink-0
                ${active === i
                  ? 'text-gold'
                  : 'text-ink/50 dark:text-cream/40 hover:text-ink dark:hover:text-cream'}
              `}
            >
              {v.label}
              {active === i && (
                <motion.div
                  layoutId="activeTabUnderline"
                  className="absolute bottom-0 left-0 right-0 h-px bg-gold"
                  transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                />
              )}
            </button>
          ))}
        </motion.div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center"
          >

            {/* Text */}
            <div>
              <span className="section-tag">{verticals[active].tag}</span>

              <h3 className="font-display text-display-sm font-light mt-3 mb-4">
                {verticals[active].heading.join(' ')} <em className="italic text-gold">{verticals[active].headingEm}</em>
              </h3>

              <p className="text-ink/60 dark:text-cream/50 text-sm leading-relaxed font-light mb-8 max-w-md">
                {verticals[active].desc}
              </p>

              <ul className="space-y-0">
                {verticals[active].offerings.map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07, duration: 0.5 }}
                    className="flex items-center gap-3 py-3 border-b border-cream-3 dark:border-ink-4 last:border-0 text-sm text-ink/60 dark:text-cream/50 font-light group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0 group-hover:scale-150 transition-transform" />
                    {item}
                  </motion.li>
                ))}
              </ul>

              <div className="mt-8">
                <a href="#contact" className="btn-outline-dark">
                  Plan Your Event
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Image Gallery */}
            <div className="grid grid-cols-2 gap-2">
              {/* Large top image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7 }}
                className="col-span-2 overflow-hidden aspect-video group"
              >
                <img
                  src={verticals[active].images[0]}
                  alt={verticals[active].label}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </motion.div>

              {/* Two smaller images */}
              {verticals[active].images.slice(1).map((img, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.1 }}
                  className="overflow-hidden aspect-square group"
                >
                  <img
                    src={img}
                    alt={verticals[active].label}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </motion.div>
              ))}
            </div>

          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  )
}
