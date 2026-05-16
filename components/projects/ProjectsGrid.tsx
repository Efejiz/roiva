'use client'

import { useState, useRef } from 'react'
import Link from 'next/link'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const FILTERS = ['Tümü', 'Branding', 'Web', 'E-Ticaret', 'Sosyal Medya', 'Strateji']

const ALL_PROJECTS = [
  {
    slug: 'meridyen-holding-kurumsal-kimlik',
    title: 'Meridyen Holding',
    subtitle: 'Kurumsal Kimlik & Dijital Dönüşüm',
    tags: ['Branding', 'Web', 'Strateji'],
    year: 2024,
    coverColor: '#1A1A1A',
    featured: true,
  },
  {
    slug: 'nova-health-dijital-deneyim',
    title: 'Nova Health',
    subtitle: 'Sağlık Sektörü Dijital Deneyim',
    tags: ['Web', 'Branding'],
    year: 2024,
    coverColor: '#161616',
    featured: true,
  },
  {
    slug: 'premia-eticaret-platformu',
    title: 'Premia',
    subtitle: 'Premium E-Ticaret Platformu',
    tags: ['E-Ticaret', 'Branding'],
    year: 2023,
    coverColor: '#0F0F0F',
    featured: true,
  },
  {
    slug: 'atlas-insaat-kurumsal',
    title: 'Atlas İnşaat',
    subtitle: 'Kurumsal Kimlik & İçerik Stratejisi',
    tags: ['Branding', 'Sosyal Medya'],
    year: 2023,
    coverColor: '#131313',
    featured: false,
  },
  {
    slug: 'lumina-kozmetik-marka',
    title: 'Lumina Kozmetik',
    subtitle: 'Marka Kimliği & E-Ticaret',
    tags: ['Branding', 'E-Ticaret'],
    year: 2023,
    coverColor: '#181818',
    featured: false,
  },
  {
    slug: 'vertex-teknoloji-web',
    title: 'Vertex Teknoloji',
    subtitle: 'Kurumsal Web Sitesi & SEO',
    tags: ['Web', 'Strateji'],
    year: 2022,
    coverColor: '#141414',
    featured: false,
  },
]

export default function ProjectsGrid() {
  const [activeFilter, setActiveFilter] = useState('Tümü')
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const filtered =
    activeFilter === 'Tümü'
      ? ALL_PROJECTS
      : ALL_PROJECTS.filter((p) => p.tags.includes(activeFilter))

  return (
    <section ref={ref} className="section-pad pt-40 bg-canvas min-h-screen">
      <div className="container-wide">
        {/* Header */}
        <motion.span
          className="badge"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Projeler
        </motion.span>
        <motion.h1
          className="mt-8 mb-12 font-display text-6xl font-light tracking-[-0.04em] text-ink md:text-8xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.19, 1, 0.22, 1] }}
        >
          Çalışmalarımız
        </motion.h1>

        {/* Filters */}
        <motion.div
          className="mb-12 flex flex-wrap gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {FILTERS.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full border px-5 py-2 font-mono text-xs uppercase tracking-wider transition-all duration-300 ${
                activeFilter === filter
                  ? 'border-gold bg-gold/10 text-gold'
                  : 'border-border text-ink-secondary hover:border-border-light hover:text-ink'
              }`}
            >
              {filter}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            className="grid grid-cols-1 gap-6 md:grid-cols-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            {filtered.map((project, i) => (
              <motion.div
                key={project.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.08 }}
              >
                <Link
                  href={`/projeler/${project.slug}`}
                  className="group block"
                  data-cursor-label="İncele"
                >
                  <div
                    className="relative aspect-[4/3] overflow-hidden rounded-2xl"
                    style={{ background: project.coverColor }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-surface2/40 to-transparent" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <span className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/60 text-gold">
                        →
                      </span>
                    </div>
                    <div className="absolute bottom-4 left-4 flex gap-2">
                      {project.tags.slice(0, 2).map((tag) => (
                        <span key={tag} className="rounded-full bg-canvas/60 px-3 py-1 font-mono text-2xs text-ink-secondary backdrop-blur-sm">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-5 flex items-start justify-between">
                    <div>
                      <h3 className="font-display text-2xl font-light text-ink transition-colors group-hover:text-gold">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-sm text-ink-secondary">{project.subtitle}</p>
                    </div>
                    <span className="font-mono text-sm text-ink-muted">{project.year}</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="py-20 text-center text-ink-secondary">
            Bu kategoride henüz proje bulunmuyor.
          </div>
        )}
      </div>
    </section>
  )
}
