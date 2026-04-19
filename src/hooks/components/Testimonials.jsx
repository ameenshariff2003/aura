import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { testimonials } from '../data/content'
import { staggerContainer, staggerItem } from '../data/animations'
import { useScrollReveal } from '../hooks/useScrollReveal'

function StarRating({ count }) {
  return (
    <div className="flex gap-0.5 mb-4">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-3.5 h-3.5 text-gold fill-gold" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const { ref: headRef, isInView: headVisible } = useScrollReveal()
  const { ref: gridRef, isInView: gridVisible } = useScrollReveal()

  return (
    <section
      id="testimonials"
      className="py-24 px-6 md:px-16 lg:px-24 bg-cream-2 dark:bg-ink-2 relative overflow-hidden"
    >
      {/* Decorative large quote */}
      <div className="absolute top-8 right-8 font-display text-[18rem] leading-none text-cream-3/60 dark:text-ink-4/40 select-none pointer-events-none">
        "
      </div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Header */}
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="section-tag">✦ Client Stories</span>
          <h2 className="text-display-md font-display font-light mt-3">
            Words From Our <em className="italic text-gold">Clients</em>
          </h2>
          <div className="gold-divider mx-auto" />
          <p className="text-ink/50 dark:text-cream/40 text-sm font-light max-w-md mx-auto">
            The relationships we build are as enduring as the memories we create.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          ref={gridRef}
          variants={staggerContainer}
          initial="hidden"
          animate={gridVisible ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5"
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              variants={staggerItem}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="bg-cream dark:bg-ink border border-cream-3 dark:border-ink-4 p-6 relative group hover:border-gold/40 transition-colors duration-500 cursor-default"
            >
              {/* Gold accent top line */}
              <motion.div
                className="absolute top-0 left-0 right-0 h-px bg-gold origin-left"
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.4 }}
              />

              <StarRating count={t.stars} />

              <p className="text-ink/65 dark:text-cream/55 text-sm leading-relaxed font-light italic mb-6 flex-1">
                "{t.text}"
              </p>

              <div className="flex items-center gap-3 mt-auto pt-4 border-t border-cream-3 dark:border-ink-4">
                <div className="w-10 h-10 rounded-full bg-gold flex items-center justify-center text-white font-display text-sm font-medium flex-shrink-0">
                  {t.initials}
                </div>
                <div>
                  <p className="font-medium text-sm text-ink dark:text-cream">{t.name}</p>
                  <p className="text-[0.72rem] text-ink/50 dark:text-cream/40 font-light tracking-wide">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={gridVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="text-center mt-12"
        >
          <a href="#contact" className="btn-outline-dark">
            Start Your Journey
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>

      </div>
    </section>
  )
}
