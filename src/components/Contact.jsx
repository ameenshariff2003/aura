import { useState } from 'react'
import { motion } from 'framer-motion'
import { staggerContainer, staggerItem, slideRight, slideLeft } from '../data/animations'
import { useScrollReveal } from '../hooks/useScrollReveal'

const EVENT_TYPES = [
  'Wedding / Engagement',
  'Birthday / Anniversary',
  'Corporate Conference',
  'Product Launch',
  'Exhibition / Trade Show',
  'Sound & AV Production',
  'Other',
]

const SOCIAL_LINKS = [
  {
    label: 'Instagram',
    href: 'https://instagram.com',
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com',
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: 'Facebook',
    href: 'https://facebook.com',
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    label: 'WhatsApp',
    href: 'https://wa.me/919876543210',
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
  },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', type: '', message: '' })
  const [sent, setSent] = useState(false)

  const { ref: leftRef,  isInView: leftVisible  } = useScrollReveal()
  const { ref: rightRef, isInView: rightVisible } = useScrollReveal()

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = e => {
    e.preventDefault()
    // In production, wire to your backend / emailjs / formspree
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section id="contact" className="py-24 px-6 md:px-16 lg:px-24 bg-cream dark:bg-ink">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="section-tag">✦ Get In Touch</span>
          <h2 className="text-display-md font-display font-light mt-3">
            Let's Create <em className="italic text-gold">Something</em> Extraordinary
          </h2>
          <div className="gold-divider mx-auto" />
          <p className="text-ink/50 dark:text-cream/40 text-sm font-light max-w-sm mx-auto">
            Reach out and let's begin crafting your perfect event.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-20">

          {/* Info Side — 2 cols */}
          <motion.div
            ref={leftRef}
            variants={slideRight}
            initial="hidden"
            animate={leftVisible ? 'visible' : 'hidden'}
            className="lg:col-span-2 space-y-8"
          >
            <div>
              <h3 className="font-display text-2xl font-light mb-2">Connect With Us</h3>
              <p className="text-ink/55 dark:text-cream/45 text-sm leading-relaxed font-light">
                Whether you're planning a luxury wedding, a corporate summit, or an international exhibition — our team is ready to bring your vision to life with unparalleled expertise.
              </p>
            </div>

            {/* Contact Details */}
            <div className="space-y-5">
              {[
                {
                  icon: '✉',
                  label: 'Email Us',
                  value: 'events@elance-events.com',
                  href: 'mailto:events@elance-events.com',
                },
                {
                  icon: '✆',
                  label: 'Call Us',
                  value: '+91 98765 43210',
                  href: 'tel:+919876543210',
                },
                {
                  icon: '⌖',
                  label: 'Visit Us',
                  value: 'Level 12, World Trade Centre, Mumbai 400 005',
                  href: '#',
                },
              ].map((item, i) => (
                <div key={i} className="flex gap-4 group">
                  <div className="w-10 h-10 border border-gold/40 flex items-center justify-center text-gold text-sm flex-shrink-0 group-hover:bg-gold group-hover:text-white transition-all duration-300">
                    {item.icon}
                  </div>
                  <div>
                    <strong className="block text-[0.7rem] tracking-[0.15em] uppercase text-ink/40 dark:text-cream/35 font-medium mb-0.5">
                      {item.label}
                    </strong>
                    <a
                      href={item.href}
                      className="text-sm text-ink/70 dark:text-cream/60 font-light hover:text-gold transition-colors duration-300"
                    >
                      {item.value}
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div>
              <p className="text-[0.7rem] tracking-[0.2em] uppercase text-ink/40 dark:text-cream/35 mb-3 font-medium">
                Follow Us
              </p>
              <div className="flex gap-2">
                {SOCIAL_LINKS.map(link => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    className="w-9 h-9 border border-cream-3 dark:border-ink-4 flex items-center justify-center text-ink/40 dark:text-cream/35 hover:border-gold hover:text-gold transition-all duration-300"
                  >
                    {link.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Office Hours */}
            <div className="p-5 bg-cream-2 dark:bg-ink-3 border border-cream-3 dark:border-ink-4">
              <p className="text-[0.68rem] tracking-[0.2em] uppercase text-gold font-medium mb-3">Office Hours</p>
              <div className="space-y-1.5 text-sm font-light text-ink/60 dark:text-cream/50">
                <div className="flex justify-between">
                  <span>Monday – Friday</span>
                  <span>9:00 AM – 7:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span>10:00 AM – 4:00 PM</span>
                </div>
                <div className="flex justify-between text-ink/35 dark:text-cream/30">
                  <span>Sunday</span>
                  <span>By Appointment</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form — 3 cols */}
          <motion.div
            ref={rightRef}
            variants={slideLeft}
            initial="hidden"
            animate={rightVisible ? 'visible' : 'hidden'}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[0.68rem] tracking-[0.18em] uppercase text-ink/45 dark:text-cream/40 mb-2 font-medium">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="input-luxury"
                  />
                </div>
                <div>
                  <label className="block text-[0.68rem] tracking-[0.18em] uppercase text-ink/45 dark:text-cream/40 mb-2 font-medium">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="email@example.com"
                    className="input-luxury"
                  />
                </div>
                <div>
                  <label className="block text-[0.68rem] tracking-[0.18em] uppercase text-ink/45 dark:text-cream/40 mb-2 font-medium">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 00000 00000"
                    className="input-luxury"
                  />
                </div>
                <div>
                  <label className="block text-[0.68rem] tracking-[0.18em] uppercase text-ink/45 dark:text-cream/40 mb-2 font-medium">
                    Event Type
                  </label>
                  <select
                    name="type"
                    value={form.type}
                    onChange={handleChange}
                    className="input-luxury appearance-none cursor-pointer"
                  >
                    <option value="">Select event type</option>
                    {EVENT_TYPES.map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[0.68rem] tracking-[0.18em] uppercase text-ink/45 dark:text-cream/40 mb-2 font-medium">
                  Your Message *
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us about your event vision, date, expected guests..."
                  className="input-luxury resize-none"
                />
              </div>

              <div className="flex items-center gap-4 pt-2">
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-primary flex-1 justify-center"
                >
                  {sent ? '✓ Message Sent!' : 'Send Enquiry'}
                  {!sent && (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                  )}
                </motion.button>
              </div>

              <p className="text-[0.72rem] text-ink/35 dark:text-cream/30 font-light">
                We typically respond within 4 business hours. Your information is kept strictly confidential.
              </p>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
