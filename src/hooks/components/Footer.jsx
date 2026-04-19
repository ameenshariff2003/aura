import { motion } from 'framer-motion'
import { staggerContainer, staggerItem } from '../data/animations'
import { useScrollReveal } from '../hooks/useScrollReveal'

const FOOTER_LINKS = {
  Services: [
    { label: 'Wedding Events',     href: '#verticals'  },
    { label: 'Corporate Events',   href: '#verticals'  },
    { label: 'Exhibitions',        href: '#verticals'  },
    { label: 'Sound & AV',         href: '#verticals'  },
  ],
  Company: [
    { label: 'About Élance',       href: '#about'      },
    { label: 'Portfolio',          href: '#portfolio'  },
    { label: 'Testimonials',       href: '#testimonials'},
    { label: 'Careers',            href: '#contact'    },
  ],
  Contact: [
    { label: 'events@elance-events.com', href: 'mailto:events@elance-events.com' },
    { label: '+91 98765 43210',          href: 'tel:+919876543210'               },
    { label: 'Mumbai · Delhi · Bangalore', href: '#'                              },
  ],
}

export default function Footer() {
  const { ref, isInView } = useScrollReveal()

  const handleNav = (e, href) => {
    if (href.startsWith('#')) {
      e.preventDefault()
      const id = href.replace('#', '')
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="bg-ink text-cream-2">

      {/* Main Footer */}
      <div className="px-6 md:px-16 lg:px-24 pt-16 pb-10">
        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12"
        >

          {/* Brand */}
          <motion.div variants={staggerItem} className="lg:col-span-1">
            <a
              href="#home"
              onClick={e => handleNav(e, '#home')}
              className="font-display text-2xl font-semibold tracking-widest text-gold block mb-4"
            >
              Élance<span className="text-cream-2/40 font-light"> Events</span>
            </a>
            <p className="text-[0.82rem] text-cream-2/40 leading-relaxed font-light max-w-[220px] mb-6">
              Luxury event management across weddings, corporate conferences, and world-class exhibitions. Operating in 12 countries.
            </p>
            <div className="flex gap-2">
              {[
                { label: 'IG', href: 'https://instagram.com' },
                { label: 'LI', href: 'https://linkedin.com' },
                { label: 'FB', href: 'https://facebook.com' },
                { label: 'WA', href: 'https://wa.me/919876543210' },
              ].map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 border border-cream-2/10 flex items-center justify-center text-cream-2/30 text-[0.6rem] tracking-widest hover:border-gold hover:text-gold transition-all duration-300"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Link Columns */}
          {Object.entries(FOOTER_LINKS).map(([col, links]) => (
            <motion.div key={col} variants={staggerItem}>
              <h5 className="text-[0.65rem] tracking-[0.25em] uppercase text-gold font-medium mb-5">
                {col}
              </h5>
              <ul className="space-y-2.5">
                {links.map(link => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={e => handleNav(e, link.href)}
                      className="text-[0.82rem] text-cream-2/40 hover:text-gold transition-colors duration-300 font-light"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

        </motion.div>
      </div>

      {/* Gold Divider */}
      <div className="mx-6 md:mx-16 lg:mx-24 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      {/* Bottom Bar */}
      <div className="px-6 md:px-16 lg:px-24 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
        <p className="text-[0.72rem] text-cream-2/25 font-light tracking-wide">
          © {new Date().getFullYear()} Élance Events Pvt. Ltd. All rights reserved.
        </p>
        <div className="flex gap-6">
          {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(item => (
            <a
              key={item}
              href="#"
              className="text-[0.7rem] text-cream-2/25 hover:text-gold transition-colors duration-300 font-light tracking-wide"
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
