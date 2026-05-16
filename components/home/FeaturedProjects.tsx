'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, useInView } from 'framer-motion'

const PROJECTS = [
  {
    id: '1',
    slug: 'meridyen-holding-kurumsal-kimlik',
    title: 'Meridyen Holding',
    subtitle: 'Kurumsal Kimlik & Dijital Dönüşüm',
    category: 'Marka Kimliği · Web',
    year: '2024',
    coverColor: '#1A1A1A',
    tags: ['Branding', 'Web', 'Strateji'],
    large: true,
  },
  {
    id: '2',
    slug: 'nova-health-dijital-deneyim',
    title: 'Nova Health',
    subtitle: 'Sağlık Sektörü Dijital Deneyim',
    category: 'UX/UI · Web Geliştirme',
    year: '2024',
    coverColor: '#161616',
    tags: ['Web', 'UI/UX'],
    large: false,
  },
  {
    id: '3',
    slug: 'premia-eticaret-platformu',
    title: 'Premia',
    subtitle: 'Premium E-Ticaret Platformu',
    category: 'E-Ticaret · Marka',
    year: '2023',
    coverColor: '#0F0F0F',
    tags: ['E-Ticaret', 'Branding'],
    large: false,
  },
  {
    id: '4',
    slug: 'atlas-insaat-kurumsal',
    title: 'Atlas İnşaat',
    subtitle: 'Kurumsal Kimlik & İçerik Stratejisi',
    category: 'Branding · Sosyal Medya',
    year: '2023',
    coverColor: '#131313',
    tags: ['Branding', 'Sosyal'],
    large: false,
  },
]

interface ProjectCardProps {
  project: typeof PROJECTS[0]
  index: number
}

function ProjectCard({ project, index }: ProjectCardProps) {
  const [hovered, setHovered] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.19, 1, 0.22, 1] }}
    >
      <Link
        href={`/projeler/${project.slug}`}
        className="group block"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        data-cursor-label="İncele"
      >
        {/* Image area */}
        <div
          className={`relative overflow-hidden rounded-2xl ${
            project.large ? 'aspect-[16/10]' : 'aspect-[4/3]'
          }`}
          style={{ background: project.coverColor }}
        >
          {/* Placeholder gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-surface2/50 to-transparent" />

          {/* Hover overlay */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center bg-canvas/60"
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/60 font-mono text-xs text-gold">
              →
            </span>
          </motion.div>

          {/* Year badge */}
          <div className="absolute right-4 top-4 font-mono text-xs text-ink-secondary">
            {project.year}
          </div>

          {/* Tags */}
          <div className="absolute bottom-4 left-4 flex gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-canvas/60 px-3 py-1 font-mono text-2xs text-ink-secondary backdrop-blur-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="mt-5 flex items-start justify-between">
          <div>
            <h3 className="font-display text-2xl font-light text-ink transition-colors duration-300 group-hover:text-gold">
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-ink-secondary">{project.subtitle}</p>
          </div>
          <span className="font-mono text-xs text-ink-secondary">{project.category}</span>
        </div>
      </Link>
    </motion.div>
  )
}

export default function FeaturedProjects() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="section-pad bg-canvas">
      <div className="container-wide">
        {/* Header */}
        <div className="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <motion.span
              className="badge"
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
            >
              Seçili Çalışmalar
            </motion.span>
            <motion.h2
              className="mt-5 font-display text-5xl font-light tracking-[-0.03em] text-ink md:text-6xl"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
            >
              Hikayeler anlatılmayı
              <br />
              <span className="italic text-gradient-gold">bekliyor.</span>
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Link href="/projeler" className="btn-ghost">
              Tüm Projeleri Gör →
            </Link>
          </motion.div>
        </div>

        {/* Asymmetric grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-12">
          {/* Large feature */}
          <div className="xl:col-span-7">
            <ProjectCard project={PROJECTS[0]} index={0} />
          </div>

          {/* Right column */}
          <div className="flex flex-col gap-6 xl:col-span-5">
            <ProjectCard project={PROJECTS[1]} index={1} />
            <ProjectCard project={PROJECTS[2]} index={2} />
          </div>

          {/* Bottom full */}
          <div className="md:col-span-2 xl:col-span-12">
            <ProjectCard project={PROJECTS[3]} index={3} />
          </div>
        </div>
      </div>
    </section>
  )
}
