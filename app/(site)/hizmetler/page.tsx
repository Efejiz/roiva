import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Hizmetler — 360° Dijital Çözümler',
  description:
    'ROIVA\'nın sunduğu marka kimliği, web tasarım, sosyal medya, SEO, e-ticaret ve dijital dönüşüm hizmetleri. Kurumsal markalar için tam kapsamlı dijital ekosistem.',
}

const SERVICES = [
  {
    slug: 'marka-kimligi',
    title: 'Marka Kimliği',
    description: 'Logo, tipografi, renk sistemi ve tüm temas noktalarını kapsayan bütüncül kimlik tasarımı.',
    includes: ['Logo & Görsel Kimlik', 'Tipografi Sistemi', 'Renk Paleti', 'Marka Yönergesi', 'Temas Noktaları'],
  },
  {
    slug: 'marka-stratejisi',
    title: 'Marka Stratejisi',
    description: 'Pazarda konumlanma, hedef kitle tanımı ve uzun vadeli marka büyüme stratejisi.',
    includes: ['Pazar Analizi', 'Hedef Kitle Araştırması', 'Konumlandırma', 'Marka Manifestosu', 'Rekabet Haritası'],
  },
  {
    slug: 'web-tasarim',
    title: 'Web Tasarım',
    description: 'Ödül düzeyinde kullanıcı deneyimi ve premium estetik sunan kurumsal web siteleri.',
    includes: ['UX Araştırma', 'UI Tasarım', 'Prototip', 'Animasyon Stratejisi', 'Responsive Tasarım'],
  },
  {
    slug: 'web-gelistirme',
    title: 'Web Geliştirme',
    description: 'Next.js ve Firebase tabanlı, hızlı, güvenli ve ölçeklenebilir web platformları.',
    includes: ['Next.js 14', 'Firebase', 'TypeScript', 'GSAP Animasyonları', 'SEO Teknik Altyapı'],
  },
  {
    slug: 'sosyal-medya',
    title: 'Sosyal Medya',
    description: 'Kurumsal markalar için strateji, içerik üretimi ve yönetim hizmeti.',
    includes: ['Platform Stratejisi', 'İçerik Takvimi', 'Görsel Üretim', 'Video İçerik', 'Performans Raporları'],
  },
  {
    slug: 'icerik-uretimi',
    title: 'İçerik Üretimi',
    description: 'Marka hikayeciliği, düşünce liderliği ve dönüşüm odaklı içerik stratejisi.',
    includes: ['İçerik Stratejisi', 'Blog & Makale', 'Video Script', 'Whitepaper', 'Vaka Çalışmaları'],
  },
  {
    slug: 'seo',
    title: 'SEO',
    description: 'Uzun vadeli organik büyüme için teknik SEO, içerik ve otorite inşa stratejisi.',
    includes: ['Teknik SEO Denetimi', 'Anahtar Kelime Stratejisi', 'İçerik Optimizasyonu', 'Link Building', 'GA4 Raporlama'],
  },
  {
    slug: 'dijital-reklam',
    title: 'Dijital Reklam Stratejisi',
    description: 'Google, Meta ve LinkedIn\'de marka tutarlılığını koruyan premium reklam stratejisi.',
    includes: ['Strateji & Planlama', 'Kreatif Yön', 'A/B Test', 'Bütçe Optimizasyonu', 'Raporlama'],
  },
  {
    slug: 'eticaret',
    title: 'E-Ticaret',
    description: 'Satışı artıran, marka değerini yansıtan premium e-ticaret deneyimleri.',
    includes: ['Platform Seçimi', 'UX & Dönüşüm Optimizasyonu', 'Ürün Fotoğrafçılığı Danışmanlığı', 'Entegrasyonlar', 'Büyüme Stratejisi'],
  },
  {
    slug: 'dijital-donusum',
    title: 'Dijital Dönüşüm',
    description: 'Organizasyonunuzun dijital geleceğini planlayan kapsamlı danışmanlık hizmeti.',
    includes: ['Dijital Olgunluk Değerlendirmesi', 'Süreç Analizi', 'Teknoloji Yol Haritası', 'Ekip Eğitimi', 'Uygulama Takibi'],
  },
]

export default function ServicesPage() {
  return (
    <div className="section-pad pt-40 bg-canvas min-h-screen">
      <div className="container-wide">
        <span className="badge">Hizmetler</span>
        <h1 className="mt-8 mb-6 font-display text-6xl font-light tracking-[-0.04em] text-ink md:text-8xl">
          360° Dijital Ekosistem
        </h1>
        <p className="mb-16 max-w-2xl text-lg leading-relaxed text-ink-secondary">
          Her hizmet bağımsız bir mükemmellik sunar. Ancak hepsi bir arada kurumsal markanızın
          dijital varlığını kapsamlı ve bütüncül olarak güçlendirir.
        </p>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {SERVICES.map((service, i) => (
            <Link
              key={service.slug}
              href={`/hizmetler/${service.slug}`}
              className="group card-dark"
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-2xs text-ink-muted">0{i + 1}</span>
                <span className="text-ink-secondary transition-colors group-hover:text-gold">→</span>
              </div>
              <h2 className="mt-6 font-display text-3xl font-light text-ink transition-colors group-hover:text-gold">
                {service.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">{service.description}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {service.includes.slice(0, 3).map((inc) => (
                  <span key={inc} className="rounded-full bg-surface2 px-3 py-1 font-mono text-2xs text-ink-muted">
                    {inc}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
