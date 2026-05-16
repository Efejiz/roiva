'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const TEAM = [
  {
    name: 'Emre Kaya', title: 'Kurucu & Strateji Direktörü',
    bio: '2016\'da ROIVA\'yı kurdu. Daha önce London School of Economics mezuniyeti ardından Barcelona ve Londra\'da uluslararası ajans deneyimi edindi. Marka stratejisi ve kurumsal kimlik alanında 15 yıl.',
    initials: 'EK', expertise: ['Marka Stratejisi', 'Kurumsal Kimlik', 'İş Geliştirme'],
  },
  {
    name: 'Selin Arslan', title: 'Yaratıcı Direktör',
    bio: 'Mimar Sinan Güzel Sanatlar Üniversitesi mezunu. Berlin ve Kopenhag\'da çalıştı. Minimalist tasarım anlayışı ve güçlü hikaye anlatımıyla 3 Awwwards, 2 CSS Design Award sahibi.',
    initials: 'SA', expertise: ['UI/UX', 'Marka Tasarımı', 'Motion Design'],
  },
  {
    name: 'Burak Demir', title: 'Teknik Direktör',
    bio: 'ODTÜ Bilgisayar Mühendisliği. 10 yıldır premium web geliştirme alanında. WebGL, Three.js ve animasyon teknolojilerinde Türkiye\'nin önde gelen uzmanlarından.',
    initials: 'BD', expertise: ['Next.js', 'Three.js', 'Firebase'],
  },
  {
    name: 'Ece Yıldız', title: 'İçerik Stratejisti',
    bio: 'Boğaziçi Üniversitesi İletişim mezunu. Düşünce liderliği içerikleri, marka sesi ve kurumsal iletişim alanında 10+ yıl. Türkiye\'nin önde gelen kurumsal markalarıyla çalıştı.',
    initials: 'EY', expertise: ['İçerik Stratejisi', 'Marka Sesi', 'SEO'],
  },
  {
    name: 'Can Yılmaz', title: 'Motion Design Direktörü',
    bio: 'İTÜ Endüstri Ürünleri Tasarımı mezunu. Rive ve GSAP animasyonları, interaktif deneyimler ve premium loading ekranları konusunda sektörün tanınan ismi.',
    initials: 'CY', expertise: ['GSAP', 'Rive', 'Framer Motion'],
  },
  {
    name: 'Melis Öztürk', title: 'Hesap Direktörü',
    bio: 'Bilkent Üniversitesi İşletme mezunu. Kurumsal müşteri ilişkileri ve proje yönetimi. Retainer model ve uzun vadeli ortaklık stratejilerinde 8 yıl deneyim.',
    initials: 'MÖ', expertise: ['Müşteri İlişkileri', 'Proje Yönetimi', 'Büyüme'],
  },
]

export default function StudioTeam() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} id="ekip" className="section-pad bg-canvas">
      <div className="container-wide">
        <motion.span
          className="badge"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
        >
          Ekibimiz
        </motion.span>
        <motion.h2
          className="mt-6 mb-16 font-display text-5xl font-light tracking-[-0.03em] text-ink md:text-6xl"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
        >
          Arkamızdaki
          <br />
          <span className="italic text-gradient-gold">isimler.</span>
        </motion.h2>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
          {TEAM.map((member, i) => (
            <motion.div
              key={member.name}
              className="card-dark"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 + i * 0.08, ease: [0.19, 1, 0.22, 1] }}
            >
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gold/10 font-display text-xl text-gold">
                {member.initials}
              </div>
              <h3 className="font-display text-2xl font-light text-ink">{member.name}</h3>
              <p className="mt-1 font-mono text-xs uppercase tracking-wide text-gold">{member.title}</p>
              <p className="mt-4 text-sm leading-relaxed text-ink-secondary">{member.bio}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {member.expertise.map((e) => (
                  <span key={e} className="rounded-full bg-surface2 px-3 py-1 font-mono text-2xs text-ink-secondary">
                    {e}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
