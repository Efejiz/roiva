'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'

interface KPI { label: string; value: string; description: string }
interface Testimonial { quote: string; author: string; title: string }
interface Project {
  slug: string; title: string; client: string; summary: string; category: string;
  year: number; duration: string; tags: string[]; brief: string; strategy: string;
  solution: string; results: string; kpis: KPI[]; testimonial: Testimonial;
  coverColor: string; relatedSlugs: string[]
}

interface Props {
  project: Project
  relatedProjects: Project[]
}

function Section({ title, children, delay = 0 }: { title: string; children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <motion.div
      ref={ref}
      className="grid grid-cols-1 gap-8 border-t border-border py-16 lg:grid-cols-12"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.19, 1, 0.22, 1] }}
    >
      <div className="lg:col-span-3">
        <p className="font-mono text-xs uppercase tracking-widest text-gold">{title}</p>
      </div>
      <div className="lg:col-span-9">{children}</div>
    </motion.div>
  )
}

export default function ProjectDetail({ project, relatedProjects }: Props) {
  const heroRef = useRef<HTMLElement>(null)

  return (
    <>
      {/* Hero */}
      <section ref={heroRef} className="section-pad pt-40 bg-canvas">
        <div className="container-wide">
          <motion.div
            className="mb-6 flex flex-wrap items-center gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Link href="/projeler" className="font-mono text-xs text-ink-secondary hover:text-gold">
              ← Projeler
            </Link>
            {project.tags.map((tag) => (
              <span key={tag} className="badge">{tag}</span>
            ))}
          </motion.div>

          <motion.h1
            className="max-w-4xl font-display text-6xl font-light leading-[0.95] tracking-[-0.04em] text-ink md:text-8xl xl:text-9xl"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.19, 1, 0.22, 1] }}
          >
            {project.title}
          </motion.h1>

          <motion.p
            className="mt-6 max-w-2xl text-xl leading-relaxed text-ink-secondary"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            {project.summary}
          </motion.p>

          {/* Meta */}
          <motion.div
            className="mt-12 grid grid-cols-2 gap-6 border-t border-border pt-10 md:grid-cols-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            {[
              { label: 'Müşteri', value: project.client },
              { label: 'Hizmet', value: project.category },
              { label: 'Süre', value: project.duration },
              { label: 'Yıl', value: project.year.toString() },
            ].map((m) => (
              <div key={m.label}>
                <p className="font-mono text-2xs uppercase tracking-widest text-ink-muted">{m.label}</p>
                <p className="mt-1 text-base text-ink">{m.value}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Cover image placeholder */}
      <div
        className="mx-6 h-[60vh] rounded-3xl md:mx-12 xl:mx-20"
        style={{ background: project.coverColor }}
      >
        <div className="h-full w-full rounded-3xl bg-gradient-to-br from-surface2/50 to-transparent" />
      </div>

      {/* Content sections */}
      <div className="container-wide">
        <Section title="Brief / Problem">
          <p className="text-base leading-relaxed text-ink-secondary">{project.brief}</p>
        </Section>

        <Section title="Strateji">
          <p className="text-base leading-relaxed text-ink-secondary">{project.strategy}</p>
        </Section>

        <Section title="Çözüm">
          <p className="text-base leading-relaxed text-ink-secondary">{project.solution}</p>
        </Section>

        {/* KPIs */}
        <Section title="Sonuçlar">
          <div>
            <p className="mb-10 text-base leading-relaxed text-ink-secondary">{project.results}</p>
            <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
              {project.kpis.map((kpi) => (
                <div key={kpi.label} className="rounded-xl border border-border bg-surface p-6">
                  <p className="font-display text-4xl font-light text-gold">{kpi.value}</p>
                  <p className="mt-2 text-sm font-medium text-ink">{kpi.label}</p>
                  <p className="mt-1 text-xs text-ink-secondary">{kpi.description}</p>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* Testimonial */}
        <div className="border-t border-border py-16">
          <blockquote className="relative">
            <span className="absolute -top-6 left-0 font-display text-8xl text-gold/20">"</span>
            <p className="font-display text-3xl font-light leading-[1.4] tracking-[-0.01em] text-ink md:text-4xl xl:text-5xl">
              {project.testimonial.quote}
            </p>
            <footer className="mt-8 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold/10 font-display text-lg text-gold">
                {project.testimonial.author.split(' ').map((n) => n[0]).join('')}
              </div>
              <div>
                <p className="font-medium text-ink">{project.testimonial.author}</p>
                <p className="text-sm text-ink-secondary">{project.testimonial.title}</p>
              </div>
            </footer>
          </blockquote>
        </div>
      </div>

      {/* Related projects */}
      {relatedProjects.length > 0 && (
        <section className="section-pad border-t border-border bg-surface">
          <div className="container-wide">
            <h2 className="mb-10 font-display text-4xl font-light text-ink">
              İlgili Projeler
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {relatedProjects.map((p) => (
                <Link key={p.slug} href={`/projeler/${p.slug}`} className="group block">
                  <div
                    className="aspect-[16/9] overflow-hidden rounded-2xl"
                    style={{ background: p.coverColor }}
                  >
                    <div className="h-full w-full bg-gradient-to-br from-surface2/40 to-transparent transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="mt-4">
                    <h3 className="font-display text-2xl font-light text-ink transition-colors group-hover:text-gold">
                      {p.title}
                    </h3>
                    <p className="text-sm text-ink-secondary">{p.category}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
