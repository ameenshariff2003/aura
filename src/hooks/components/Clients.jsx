import { motion } from 'framer-motion'
import { clients } from '../data/content'
import { staggerContainer, staggerItem } from '../data/animations'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function Clients() {
  const { ref, isInView } = useScrollReveal()

  return (
    <section className="py-20 px-6 md:px-16 lg:px-24 bg-cream dark:bg-ink border-y border-cream-3 dark:border-ink-4">
      <div className="max-w-7xl mx-auto">

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="section-tag">✦ Trusted By The Best</span>
          <h2 className="text-display-sm font-display font-light mt-3">
            Brands That <em className="italic text-gold">Trust</em> Us
          </h2>
          <div className="gold-divider mx-auto" />
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-2 md:grid-cols-4 gap-px bg-cream-3 dark:bg-ink-4"
        >
          {clients.map((client, i) => (
            <motion.div
              key={i}
              variants={staggerItem}
              whileHover={{ backgroundColor: 'rgba(201,168,76,0.06)' }}
              className="bg-cream dark:bg-ink flex items-center justify-center py-8 px-4 transition-colors duration-300 group cursor-default"
            >
              <span className="font-display text-base md:text-lg font-light tracking-wide text-ink/30 dark:text-cream/25 group-hover:text-gold transition-colors duration-400 text-center">
                {client}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Numbers row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12 flex flex-wrap justify-center gap-10 md:gap-20"
        >
          {[
            { value: '850+', label: 'Events Produced' },
            { value: '45+',  label: 'Expert Team Members' },
            { value: '12',   label: 'Countries Served' },
            { value: '32',   label: 'Industry Awards' },
          ].map((s, i) => (
            <div key={i} className="text-center">
              <strong className="font-display text-[2.6rem] font-light text-gold block leading-none">{s.value}</strong>
              <span className="text-[0.7rem] tracking-[0.12em] uppercase text-ink/40 dark:text-cream/35 font-light mt-1 block">{s.label}</span>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}
