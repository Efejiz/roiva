'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import Link from 'next/link'

const TEAM = [
  {
    name: 'Emre Kaya',
    title: 'Kurucu & Strateji Direktörü',
    bio: '15 yıllık deneyim. Uluslararası markalarda kurumsal kimlik ve dijital strateji alanında çalıştı.',
    initials: 'EK',
  },
  {
    name: 'Selin Arslan',
    title: 'Yaratıcı Direktör',
    bio: 'Awwwards ödüllü tasarımcı. Minimalist estetiği ve güçlü anlatımı bir arada sunar.',
    initials: 'SA',
  },
  {
    name: 'Burak Demir',
    title: 'Teknik Direktör',
    bio: 'Full-stack geliştirici. Premium web deneyimleri ve animasyon teknolojilerinde uzman.',
    initials: 'BD',
  },
  {
    name: 'Ece Yıldız',
    title: 'İçerik Stratejisti',
    bio: 'Marka sesi oluşturma ve düşünce liderliği içerikleri konusunda 10+ yıl deneyim.',
    initials: 'EY',
  },
]

export default function Team() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section ref={ref} className="section-pad bg-canvas">
      <div className="container-wide">
        <div className="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <motion.span
              className="badge"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
            >
              Ekibimiz
            </motion.span>
            <motion.h2
              className="mt-6 font-display text-5xl font-light tracking-[-0.03em] text-ink md:text-6xl"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
            >
              İnsanlar marka
              <br />
              <span className="italic text-gradient-gold">yapar.</span>
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
          >
            <Link href="/studio#ekip" className="btn-ghost">
              Tüm Ekip →
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {TEAM.map((member, i) => (
            <motion.div
              key={member.name}
              className="group relative overflow-hidden rounded-2xl border border-border bg-surface p-8 transition-all duration-500 hover:border-gold/30"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 + i * 0.08, ease: [0.19, 1, 0.22, 1] }}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Avatar placeholder */}
              <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-surface2 font-display text-2xl font-light text-gold transition-all duration-300 group-hover:bg-gold/10">
                {member.initials}
              </div>

              <h3 className="font-display text-2xl font-light text-ink">{member.name}</h3>
              <p className="mt-1 font-mono text-xs uppercase tracking-wide text-gold">
                {member.title}
              </p>

              <AnimatePresence>
                {hoveredIndex === i && (
                  <motion.p
                    className="mt-4 text-sm leading-relaxed text-ink-secondary"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {member.bio}
                  </motion.p>
                )}
              </AnimatePresence>

              {/* Corner arrow */}
              <div className="absolute bottom-6 right-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="font-mono text-xs text-gold">→</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
