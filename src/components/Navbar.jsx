import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { navLinks } from '../data/content'
import logo from "../assests/png.png"

export default function Navbar({ dark, setDark }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60)

      const sections = navLinks.map(l => l.href.replace('#', ''))
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id)
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(id)
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (e, href) => {
    e.preventDefault()
    setMobileOpen(false)
    const id = href.replace('#', '')
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`
          fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10
          transition-all duration-500
          ${scrolled
            ? 'h-24 bg-cream/90 dark:bg-ink/90 backdrop-blur-xl border-b border-cream-3/60 dark:border-ink-4/60 shadow-sm shadow-black/5'
            : 'h-32 bg-transparent'}
        `}
      >
        {/* Logo */}
        <a
          href="#home"
          onClick={e => handleNav(e, '#home')}
          className="flex items-center h-full z-10 flex-shrink-0"
        >
          <img
            src={logo}
            alt="Logo"
            className="h-full object-contain"
          />
        </a>

        {/* Desktop Nav Links */}
        <ul className="hidden lg:flex items-center gap-8">
          {navLinks.map(link => {
            const id = link.href.replace('#', '')
            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={e => handleNav(e, link.href)}
                  className={`nav-link ${activeSection === id ? '!text-gold after:!w-full' : ''}`}
                >
                  {link.label}
                </a>
              </li>
            )
          })}
        </ul>

        {/* Right side */}
        <div className="flex items-center gap-3 flex-shrink-0">

          {/* Theme Toggle */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setDark(!dark)}
            aria-label="Toggle theme"
            className={`
              w-10 h-10 rounded-full flex items-center justify-center
              border transition-all duration-300
              ${scrolled
                ? 'border-cream-3 dark:border-ink-4 text-ink dark:text-cream hover:border-gold hover:text-gold'
                : 'border-white/30 text-white hover:border-gold hover:text-gold'}
            `}
          >
            <motion.span
              key={dark ? 'moon' : 'sun'}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="text-sm leading-none"
            >
              {dark ? '☀' : '☾'}
            </motion.span>
          </motion.button>

          {/* CTA */}
          <a
            href="#contact"
            onClick={e => handleNav(e, '#contact')}
            className={`
              hidden md:inline-flex items-center px-5 py-2.5
              text-[0.68rem] tracking-[0.2em] uppercase font-medium
              transition-all duration-300
              ${scrolled
                ? 'bg-gold text-white hover:bg-gold-light'
                : 'bg-white/15 text-white border border-white/30 hover:bg-gold hover:border-gold'}
            `}
          >
            Enquire Now
          </a>

          {/* Hamburger */}
          <button
            aria-label="Menu"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden flex flex-col gap-1.5 p-1 z-10"
          >
            <motion.span
              animate={mobileOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
              className={`block w-6 h-px transition-colors duration-300 ${scrolled ? 'bg-ink dark:bg-cream' : 'bg-white'}`}
            />
            <motion.span
              animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
              className={`block w-6 h-px transition-colors duration-300 ${scrolled ? 'bg-ink dark:bg-cream' : 'bg-white'}`}
            />
            <motion.span
              animate={mobileOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
              className={`block w-6 h-px transition-colors duration-300 ${scrolled ? 'bg-ink dark:bg-cream' : 'bg-white'}`}
            />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed top-24 left-0 right-0 z-40 bg-cream/95 dark:bg-ink/95 backdrop-blur-xl border-b border-cream-3 dark:border-ink-4 lg:hidden"
          >
            <ul className="flex flex-col py-4">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <a
                    href={link.href}
                    onClick={e => handleNav(e, link.href)}
                    className="block px-8 py-3.5 text-[0.78rem] tracking-[0.15em] uppercase font-light text-ink dark:text-cream hover:text-gold border-b border-cream-3 dark:border-ink-4/50 last:border-0 transition-colors"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
              <li className="px-8 pt-4 pb-2">
                <a href="#contact" onClick={e => handleNav(e, '#contact')} className="btn-primary block text-center">
                  Enquire Now
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}