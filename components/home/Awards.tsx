'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const AWARDS = [
  { org: 'Awwwards', title: 'Site of the Day', year: '2024', category: 'Digital Experience' },
  { org: 'CSS Design Awards', title: 'Site of the Day', year: '2024', category: 'UI/UX' },
  { org: 'The FWA', title: 'FWA of the Month', year: '2023', category: 'Web' },
  { org: 'Webby Awards', title: 'Honoree', year: '2023', category: 'Branding' },
  { org: 'D&AD', title: 'Wood Pencil', year: '2023', category: 'Digital' },
  { org: 'Lovie Awards', title: 'Silver', year: '2022', category: 'Web Design' },
]

const PRESS = [
  'Forbes Türkiye', 'Webrazzi', 'Marketing Türkiye', 'Campaign Türkiye', 'Dijital Ajanslar', 'Pazarlamasyon'
]

export default function Awards() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="section-pad border-y border-border bg-surface">
      <div className="container-wide">
        <div className="mb-16">
          <motion.span
            className="badge"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
          >
            Tanınırlık
          </motion.span>
          <motion.h2
            className="mt-6 font-display text-5xl font-light tracking-[-0.03em] text-ink md:text-6xl"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
          >
            Mükemmellik
            <br />
            <span className="italic text-gradient-gold">ödülleniyor.</span>
          </motion.h2>
        </div>

        {/* Awards grid */}
        <div className="mb-16 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {AWARDS.map((award, i) => (
            <motion.div
              key={i}
              className="card-dark flex items-start justify-between"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.07, ease: [0.19, 1, 0.22, 1] }}
            >
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-gold">{award.org}</p>
                <h3 className="mt-2 font-display text-2xl font-light text-ink">{award.title}</h3>
                <p className="mt-1 text-sm text-ink-secondary">{award.category}</p>
              </div>
              <span className="font-mono text-sm text-ink-muted">{award.year}</span>
            </motion.div>
          ))}
        </div>

        {/* Press mentions */}
        <div>
          <p className="mb-6 font-mono text-xs uppercase tracking-widest text-ink-secondary">
            Basında yer aldık
          </p>
          <div className="flex flex-wrap items-center gap-x-10 gap-y-4">
            {PRESS.map((p, i) => (
              <motion.span
                key={p}
                className="font-display text-xl font-light text-ink-muted transition-colors duration-200 hover:text-ink"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.05 }}
              >
                {p}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
