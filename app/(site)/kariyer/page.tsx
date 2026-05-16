import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Kariyer — ROIVA\'da Çalışmak',
  description:
    'ROIVA\'da kariyer yapın. Yaratıcı, teknik ve stratejik alanlarda açık pozisyonlar ve ekip kültürü hakkında bilgi alın.',
}

const OPEN_POSITIONS = [
  {
    title: 'Senior Next.js Geliştirici',
    department: 'Teknoloji',
    type: 'Tam Zamanlı',
    location: 'Hibrit (İstanbul)',
    description:
      'Premium web projelerinde Next.js 14, TypeScript ve GSAP animasyonları konusunda deneyimli geliştirici arıyoruz.',
  },
  {
    title: 'UI/UX Tasarımcı',
    department: 'Tasarım',
    type: 'Tam Zamanlı',
    location: 'Hibrit (İstanbul)',
    description:
      'Awwwards kalitesinde arayüz tasarımı ve güçlü kullanıcı deneyimi prensipleri konusunda uzman tasarımcı.',
  },
  {
    title: 'Motion Designer',
    department: 'Tasarım',
    type: 'Tam Zamanlı / Freelance',
    location: 'Uzaktan',
    description:
      'Rive, Lottie ve After Effects ile çalışan, premium animasyon deneyimine sahip motion tasarımcı.',
  },
  {
    title: 'İçerik Stratejisti',
    department: 'Strateji',
    type: 'Tam Zamanlı',
    location: 'Hibrit (İstanbul)',
    description:
      'B2B kurumsal markalar için düşünce liderliği, marka sesi ve içerik stratejisi konusunda deneyimli içerik uzmanı.',
  },
]

const BENEFITS = [
  { icon: '🏠', title: 'Esnek Çalışma', desc: 'Uzaktan veya hibrit çalışma modeli, esnek saatler' },
  { icon: '📚', title: 'Eğitim Bütçesi', desc: 'Yıllık kişisel gelişim ve eğitim bütçesi' },
  { icon: '🎤', title: 'Konferanslar', desc: 'Ulusal ve uluslararası sektör etkinliklerine katılım' },
  { icon: '💻', title: 'Premium Donanım', desc: 'MacBook Pro ve çalışma için gerekli tüm araçlar' },
  { icon: '🏆', title: 'Performans Primi', desc: 'Yıllık başarı ve projeye dayalı prim sistemi' },
  { icon: '🌍', title: 'Uluslararası Proje', desc: 'Küresel vizyonlu markalar ile çalışma fırsatı' },
]

export default function CareerPage() {
  return (
    <div className="section-pad pt-40 bg-canvas min-h-screen">
      <div className="container-wide">
        {/* Hero */}
        <span className="badge">Kariyer</span>
        <h1 className="mt-8 mb-6 font-display text-6xl font-light leading-[0.95] tracking-[-0.04em] text-ink md:text-8xl">
          Birlikte harika
          <br />
          <span className="italic text-gradient-gold">şeyler yapalım.</span>
        </h1>
        <p className="mb-20 max-w-2xl text-lg leading-relaxed text-ink-secondary">
          ROIVA'da çalışmak; sıfırdan inşa etmek, merak etmek, öğrenmek ve kalıcı iz bırakan
          işlere imza atmak anlamına gelir. Sizi mesleki olarak büyüten, fikrinize değer veren
          bir ortamda çalışmak ister misiniz?
        </p>

        {/* Benefits */}
        <div className="mb-20">
          <p className="mb-8 font-mono text-xs uppercase tracking-widest text-ink-secondary">
            Çalışma avantajları
          </p>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {BENEFITS.map((b) => (
              <div key={b.title} className="card-dark flex items-start gap-4">
                <span className="text-2xl">{b.icon}</span>
                <div>
                  <h3 className="font-medium text-ink">{b.title}</h3>
                  <p className="mt-1 text-sm text-ink-secondary">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Open positions */}
        <div>
          <p className="mb-8 font-mono text-xs uppercase tracking-widest text-ink-secondary">
            Açık Pozisyonlar
          </p>

          <div className="flex flex-col gap-4">
            {OPEN_POSITIONS.map((pos) => (
              <div
                key={pos.title}
                className="group card-dark flex flex-col gap-4 md:flex-row md:items-start md:justify-between"
              >
                <div className="flex-1">
                  <div className="mb-3 flex flex-wrap items-center gap-3">
                    <span className="font-mono text-2xs uppercase tracking-wider text-gold">
                      {pos.department}
                    </span>
                    <span className="font-mono text-2xs text-ink-muted">·</span>
                    <span className="font-mono text-2xs text-ink-muted">{pos.type}</span>
                    <span className="font-mono text-2xs text-ink-muted">·</span>
                    <span className="font-mono text-2xs text-ink-muted">{pos.location}</span>
                  </div>
                  <h3 className="font-display text-2xl font-light text-ink">{pos.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{pos.description}</p>
                </div>
                <div className="shrink-0">
                  <a
                    href={`mailto:kariyer@roiva.com.tr?subject=Başvuru: ${pos.title}`}
                    className="btn-ghost"
                  >
                    Başvur →
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-border bg-surface p-8 text-center">
            <h3 className="font-display text-2xl font-light text-ink">
              Aradığınız pozisyonu görmüyor musunuz?
            </h3>
            <p className="mt-3 text-sm text-ink-secondary">
              Yeteneğinizin ROIVA'ya değer katacağını düşünüyorsanız, açık başvuru yapın.
            </p>
            <a
              href="mailto:kariyer@roiva.com.tr?subject=Açık Başvuru"
              className="btn-primary mt-6 inline-flex"
            >
              Açık Başvuru →
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
