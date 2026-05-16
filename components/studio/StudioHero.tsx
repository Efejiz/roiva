'use client'

import { motion } from 'framer-motion'

export default function StudioHero() {
  return (
    <section className="section-pad pt-40 bg-canvas">
      <div className="container-wide">
        <motion.span
          className="badge"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          Stüdyo
        </motion.span>

        <motion.h1
          className="mt-8 max-w-4xl font-display text-7xl font-light leading-[0.95] tracking-[-0.04em] text-ink md:text-9xl"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.19, 1, 0.22, 1] }}
        >
          Marka yapmak
          <br />
          <span className="italic text-gradient-gold">bir sanattır.</span>
        </motion.h1>

        <motion.div
          className="mt-12 grid grid-cols-1 gap-8 border-t border-border pt-12 md:grid-cols-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.6 }}
        >
          <p className="text-lg leading-relaxed text-ink-secondary">
            ROIVA, 2016 yılında İstanbul'dan dünyaya açılan bir niyet ile kuruldu.
            Kurumsal markaların dijital deneyimlerini stratejik düşünce, cesur tasarım ve
            teknik mükemmellikle yeniden tanımlamak için.
          </p>
          <p className="text-base leading-relaxed text-ink-secondary">
            Bugün 120'den fazla tamamlanmış proje, 40'tan fazla uzun vadeli müşteri ortaklığı
            ve uluslararası ödüllerle Türkiye'nin en prestijli dijital ajanslarından biri
            olarak konumlanıyoruz. Ancak bize göre en önemli ödül, müşterilerimizin
            büyüme hikayelerinin bir parçası olmak.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
