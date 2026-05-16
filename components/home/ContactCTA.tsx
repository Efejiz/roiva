'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import MagneticButton from '@/components/ui/MagneticButton'

export default function ContactCTA() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      ref={ref}
      className="relative overflow-hidden border-t border-border bg-surface section-pad"
    >
      {/* Background glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/5 blur-[120px]" />
      </div>

      <div className="container-wide text-center">
        <motion.span
          className="badge mx-auto"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
        >
          Hadi Başlayalım
        </motion.span>

        <motion.h2
          className="mx-auto mt-8 max-w-4xl font-display text-6xl font-light tracking-[-0.04em] text-ink md:text-7xl xl:text-8xl"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
        >
          Markanızın hikayesi
          <br />
          <span className="italic text-gradient-gold">burada başlar.</span>
        </motion.h2>

        <motion.p
          className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-ink-secondary"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.19, 1, 0.22, 1] }}
        >
          Projenizi, hedeflerinizi ve beklentilerinizi bir brief ile paylaşın.
          24 saat içinde kişisel bir yanıt alın. İlk görüşme ücretsize.
        </motion.p>

        <motion.div
          className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.4, ease: [0.19, 1, 0.22, 1] }}
        >
          <MagneticButton>
            <Link href="/iletisim" className="btn-primary text-base px-10 py-5">
              Brief Gönderin →
            </Link>
          </MagneticButton>
          <MagneticButton>
            <a
              href={process.env.NEXT_PUBLIC_CALENDLY_URL ?? '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost text-base px-10 py-5"
            >
              Görüşme Rezerve Edin
            </a>
          </MagneticButton>
        </motion.div>

        <motion.p
          className="mt-8 font-mono text-xs text-ink-muted"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
        >
          veya doğrudan yazın:{' '}
          <a href="mailto:merhaba@roiva.com.tr" className="text-gold hover:underline">
            merhaba@roiva.com.tr
          </a>
        </motion.p>
      </div>
    </section>
  )
}
