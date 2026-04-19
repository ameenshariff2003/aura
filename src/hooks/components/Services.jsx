import { motion } from 'framer-motion'
import { staggerContainer, staggerItem } from '../data/animations'
import { services } from '../data/content'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function Services() {
  const { ref: headRef, isInView: headVisible } = useScrollReveal()
  const { ref: gridRef, isInView: gridVisible } = useScrollReveal()

  return (
    <section id="services" className="py-24 px-6 md:px-16 lg:px-24 bg-cream-2 dark:bg-ink-2">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          ref={headRef}
          variants={staggerContainer}
          initial="hidden"
          animate={headVisible ? 'visible' : 'hidden'}
          className="max-w-xl mb-16"
        >
          <motion.span variants={staggerItem} className="section-tag">✦ What We Do</motion.span>
          <motion.h2 variants={staggerItem} className="text-display-md font-display font-light mt-3">
            Four Pillars of <em className="italic text-gold">Excellence</em>
          </motion.h2>
          <motion.div variants={staggerItem} className="gold-divider" />
          <motion.p variants={staggerItem} className="text-ink/60 dark:text-cream/50 text-sm leading-relaxed font-light">
            Every service we offer is underpinned by meticulous attention to detail, world-class execution, and an unwavering commitment to luxury.
          </motion.p>
        </motion.div>

        {/* Service Cards Grid */}
        <motion.div
          ref={gridRef}
          variants={staggerContainer}
          initial="hidden"
          animate={gridVisible ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-cream-3 dark:divide-ink-4 border border-cream-3 dark:border-ink-4"
        >
          {services.map((service, i) => (
            <ServiceCard key={i} service={service} index={i} />
          ))}
        </motion.div>

      </div>
    </section>
  )
}

function ServiceCard({ service, index }) {
  return (
    <motion.div
      variants={staggerItem}
      className="group relative p-8 overflow-hidden cursor-pointer bg-cream dark:bg-ink transition-colors duration-500"
    >
      {/* Gold fill background */}
      <motion.div
        initial={{ scaleY: 0 }}
        whileHover={{ scaleY: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 bg-gold origin-bottom z-0"
      />

      <div className="relative z-10">
        {/* Number */}
        <span className="font-display text-[3.5rem] font-light text-cream-3/60 dark:text-ink-4/80 group-hover:text-white/20 leading-none block mb-4 transition-colors duration-300">
          {service.num}
        </span>

        {/* Title */}
        <h3 className="font-display text-xl font-light text-ink dark:text-cream group-hover:text-white mb-3 transition-colors duration-300 leading-tight">
          {service.title}
        </h3>

        {/* Divider */}
        <div className="w-8 h-px bg-gold group-hover:bg-white/50 mb-4 transition-colors duration-300" />

        {/* Desc */}
        <p className="text-ink/60 dark:text-cream/50 text-sm leading-relaxed font-light mb-6 group-hover:text-white/80 transition-colors duration-300">
          {service.desc}
        </p>

        {/* Items */}
        <ul className="space-y-1.5 mb-6">
          {service.items.map((item, j) => (
            <li key={j} className="flex items-center gap-2 text-[0.77rem] text-ink/50 dark:text-cream/40 group-hover:text-white/70 transition-colors duration-300 font-light">
              <span className="w-1 h-1 rounded-full bg-gold group-hover:bg-white/60 flex-shrink-0 transition-colors duration-300" />
              {item}
            </li>
          ))}
        </ul>

        {/* Arrow */}
        <motion.div
          className="flex items-center gap-2 text-gold group-hover:text-white text-sm transition-colors duration-300 font-light tracking-widest"
          whileHover={{ x: 5 }}
        >
          <span>Explore</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </motion.div>
      </div>
    </motion.div>
  )
}
