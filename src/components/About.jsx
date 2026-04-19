import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { staggerContainer, staggerItem, slideRight, slideLeft } from '../data/animations'
import { stats } from '../data/content'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function About() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] })
  const y1 = useTransform(scrollYProgress, [0, 1], [60, -60])
  const y2 = useTransform(scrollYProgress, [0, 1], [-40, 40])

  const { ref: leftRef, isInView: leftVisible } = useScrollReveal()
  const { ref: rightRef, isInView: rightVisible } = useScrollReveal()

  return (
    <section id="about" ref={sectionRef} className="py-24 px-6 md:px-16 lg:px-24 bg-cream dark:bg-ink overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

        {/* Image Composition */}
        <motion.div
          ref={leftRef}
          variants={slideRight}
          initial="hidden"
          animate={leftVisible ? 'visible' : 'hidden'}
          className="relative h-[500px] md:h-[640px]"
        >
          {/* Main image */}
          <motion.div style={{ y: y1 }} className="absolute top-0 left-0 w-4/5 h-5/6 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&q=80"
              alt="Élance team orchestrating an event"
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Accent image */}
          <motion.div style={{ y: y2 }} className="absolute bottom-0 right-0 w-1/2 h-1/2 overflow-hidden border-4 border-cream dark:border-ink">
            <img
              src="https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=400&q=80"
              alt="Luxury event detail"
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Gold badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={leftVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="absolute top-8 -left-4 md:-left-8 bg-gold text-white p-4 md:p-5 text-center z-10"
          >
            <strong className="font-display text-3xl font-light leading-none block">14+</strong>
            <small className="text-[0.6rem] tracking-[0.15em] uppercase block mt-1 opacity-90">Years of Excellence</small>
          </motion.div>

          {/* Decorative frame */}
          <div className="absolute top-6 left-6 right-1/4 bottom-1/4 border border-gold/20 -z-10" />
        </motion.div>

        {/* Text Content */}
        <motion.div
          ref={rightRef}
          variants={staggerContainer}
          initial="hidden"
          animate={rightVisible ? 'visible' : 'hidden'}
        >
          <motion.span variants={staggerItem} className="section-tag">✦ About Élance</motion.span>

          <motion.h2 variants={staggerItem} className="text-display-md font-display font-light mt-3 mb-2">
            Where Vision Meets <em className="italic text-gold">Perfection</em>
          </motion.h2>

          <motion.div variants={staggerItem} className="gold-divider" />

          <motion.p variants={staggerItem} className="text-ink/70 dark:text-cream/60 leading-relaxed font-light text-[0.95rem] mb-4">
            We are an internationally recognized luxury event management house, specializing in bespoke experiences for discerning clients across three powerful verticals — personal celebrations, corporate engagements, and large-scale exhibitions.
          </motion.p>

          <motion.p variants={staggerItem} className="text-ink/60 dark:text-cream/50 leading-relaxed font-light text-[0.88rem]">
            Our team of 45+ specialists, creative directors, and production experts bring global sensibilities and local mastery to every occasion. We operate in 12 countries, with offices in Mumbai, Delhi, and Bangalore.
          </motion.p>

          {/* Stats */}
          <motion.div variants={staggerItem} className="grid grid-cols-2 gap-4 mt-10">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="p-5 border border-cream-3 dark:border-ink-4 bg-cream-2/40 dark:bg-ink-3/40 group hover:border-gold transition-colors duration-300"
              >
                <strong className="font-display text-[2rem] font-light text-gold block leading-none mb-1">
                  {stat.value}
                </strong>
                <span className="text-[0.72rem] tracking-[0.1em] uppercase text-ink/50 dark:text-cream/40 font-light">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>

          <motion.div variants={staggerItem} className="mt-8">
            <a href="#services" className="btn-outline-dark">
              Our Services
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </motion.div>
        </motion.div>

      </div>
    </section>
  )
}
