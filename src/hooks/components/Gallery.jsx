import { useState } from 'react'
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion'
import { galleryItems } from '../data/content'
import { useScrollReveal } from '../hooks/useScrollReveal'

const FILTERS = [
  { key: 'all',        label: 'All Work'    },
  { key: 'wedding',    label: 'Weddings'    },
  { key: 'corporate',  label: 'Corporate'   },
  { key: 'exhibition', label: 'Exhibitions' },
  { key: 'av',         label: 'Sound & AV'  },
]

export default function Gallery() {
  const [active, setActive] = useState('all')
  const [lightbox, setLightbox] = useState(null)
  const { ref, isInView } = useScrollReveal()

  const filtered = active === 'all'
    ? galleryItems
    : galleryItems.filter(i => i.cat === active)

  return (
    <section id="portfolio" className="py-24 px-6 md:px-16 lg:px-24 bg-cream-2 dark:bg-ink-2">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <div>
            <span className="section-tag">✦ Portfolio</span>
            <h2 className="text-display-md font-display font-light mt-3">
              A Gallery of <em className="italic text-gold">Excellence</em>
            </h2>
            <div className="gold-divider" />
          </div>
          <p className="text-ink/50 dark:text-cream/40 text-sm font-light max-w-xs">
            A curated selection of our most celebrated events across all verticals.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap gap-2 mb-8"
        >
          {FILTERS.map(f => (
            <button
              key={f.key}
              onClick={() => setActive(f.key)}
              className={`
                px-5 py-2 text-[0.7rem] tracking-[0.14em] uppercase font-light
                border transition-all duration-300
                ${active === f.key
                  ? 'bg-gold border-gold text-white'
                  : 'border-cream-3 dark:border-ink-4 text-ink/50 dark:text-cream/40 hover:border-gold hover:text-gold'}
              `}
            >
              {f.label}
            </button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <LayoutGroup>
          <motion.div layout className="grid grid-cols-2 md:grid-cols-4 gap-2">
            <AnimatePresence>
              {filtered.map(item => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className={`
                    relative overflow-hidden group cursor-pointer
                    ${item.wide ? 'col-span-2' : ''}
                    ${item.tall ? 'row-span-2' : ''}
                  `}
                  onClick={() => setLightbox(item)}
                >
                  <div className={`
                    w-full overflow-hidden
                    ${item.tall ? 'h-[500px]' : 'h-[220px]'}
                  `}>
                    <img
                      src={item.img}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>

                  {/* Overlay */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-4"
                  >
                    <span className="section-tag text-gold mb-1">{item.sub}</span>
                    <strong className="font-display text-white text-lg font-light">{item.title}</strong>
                    <span className="text-white/60 text-xs tracking-widest mt-2 flex items-center gap-1">
                      View
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </span>
                  </motion.div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>

      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 md:p-12"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              onClick={e => e.stopPropagation()}
              className="relative max-w-4xl w-full"
            >
              <img src={lightbox.img} alt={lightbox.title} className="w-full max-h-[80vh] object-contain" />
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <span className="section-tag">{lightbox.sub}</span>
                  <h3 className="font-display text-white text-2xl font-light">{lightbox.title}</h3>
                </div>
                <button
                  onClick={() => setLightbox(null)}
                  className="text-white/50 hover:text-white text-2xl transition-colors"
                >
                  ✕
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
