'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const BENEFITS = [
  { label: 'Uzaktan / Hibrit çalışma', icon: '🏠' },
  { label: 'Sürekli eğitim bütçesi', icon: '📚' },
  { label: 'Konferans & etkinlik katılımı', icon: '🎤' },
  { label: 'Premium donanım', icon: '💻' },
  { label: 'Esnek çalışma saatleri', icon: '⏰' },
  { label: 'Yıllık performans primi', icon: '🏆' },
]

export default function StudioCulture() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="section-pad border-t border-border bg-surface">
      <div className="container-wide">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          <div>
            <motion.span
              className="badge"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
            >
              Kültürümüz
            </motion.span>
            <motion.h2
              className="mt-6 font-display text-5xl font-light tracking-[-0.03em] text-ink"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
            >
              Harika iş,
              <br />
              <span className="italic text-gradient-gold">harika insanlardan çıkar.</span>
            </motion.h2>

            <motion.div
              className="mt-8 space-y-4 text-base leading-relaxed text-ink-secondary"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.3 }}
            >
              <p>
                ROIVA'da kültür bir pazarlama aracı değil, gerçekten yaşanan bir deneyimdir.
                Fikirler hiyerarşisiz tartışılır, başarılar kolektif kutlanır, hatalar
                öğrenme fırsatına dönüştürülür.
              </p>
              <p>
                Levent'teki stüdyomuz; tasarım kütüphanesi, podcast odası, toplantı ve
                çalışma alanlarıyla yaratıcılığı besleyen bir ortam sunar.
                Uzaktan çalışma ise bir istisna değil, standart.
              </p>
            </motion.div>
          </div>

          <div>
            <motion.p
              className="mb-8 font-mono text-xs uppercase tracking-widest text-ink-secondary"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
            >
              Çalışma avantajları
            </motion.p>
            <div className="grid grid-cols-2 gap-4">
              {BENEFITS.map((b, i) => (
                <motion.div
                  key={b.label}
                  className="flex items-center gap-3 rounded-xl border border-border bg-canvas p-4"
                  initial={{ opacity: 0, y: 15 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.07 }}
                >
                  <span className="text-xl">{b.icon}</span>
                  <span className="text-sm text-ink-secondary">{b.label}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
