'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const VALUES = [
  {
    title: 'Strateji önce gelir',
    description:
      'Her güzel şeyin arkasında güçlü bir düşünce yatar. Tasarıma geçmeden önce "neden" sorusunun cevabını buluruz.',
  },
  {
    title: 'Detayda gizlidir',
    description:
      'Fark yaratan, göze çarpmayan ayrıntılardır. Tipografi boşluğundan animasyon hızına kadar her karar özenlidir.',
  },
  {
    title: 'Müşteriyle, müşteri için',
    description:
      'Müşteri ilişkisi bir hizmet değil, ortaklıktır. Başarınız bizim başarımızdır — bu bir slogan değil, taahhüttür.',
  },
  {
    title: 'Sürekli öğrenmek',
    description:
      'Dijital dünya durmadan değişir. Biz de. Ekibimiz sürekli yeni teknoloji, yöntem ve perspektifle kendini besler.',
  },
]

export default function StudioPhilosophy() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="section-pad border-t border-border bg-surface">
      <div className="container-wide">
        <div className="mb-16 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <motion.span
              className="badge"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
            >
              Felsefemiz
            </motion.span>
            <motion.h2
              className="mt-6 font-display text-5xl font-light tracking-[-0.03em] text-ink md:text-6xl"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
            >
              Neden farklıyız?
              <br />
              <span className="italic text-gradient-gold">Çünkü önemsiyoruz.</span>
            </motion.h2>
          </div>
          <div className="lg:col-span-7 lg:pt-4">
            <motion.p
              className="text-lg leading-relaxed text-ink-secondary"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.3 }}
            >
              Premium ajanslar arasında bizi gerçekten ayıran şey teknoloji ya da estetik değil —
              her projeye kattığımız anlam derinliğidir. Markanız bizim için bir dosya değil,
              bir sorumluluktur.
            </motion.p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {VALUES.map((value, i) => (
            <motion.div
              key={value.title}
              className="border-t border-border pt-8"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.1, ease: [0.19, 1, 0.22, 1] }}
            >
              <span className="font-mono text-2xs uppercase tracking-widest text-gold">
                0{i + 1}
              </span>
              <h3 className="mt-3 font-display text-3xl font-light text-ink">{value.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
