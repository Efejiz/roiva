'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const TESTIMONIALS = [
  {
    quote:
      'ROIVA yalnızca web sitemizi yenilemediler; markamızın nasıl konuştuğunu, nasıl göründüğünü ve dijitalde nasıl hissettirdiğini kökten dönüştürdüler. Birlikte çalışmak bir prestij meselesi haline geldi.',
    author: 'Murat Özgür',
    title: 'CEO, Meridyen Holding',
    initials: 'MÖ',
  },
  {
    quote:
      'Ajansımızın kimliğini oluştururken ayrıntıya gösterdikleri özeni ve stratejik derinliği başka hiçbir ajans göstermemişti. Sonuç rakamlarla değil, bir duygu ile ölçülüyor: gurur.',
    author: 'Deniz Şahin',
    title: 'Kurucu, Nova Health',
    initials: 'DŞ',
  },
  {
    quote:
      'E-ticaret platformumuzun dönüşüm oranı 6 ayda %180 arttı ama asıl kazancımız marka imajımızın kurumsal ölçeğe taşınması oldu. ROIVA ile çalışmak bir yatırım, masraf değil.',
    author: 'Aslı Kılıç',
    title: 'CMO, Premia',
    initials: 'AK',
  },
]

export default function Testimonials() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="section-pad border-t border-border bg-surface">
      <div className="container-wide">
        <motion.span
          className="badge mb-10 block"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
        >
          Müşteri Sesleri
        </motion.span>

        <div className="flex flex-col gap-0">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={i}
              className="border-b border-border py-12 first:border-t"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: i * 0.15, ease: [0.19, 1, 0.22, 1] }}
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                {/* Author */}
                <div className="flex items-center gap-4 lg:col-span-3 lg:flex-col lg:items-start">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold/10 font-display text-lg text-gold">
                    {t.initials}
                  </div>
                  <div>
                    <p className="font-medium text-ink">{t.author}</p>
                    <p className="text-sm text-ink-secondary">{t.title}</p>
                  </div>
                </div>

                {/* Quote */}
                <div className="lg:col-span-9">
                  <p className="font-display text-2xl font-light leading-[1.4] tracking-[-0.01em] text-ink md:text-3xl xl:text-4xl">
                    <span className="text-gold">"</span>
                    {t.quote}
                    <span className="text-gold">"</span>
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
