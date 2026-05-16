'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'

const POSTS = [
  {
    slug: 'kurumsal-marka-kimligi-neden-stratejik-bir-yatirimdir',
    category: 'Strateji',
    title: 'Kurumsal Marka Kimliği Neden Stratejik Bir Yatırımdır?',
    excerpt:
      'Logo bir marka değildir. Ancak güçlü bir logo, bir kimlik sisteminin görünür ucudur. Gerçek yatırım nerede başlar?',
    readTime: '7 dk',
    date: 'Mayıs 2025',
  },
  {
    slug: 'awwwards-seviyesinde-web-sitesi-nasil-yapilir',
    category: 'Tasarım',
    title: 'Awwwards Seviyesinde Web Sitesi: Sadece Estetik Değil, Deneyim',
    excerpt:
      'Ödül alan dijital deneyimlerin ortak paydası ne? Tasarım mı, animasyon mu, teknik altyapı mı? Cevap daha bütünsel.',
    readTime: '9 dk',
    date: 'Nisan 2025',
  },
  {
    slug: 'b2b-markalarda-sosyal-medya-stratejisi',
    category: 'Pazarlama',
    title: 'B2B Markalarda Sosyal Medya: Neden Çoğu Ajans Yanlış Yapıyor?',
    excerpt:
      'Kurumsal markalar için sosyal medya; viral içerikten değil, güven inşasından geçer. Farklı yaklaşım, farklı sonuç.',
    readTime: '6 dk',
    date: 'Mart 2025',
  },
]

export default function Insights() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="section-pad bg-canvas">
      <div className="container-wide">
        <div className="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <motion.span
              className="badge"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
            >
              Düşünce Liderliği
            </motion.span>
            <motion.h2
              className="mt-6 font-display text-5xl font-light tracking-[-0.03em] text-ink md:text-6xl"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
            >
              Sektörü okuyoruz,
              <br />
              <span className="italic text-gradient-gold">ilham veriyoruz.</span>
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
          >
            <Link href="/insights" className="btn-ghost">
              Tüm Yazılar →
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {POSTS.map((post, i) => (
            <motion.article
              key={post.slug}
              className="group"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 + i * 0.1, ease: [0.19, 1, 0.22, 1] }}
            >
              <Link href={`/insights/${post.slug}`} className="block">
                {/* Cover placeholder */}
                <div className="mb-6 aspect-[16/9] overflow-hidden rounded-xl bg-surface2">
                  <div className="h-full w-full bg-gradient-to-br from-gold/5 to-transparent transition-transform duration-700 group-hover:scale-105" />
                </div>

                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-wider text-gold">
                    {post.category}
                  </span>
                  <span className="font-mono text-xs text-ink-muted">{post.readTime} okuma</span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-light leading-snug text-ink transition-colors duration-300 group-hover:text-gold">
                  {post.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">{post.excerpt}</p>

                <div className="mt-5 flex items-center justify-between border-t border-border pt-5">
                  <span className="font-mono text-xs text-ink-muted">{post.date}</span>
                  <span className="font-mono text-xs text-gold opacity-0 transition-opacity group-hover:opacity-100">
                    Oku →
                  </span>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
