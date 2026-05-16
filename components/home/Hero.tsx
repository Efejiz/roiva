'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import MagneticButton from '@/components/ui/MagneticButton'

gsap.registerPlugin(ScrollTrigger)

const HEADLINE_WORDS = ['Marka', 'Kimliği.', 'Dijital', 'Vizyon.', 'Kalıcı', 'İz.']

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null)
  const headlineRef = useRef<HTMLDivElement>(null)
  const subRef = useRef<HTMLParagraphElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax on scroll
      if (containerRef.current) {
        gsap.to('.hero-bg-layer', {
          y: '30%',
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      }

      // Scroll indicator fade
      gsap.to(scrollRef.current, {
        opacity: 0,
        y: -20,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '30% top',
          scrub: true,
        },
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-screen flex-col items-start justify-end overflow-hidden bg-canvas pb-20 pt-32 md:pb-28"
    >
      {/* Background gradient */}
      <div className="hero-bg-layer absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-radial from-gold/5 via-transparent to-transparent" />
        <div className="absolute right-0 top-0 h-[600px] w-[600px] -translate-y-1/2 translate-x-1/2 rounded-full bg-gold/5 blur-[120px]" />
        <div className="absolute bottom-0 left-1/4 h-[400px] w-[400px] rounded-full bg-surface/80 blur-[80px]" />
      </div>

      {/* Grid lines */}
      <div className="pointer-events-none absolute inset-0 -z-10 grid grid-cols-4 gap-0 opacity-[0.03] md:grid-cols-8">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="border-r border-ink" />
        ))}
      </div>

      {/* Main content */}
      <div className="container-wide w-full">
        {/* Eyebrow */}
        <motion.div
          className="mb-8 flex items-center gap-4"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 2.4, ease: [0.19, 1, 0.22, 1] }}
        >
          <span className="badge">Premium Dijital Ajans</span>
          <span className="h-px w-12 bg-gold/40" />
          <span className="font-mono text-2xs uppercase tracking-widest text-ink-secondary">
            İstanbul · Uluslararası
          </span>
        </motion.div>

        {/* Headline */}
        <div ref={headlineRef} className="overflow-hidden">
          <motion.h1
            className="max-w-5xl font-display text-7xl font-light leading-[0.95] tracking-[-0.04em] text-ink md:text-9xl xl:text-10xl"
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 2.5, ease: [0.19, 1, 0.22, 1] }}
          >
            Markanızı
            <br />
            <span className="italic text-gradient-gold">baştan sona</span>
            <br />
            dijitalde
            <br />
            yönetiyoruz.
          </motion.h1>
        </div>

        {/* Sub + CTA row */}
        <div className="mt-12 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <motion.p
            ref={subRef}
            className="max-w-md text-base leading-relaxed text-ink-secondary"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.8, ease: [0.19, 1, 0.22, 1] }}
          >
            Kurumsal markalar, büyüyen scale-up'lar ve premium KOBİ'ler için
            360° dijital ekosistem. Strateji, tasarım, içerik ve teknoloji — tek çatı altında.
          </motion.p>

          <motion.div
            className="flex flex-wrap items-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.9, ease: [0.19, 1, 0.22, 1] }}
          >
            <MagneticButton>
              <Link href="/iletisim" className="btn-primary">
                Brief Gönderin →
              </Link>
            </MagneticButton>
            <Link href="/projeler" className="btn-ghost" data-cursor-label="Keşfet">
              Projelerimizi İnceleyin
            </Link>
          </motion.div>
        </div>

        {/* Stats row */}
        <motion.div
          className="mt-20 grid grid-cols-2 gap-8 border-t border-border pt-10 md:grid-cols-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 3.1 }}
        >
          {[
            { value: '120+', label: 'Tamamlanan Proje' },
            { value: '8+', label: 'Yıllık Deneyim' },
            { value: '40+', label: 'Kurumsal Müşteri' },
            { value: '15+', label: 'Uluslararası Ödül' },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-4xl font-light text-gold md:text-5xl">{stat.value}</p>
              <p className="mt-1 font-mono text-xs uppercase tracking-wider text-ink-secondary">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollRef}
        className="absolute bottom-8 right-8 flex flex-col items-center gap-3"
      >
        <div className="writing-mode-vertical font-mono text-2xs uppercase tracking-widest text-ink-secondary">
          Kaydırın
        </div>
        <div className="h-12 w-px overflow-hidden bg-border">
          <motion.div
            className="h-full w-full bg-gold"
            animate={{ y: ['-100%', '100%'] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
          />
        </div>
      </div>
    </section>
  )
}
