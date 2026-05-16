'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function NotFound() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight })
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-canvas text-center">
      {/* Parallax background */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: `radial-gradient(circle at ${mousePos.x * 100}% ${mousePos.y * 100}%, rgba(200,169,110,0.08) 0%, transparent 60%)`,
        }}
        transition={{ duration: 0.3 }}
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
        className="relative z-10"
      >
        <p className="font-mono text-xs uppercase tracking-widest text-ink-secondary mb-6">
          404 — Sayfa Bulunamadı
        </p>

        <h1 className="font-display text-[20vw] font-light leading-none tracking-[-0.06em] text-gradient-gold opacity-20 select-none">
          404
        </h1>

        <p className="mt-8 font-display text-4xl font-light text-ink">
          Bu sayfa kaybolmuş...
        </p>
        <p className="mt-4 text-base text-ink-secondary">
          Aradığınız sayfa taşınmış, silinmiş ya da hiç olmamış olabilir.
        </p>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <Link href="/" className="btn-primary">
            Ana Sayfaya Dön →
          </Link>
          <Link href="/projeler" className="btn-ghost">
            Projelerimize Bakın
          </Link>
        </div>

        {/* Easter egg hint */}
        <p className="mt-16 font-mono text-2xs text-ink-muted opacity-40">
          Psst... Konami kodu denediniz mi? ↑↑↓↓←→←→BA
        </p>
      </motion.div>
    </div>
  )
}
