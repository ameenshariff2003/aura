import { motion } from 'framer-motion'
import { recentEvents } from '../data/content'
import { useScrollReveal } from '../hooks/useScrollReveal'

function SlideCard({ event }) {
  return (
    <div className="flex-shrink-0 w-72 md:w-80 bg-cream dark:bg-ink border border-cream-3 dark:border-ink-4 overflow-hidden group">
      <div className="relative overflow-hidden h-48">
        <img
          src={event.img}
          alt={event.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <span className="absolute top-3 left-3 bg-gold text-white text-[0.6rem] tracking-[0.18em] uppercase px-2 py-1 font-medium">
          {event.tag}
        </span>
      </div>
      <div className="p-5">
        <h4 className="font-display text-lg font-light text-ink dark:text-cream mb-1.5 group-hover:text-gold transition-colors duration-300">
          {event.title}
        </h4>
        <p className="text-ink/50 dark:text-cream/40 text-xs leading-relaxed font-light">
          {event.desc}
        </p>
      </div>
    </div>
  )
}

export default function EventsSlider() {
  const { ref, isInView } = useScrollReveal()

  // Duplicate for seamless loop
  const doubled = [...recentEvents, ...recentEvents]

  return (
    <section className="py-20 overflow-hidden bg-cream dark:bg-ink">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.7 }}
        className="px-6 md:px-16 lg:px-24 mb-10"
      >
        <span className="section-tag">✦ Recent Events</span>
        <h2 className="text-display-md font-display font-light mt-3">
          Fresh From Our <em className="italic text-gold">Portfolio</em>
        </h2>
        <div className="gold-divider" />
      </motion.div>

      {/* Slider */}
      <div className="marquee-wrapper cursor-grab active:cursor-grabbing">
        <div className="flex gap-4 w-max animate-marquee marquee-track">
          {doubled.map((event, i) => (
            <SlideCard key={i} event={event} />
          ))}
        </div>
      </div>

      {/* Second row — reversed direction */}
      <div className="marquee-wrapper cursor-grab mt-4">
        <div
          className="flex gap-4 w-max marquee-track"
          style={{
            animation: 'marqueeLTR 40s linear infinite reverse',
          }}
        >
          {[...doubled].reverse().map((event, i) => (
            <SlideCard key={i} event={event} />
          ))}
        </div>
      </div>
    </section>
  )
}
