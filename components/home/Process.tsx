'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Dinliyoruz',
    description:
      'Her proje bir sohbetle başlar. Markanızı, hedeflerinizi, müşterilerinizi ve hayallerinizi anlayarak başlıyoruz. Çünkü gerçek çözüm, gerçek anlayıştan doğar.',
    duration: '1–2 Hafta',
  },
  {
    number: '02',
    title: 'Düşünüyoruz',
    description:
      'Araştırma, rekabet analizi, hedef kitle içgörüleri ve sektör verilerinden beslenen stratejik düşünce sürecimiz; her kararın arkasında sağlam bir temel oluşturur.',
    duration: '2–3 Hafta',
  },
  {
    number: '03',
    title: 'Tasarlıyoruz',
    description:
      'Stratejiyi görsel ve dijital deneyime dönüştürüyoruz. İlk eskizden nihai çıktıya kadar her aşama titizlikle kurgulanır, markanızın tonu korunur.',
    duration: '3–6 Hafta',
  },
  {
    number: '04',
    title: 'Hayata Geçiriyoruz',
    description:
      'Tasarım üretime, üretim yayına, yayın büyümeye dönüşür. Teknik mükemmellik ve yaratıcı vizyon tek bir çatı altında buluşur.',
    duration: '2–4 Hafta',
  },
  {
    number: '05',
    title: 'Büyütüyoruz',
    description:
      'Proje bitmez, ilişki başlar. Sürekli optimizasyon, veri analizi ve içerik üretimiyle markanızın dijital varlığını canlı tutuyoruz.',
    duration: 'Sürekli',
  },
]

export default function Process() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="section-pad bg-canvas">
      <div className="container-wide">
        <div className="mb-16 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <motion.span
              className="badge"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
            >
              Yaklaşımımız
            </motion.span>
            <motion.h2
              className="mt-6 font-display text-5xl font-light tracking-[-0.03em] text-ink md:text-6xl"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
            >
              Süreç değil,
              <br />
              <span className="italic text-gradient-gold">ortaklık.</span>
            </motion.h2>
          </div>
          <div className="lg:col-span-7 lg:flex lg:items-end">
            <motion.p
              className="text-base leading-relaxed text-ink-secondary"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              ROIVA\'da metodoloji bir araçtır, amaç değil. Her marka benzersizdir ve
              yaklaşımımız buna göre şekillenir. Ancak her projede ortak olan bir şey var:
              sonuca olan bağlılığımız.
            </motion.p>
          </div>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[calc(2rem_+_1px)] top-0 h-full w-px bg-border lg:left-[4.5rem]" />

          <div className="flex flex-col gap-0">
            {PROCESS_STEPS.map((step, i) => (
              <motion.div
                key={step.number}
                className="relative grid grid-cols-1 gap-6 pb-16 pl-16 lg:grid-cols-12 lg:gap-10 lg:pl-28"
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.15 + i * 0.1, ease: [0.19, 1, 0.22, 1] }}
              >
                {/* Step dot */}
                <div className="absolute left-6 top-1 flex h-8 w-8 items-center justify-center rounded-full border border-border bg-canvas lg:left-14">
                  <span className="font-mono text-2xs text-gold">{step.number}</span>
                </div>

                <div className="lg:col-span-3">
                  <h3 className="font-display text-3xl font-light text-ink">{step.title}</h3>
                  <p className="mt-2 font-mono text-xs text-ink-muted">{step.duration}</p>
                </div>
                <div className="lg:col-span-9">
                  <p className="text-base leading-relaxed text-ink-secondary">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
