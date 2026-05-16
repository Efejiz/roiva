import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Insights — Düşünce Liderliği',
  description:
    'ROIVA\'dan dijital pazarlama, marka stratejisi, web tasarım ve sektör trendleri üzerine derinlikli yazılar.',
}

const POSTS = [
  {
    slug: 'kurumsal-marka-kimligi-neden-stratejik-bir-yatirimdir',
    category: 'Strateji',
    title: 'Kurumsal Marka Kimliği Neden Stratejik Bir Yatırımdır?',
    excerpt: 'Logo bir marka değildir. Ancak güçlü bir logo, bir kimlik sisteminin görünür ucudur. Gerçek yatırım nerede başlar?',
    readTime: '7 dk', date: 'Mayıs 2025', featured: true,
  },
  {
    slug: 'awwwards-seviyesinde-web-sitesi-nasil-yapilir',
    category: 'Tasarım',
    title: 'Awwwards Seviyesinde Web Sitesi: Sadece Estetik Değil, Deneyim',
    excerpt: 'Ödül alan dijital deneyimlerin ortak paydası ne? Tasarım mı, animasyon mu, teknik altyapı mı? Cevap daha bütünsel.',
    readTime: '9 dk', date: 'Nisan 2025', featured: false,
  },
  {
    slug: 'b2b-markalarda-sosyal-medya-stratejisi',
    category: 'Pazarlama',
    title: 'B2B Markalarda Sosyal Medya: Neden Çoğu Ajans Yanlış Yapıyor?',
    excerpt: 'Kurumsal markalar için sosyal medya; viral içerikten değil, güven inşasından geçer. Farklı yaklaşım, farklı sonuç.',
    readTime: '6 dk', date: 'Mart 2025', featured: false,
  },
  {
    slug: 'seo-2025-yapay-zeka-sonrasi',
    category: 'Teknoloji',
    title: 'SEO 2025: Yapay Zeka Sonrası Organik Büyüme Nasıl Görünüyor?',
    excerpt: 'Google\'ın AI Overview'ı ve SGE ile SEO kuralları yeniden yazılıyor. Peki kurumsal markalar ne yapmalı?',
    readTime: '11 dk', date: 'Şubat 2025', featured: false,
  },
  {
    slug: 'retainer-model-ajans-iliskisi',
    category: 'Strateji',
    title: 'Retainer Model: Proje Bazlı Değil, Uzun Vadeli Ortaklık Neden Kazandırır?',
    excerpt: 'Tek seferlik projeler hız verir ama derin bağlamı kaçırır. Retainer ilişki neden uzun vadede daha yüksek ROI sağlar?',
    readTime: '8 dk', date: 'Ocak 2025', featured: false,
  },
  {
    slug: 'premium-eticaret-urun-fotografciligi',
    category: 'Tasarım',
    title: 'Premium E-Ticaret için Ürün Görsellemesi: Dönüşümü Etkileyen Detaylar',
    excerpt: 'Ürün görselleri satın alma kararının %93\'ünü etkiliyor. Peki premium markalar bunu nasıl doğru yapıyor?',
    readTime: '7 dk', date: 'Aralık 2024', featured: false,
  },
  {
    slug: 'gsap-framer-motion-animasyon-stratejisi',
    category: 'Teknoloji',
    title: 'GSAP vs Framer Motion: Premium Web Projeleri için Animasyon Stratejisi',
    excerpt: 'İki güçlü animasyon kütüphanesini gerçek projelerden örneklerle karşılaştırıyoruz. Hangisi ne zaman tercih edilmeli?',
    readTime: '12 dk', date: 'Kasım 2024', featured: false,
  },
  {
    slug: 'kuresel-markalar-lokal-strateji',
    category: 'Strateji',
    title: 'Küresel Marka, Yerel Güvenilirlik: Türk Şirketlerinin Uluslararasılaşma Yol Haritası',
    excerpt: 'Global ölçekte yarışmak isteyen Türk markalar için dijital kimlik, dil ve konumlanma stratejisi.',
    readTime: '10 dk', date: 'Ekim 2024', featured: false,
  },
  {
    slug: 'web3-markalar-icin-ne-ifade-ediyor',
    category: 'Teknoloji',
    title: 'Web3 Kurumsal Markalar için Ne İfade Ediyor?',
    excerpt: 'Blockchain, NFT ve merkeziyetsiz internet döneminde kurumsal marka stratejisi nasıl şekillenecek?',
    readTime: '9 dk', date: 'Eylül 2024', featured: false,
  },
  {
    slug: 'tasarim-sistemi-neden-kritik',
    category: 'Tasarım',
    title: 'Tasarım Sistemi Neden Her Ölçekteki Marka için Kritik?',
    excerpt: 'Figma\'da component library\'den fazlası: iyi bir tasarım sistemi ekip verimliliğini nasıl katlar?',
    readTime: '8 dk', date: 'Ağustos 2024', featured: false,
  },
]

