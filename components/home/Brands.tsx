'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

// Placeholder brand names — replaced via admin panel
const BRANDS = [
  'Koç Holding', 'Sabancı', 'Garanti BBVA', 'Turkcell', 'Arçelik',
  'THY', 'Hepsiburada', 'Trendyol', 'Migros', 'Zorlu Holding',
  'Koç Holding', 'Sabancı', 'Garanti BBVA', 'Turkcell', 'Arçelik',
  'THY', 'Hepsiburada', 'Trendyol', 'Migros', 'Zorlu Holding',
]

export default function Brands() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="section-pad border-y border-border bg-surface overflow-hidden">
      <div className="container-wide mb-10">
        <motion.p
          className="font-mono text-xs uppercase tracking-widest text-ink-secondary"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
        >
          Güvendikleri markalar
        </motion.p>
      </div>

      {/* Marquee */}
      <div className="marquee-wrapper">
        <div className="marquee-track">
          {BRANDS.map((brand, i) => (
            <div
              key={i}
              className="group mx-10 inline-flex items-center gap-4"
            >
              {/* Logo placeholder — admin panelden logo yüklenir */}
              <div className="flex h-10 items-center">
                <span className="font-display text-xl font-light text-ink-muted transition-colors duration-300 group-hover:text-gold">
                  {brand}
                </span>
              </div>
              <span className="text-border">·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
