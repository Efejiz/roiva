'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function StudioAwards() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="section-pad bg-canvas">
      <div className="container-wide">
        <motion.div
          className="rounded-3xl border border-gold/20 bg-surface2 p-12 text-center md:p-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
        >
          <p className="font-mono text-xs uppercase tracking-widest text-gold">2016–2025</p>
          <h2 className="mt-6 font-display text-5xl font-light tracking-[-0.03em] text-ink md:text-6xl xl:text-7xl">
            9 yılda{' '}
            <span className="italic text-gradient-gold">120+ proje,</span>
            <br />
            <span className="text-ink-secondary">15+ uluslararası ödül.</span>
          </h2>
          <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-ink-secondary">
            Her ödül bir projenin teslim tarihi değil, bir müşteriyle birlikte yazılan
            başarı hikayesinin dışa yansımasıdır. Gurur duyduğumuz şey kupa değil,
            bu hikayelerin her biri.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
