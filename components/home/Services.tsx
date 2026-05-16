'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const SERVICES = [
  {
    number: '01',
    title: 'Marka Kimliği',
    shortTitle: 'Branding',
    description:
      'Markanızın özünü buluyoruz. Logo, tipografi, renk dili, ses tonu ve tüm temas noktalarını kapsayan bütüncül kimlik sistemleri tasarlıyoruz.',
    href: '/hizmetler/marka-kimligi',
    tags: ['Strateji', 'Tasarım', 'Yönergeler'],
  },
  {
    number: '02',
    title: 'Web Tasarım & Geliştirme',
    shortTitle: 'Web',
    description:
      'Ödül düzeyinde kullanıcı deneyimleri. Hız, estetik ve dönüşümü bir arada sunan, teknik açıdan kusursuz dijital platformlar.',
    href: '/hizmetler/web-tasarim',
    tags: ['UI/UX', 'Next.js', 'Animasyon'],
  },
  {
    number: '03',
    title: 'Sosyal Medya Yönetimi',
    shortTitle: 'Sosyal',
    description:
      'Markanızı her platformda tutarlı, güçlü ve ilgi çekici kılan içerik stratejisi, üretim ve yönetim hizmeti.',
    href: '/hizmetler/sosyal-medya',
    tags: ['Strateji', 'İçerik', 'Analitik'],
  },
  {
    number: '04',
    title: 'SEO & Dijital Reklam',
    shortTitle: 'Büyüme',
    description:
      'Arama motorlarında otorite kuruyor, doğru kitleye doğru mesajla ulaşıyor ve ölçülebilir büyüme sağlıyoruz.',
    href: '/hizmetler/seo',
    tags: ['SEO', 'Performance', 'Analiz'],
  },
  {
    number: '05',
    title: 'E-Ticaret Çözümleri',
    shortTitle: 'E-Ticaret',
    description:
      'Satışı artıran, müşteriyi elde tutan ve marka değerini yansıtan premium e-ticaret deneyimleri kuruyoruz.',
    href: '/hizmetler/eticaret',
    tags: ['Platform', 'UX', 'Dönüşüm'],
  },
  {
    number: '06',
    title: 'Dijital Dönüşüm Danışmanlığı',
    shortTitle: 'Danışmanlık',
    description:
      'Organizasyonunuzun dijital geleceğini planlıyor, süreçleri modernize ediyor ve ekibinizi dönüşüme hazırlıyoruz.',
    href: '/hizmetler/dijital-donusum',
    tags: ['Strateji', 'Danışmanlık', 'Uygulama'],
  },
]

export default function Services() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  return (
    <section ref={ref} className="section-pad border-t border-border bg-surface">
      <div className="container-wide">
        {/* Header */}
        <div className="mb-16 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <motion.span
              className="badge"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
            >
              Hizmetlerimiz
            </motion.span>
            <motion.h2
              className="mt-6 font-display text-5xl font-light tracking-[-0.03em] text-ink md:text-6xl"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
            >
              Her ihtiyaca,
              <br />
              <span className="italic text-gradient-gold">tek çatı.</span>
            </motion.h2>
          </div>
          <div className="lg:col-span-7 lg:flex lg:items-end">
            <motion.p
              className="text-base leading-relaxed text-ink-secondary"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Markanızın dijital varlığının tüm boyutlarını kapsayan entegre hizmet paketleri.
              Her çalışma kendi başına bir mükemmellik, hepsi bir arada güçlü bir ekosistem.
            </motion.p>
          </div>
        </div>

        {/* Services list */}
        <div className="border-t border-border">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.07, ease: [0.19, 1, 0.22, 1] }}
            >
              <Link
                href={service.href}
                className="group block border-b border-border py-8 transition-all duration-300 hover:border-gold/30"
                onMouseEnter={() => setActiveIndex(i)}
                onMouseLeave={() => setActiveIndex(null)}
              >
                <div className="grid grid-cols-12 items-center gap-4">
                  <span className="col-span-1 font-mono text-xs text-ink-muted">
                    {service.number}
                  </span>

                  <div className="col-span-11 md:col-span-4">
                    <h3 className="font-display text-3xl font-light text-ink transition-colors duration-300 group-hover:text-gold md:text-4xl">
                      {service.title}
                    </h3>
                  </div>

                  <AnimatePresence>
                    {activeIndex === i && (
                      <motion.p
                        className="col-span-12 hidden text-sm leading-relaxed text-ink-secondary md:col-span-5 md:block"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.3 }}
                      >
                        {service.description}
                      </motion.p>
                    )}
                  </AnimatePresence>

                  <div className="col-span-11 flex items-center justify-between md:col-span-2">
                    <div className="flex gap-2 flex-wrap">
                      {service.tags.slice(0, 2).map((tag) => (
                        <span key={tag} className="hidden font-mono text-2xs text-ink-muted xl:block">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="ml-auto flex h-10 w-10 items-center justify-center rounded-full border border-border text-ink-secondary transition-all duration-300 group-hover:border-gold group-hover:text-gold">
                      →
                    </span>
                  </div>
                </div>

                {/* Mobile description */}
                <AnimatePresence>
                  {activeIndex === i && (
                    <motion.p
                      className="mt-4 text-sm leading-relaxed text-ink-secondary md:hidden"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {service.description}
                    </motion.p>
                  )}
                </AnimatePresence>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <Link href="/hizmetler" className="btn-ghost">
            Tüm Hizmetleri İnceleyin →
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