const CATEGORIES = ['Tümü', 'Strateji', 'Tasarım', 'Teknoloji', 'Pazarlama', 'Kültür']

export default function InsightsPage() {
  const featured = POSTS.find((p) => p.featured)
  const rest = POSTS.filter((p) => !p.featured)

  return (
    <div className="section-pad pt-40 bg-canvas min-h-screen">
      <div className="container-wide">
        <span className="badge">Insights</span>
        <h1 className="mt-8 mb-6 font-display text-6xl font-light tracking-[-0.04em] text-ink md:text-8xl">
          Düşünce Liderliği
        </h1>
        <p className="mb-16 max-w-xl text-base leading-relaxed text-ink-secondary">
          Sektörü yakından takip ediyor, trendleri erken yakalıyor ve kurumsal markalar için
          anlam taşıyan içerikler üretiyoruz.
        </p>

        {/* Featured */}
        {featured && (
          <Link href={`/insights/${featured.slug}`} className="group mb-16 block">
            <div className="aspect-[21/9] overflow-hidden rounded-3xl bg-surface2 mb-8">
              <div className="h-full w-full bg-gradient-to-br from-gold/5 to-transparent transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div className="flex items-start justify-between">
              <div className="max-w-3xl">
                <div className="mb-4 flex items-center gap-4">
                  <span className="badge">{featured.category}</span>
                  <span className="badge bg-gold/20 text-gold border-gold/40">Öne Çıkan</span>
                </div>
                <h2 className="font-display text-4xl font-light text-ink transition-colors group-hover:text-gold md:text-5xl">
                  {featured.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink-secondary">{featured.excerpt}</p>
              </div>
            </div>
            <div className="mt-6 flex items-center gap-6 border-t border-border pt-6">
              <span className="font-mono text-xs text-ink-muted">{featured.date}</span>
              <span className="font-mono text-xs text-ink-muted">{featured.readTime} okuma</span>
              <span className="ml-auto font-mono text-xs text-gold opacity-0 transition-opacity group-hover:opacity-100">
                Oku →
              </span>
            </div>
          </Link>
        )}

        {/* Rest */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
          {rest.map((post) => (
            <Link key={post.slug} href={`/insights/${post.slug}`} className="group">
              <div className="mb-5 aspect-[16/9] overflow-hidden rounded-xl bg-surface2">
                <div className="h-full w-full bg-gradient-to-br from-gold/5 to-transparent transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs uppercase tracking-wider text-gold">{post.category}</span>
                <span className="font-mono text-xs text-ink-muted">{post.readTime}</span>
              </div>
              <h3 className="mt-3 font-display text-2xl font-light text-ink transition-colors group-hover:text-gold">
                {post.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{post.excerpt}</p>
              <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                <span className="font-mono text-xs text-ink-muted">{post.date}</span>
                <span className="font-mono text-xs text-gold opacity-0 transition-opacity group-hover:opacity-100">→</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
