'use client'

import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import MagneticButton from '@/components/ui/MagneticButton'

const FOOTER_LINKS = {
  hizmetler: [
    { label: 'Marka Kimliği', href: '/hizmetler/marka-kimligi' },
    { label: 'Web Tasarım', href: '/hizmetler/web-tasarim' },
    { label: 'Sosyal Medya', href: '/hizmetler/sosyal-medya' },
    { label: 'SEO', href: '/hizmetler/seo' },
    { label: 'E-Ticaret', href: '/hizmetler/eticaret' },
    { label: 'Dijital Dönüşüm', href: '/hizmetler/dijital-donusum' },
  ],
  ajans: [
    { label: 'Stüdyo', href: '/studio' },
    { label: 'Projeler', href: '/projeler' },
    { label: 'Insights', href: '/insights' },
    { label: 'Kariyer', href: '/kariyer' },
    { label: 'İletişim', href: '/iletisim' },
  ],
  yasal: [
    { label: 'KVKK', href: '/kvkk' },
    { label: 'Gizlilik', href: '/gizlilik' },
    { label: 'Çerez Politikası', href: '/cerez' },
  ],
}

const SOCIALS = [
  { label: 'Instagram', href: 'https://instagram.com/roiva' },
  { label: 'LinkedIn', href: 'https://linkedin.com/company/roiva' },
  { label: 'Behance', href: 'https://behance.net/roiva' },
  { label: 'Twitter', href: 'https://twitter.com/roiva' },
]

export default function Footer() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <footer ref={ref} className="border-t border-border bg-surface">
      {/* Top CTA stripe */}
      <div className="container-wide py-20 md:py-28">
        <div className="flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-ink-secondary">
              Birlikte çalışalım
            </p>
            <motion.h2
              className="mt-4 font-display text-5xl font-light tracking-[-0.03em] text-ink md:text-6xl xl:text-7xl"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
            >
              Markanızın hikayesini
              <br />
              <span className="text-gradient-gold italic">birlikte yazalım.</span>
            </motion.h2>
          </div>
          <MagneticButton>
            <Link href="/iletisim" className="btn-primary">
              Brief Gönderin →
            </Link>
          </MagneticButton>
        </div>
      </div>

      <div className="hr-gold" />

      {/* Main footer content */}
      <div className="container-wide py-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4 xl:grid-cols-5">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1 xl:col-span-2">
            <span className="font-display text-3xl font-light tracking-[-0.04em] text-ink">
              ROIVA
            </span>
            <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
              Premium 360° dijital ajans. Kurumsal markaların dijital varlığını stratejik düşünce,
              yaratıcı vizyon ve teknik mükemmellikle şekillendiriyoruz.
            </p>
            <div className="mt-6 flex gap-5">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-2xs uppercase tracking-widest text-ink-secondary transition-colors hover:text-gold"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Hizmetler */}
          <div>
            <p className="mb-5 font-mono text-2xs uppercase tracking-widest text-ink-secondary">
              Hizmetler
            </p>
            <ul className="flex flex-col gap-3">
              {FOOTER_LINKS.hizmetler.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-ink-secondary transition-colors hover:text-gold"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Ajans */}
          <div>
            <p className="mb-5 font-mono text-2xs uppercase tracking-widest text-ink-secondary">
              Ajans
            </p>
            <ul className="flex flex-col gap-3">
              {FOOTER_LINKS.ajans.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-ink-secondary transition-colors hover:text-gold"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="mb-5 font-mono text-2xs uppercase tracking-widest text-ink-secondary">
              İletişim
            </p>
            <ul className="flex flex-col gap-3">
              <li>
                <a
                  href="mailto:merhaba@roiva.com.tr"
                  className="text-sm text-ink-secondary transition-colors hover:text-gold"
                >
                  merhaba@roiva.com.tr
                </a>
              </li>
              <li>
                <a
                  href="tel:+902121234567"
                  className="text-sm text-ink-secondary transition-colors hover:text-gold"
                >
                  +90 212 123 45 67
                </a>
              </li>
              <li className="text-sm text-ink-secondary">
                Levent, İstanbul
              </li>
            </ul>

            <div className="mt-6">
              <p className="mb-5 font-mono text-2xs uppercase tracking-widest text-ink-secondary">
                Yasal
              </p>
              {FOOTER_LINKS.yasal.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="block text-xs text-ink-muted transition-colors hover:text-ink-secondary"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border">
        <div className="container-wide flex flex-col gap-2 py-6 md:flex-row md:items-center md:justify-between">
          <p className="font-mono text-2xs text-ink-muted">
            © {new Date().getFullYear()} ROIVA Dijital Ajans. Tüm hakları saklıdır.
          </p>
          <p className="font-mono text-2xs text-ink-muted">
            Tasarım & Geliştirme: ROIVA Stüdyo
          </p>
        </div>
      </div>
    </footer>
  )
}
