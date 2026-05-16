import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import ProjectDetail from '@/components/projects/ProjectDetail'

// Static project data — production'da Firebase'den çekilir
const PROJECTS: Record<string, ProjectData> = {
  'meridyen-holding-kurumsal-kimlik': {
    slug: 'meridyen-holding-kurumsal-kimlik',
    title: 'Meridyen Holding',
    client: 'Meridyen Holding A.Ş.',
    summary: 'Türkiye\'nin köklü holding yapılarından birinin kurumsal kimliğini dijital çağa taşıdık.',
    category: 'Kurumsal Kimlik & Dijital Dönüşüm',
    year: 2024,
    duration: '6 ay',
    tags: ['Branding', 'Web', 'Strateji'],
    brief: `Meridyen Holding, 1987'de kurulan ve gıda, lojistik, enerji gibi birden fazla sektörde faaliyet gösteren köklü bir Türk holding yapısıydı. Ancak dijital varlıkları, şirketin gerçek büyüklüğü ve prestijini yansıtmıyordu. Kurumsal web sitesi 2010'da yapılmıştı; mobil uyumlu değildi, içerik yönetimi zordu ve kurumsal yatırımcı iletişimini desteklemiyordu.`,
    strategy: `Araştırma sürecimizde grubun ana marka değerleri olarak "güvenilirlik, sürdürülebilirlik ve liderlik" öne çıktı. Bu değerleri görsel ve dijital dilde en iyi ifade eden yol; sade ama güçlü tipografi, çelik-gri ve altın tonlarından oluşan minimalist palet ve kurumsal ama sıcak bir söylemdi. Rakip analizi, sektörün genellikle kalabalık ve eski tarz kurumsal siteleri tercih ettiğini gösterdi — biz kasıtlı olarak zıt yönde konumlandık.`,
    solution: `Yeni Meridyen kurumsal sitesi; Next.js 14 ile geliştirildi, Firebase ile yönetildi. Holding yapısı için özel hazırlanan "grup şirketleri navigasyonu" ile kullanıcı kolayca alt şirketler arasında gezinebildi. Yatırımcı ilişkileri modülü, basın bültenleri bölümü ve kariyer sayfası sıfırdan tasarlandı. Premium GSAP scroll animasyonları ve Rive ile üretilen ikonlar, siteye Awwwards kalitesinde bir deneyim kattı.`,
    results: `Site yayına girdiğinin ilk 3 ayında yatırımcı sorgu formlarında %240 artış yaşandı. Ortalama oturum süresi 1:20'den 4:45'e yükseldi. Google kurumsal arama sonuçlarında ilk sayfaya taşındı. Holding CEO'su "Bu site bizi 10 yıl gençleştirdi" yorumunu yaptı.`,
    kpis: [
      { label: 'Yatırımcı Başvurusu', value: '+240%', description: 'İlk 3 ayda artış' },
      { label: 'Oturum Süresi', value: '4:45', description: '1:20\'den yükselen ortalama' },
      { label: 'Organik Trafik', value: '+180%', description: '6 ay içinde' },
      { label: 'Mobil Kullanım', value: '%68', description: 'Toplam trafikte pay' },
    ],
    testimonial: {
      quote: 'ROIVA yalnızca web sitemizi yenilemediler; markamızın nasıl konuştuğunu, nasıl göründüğünü ve dijitalde nasıl hissettirdiğini kökten dönüştürdüler. Birlikte çalışmak bir prestij meselesi haline geldi.',
      author: 'Murat Özgür',
      title: 'CEO, Meridyen Holding',
    },
    coverColor: '#1A1A1A',
    relatedSlugs: ['nova-health-dijital-deneyim', 'premia-eticaret-platformu'],
  },
  'nova-health-dijital-deneyim': {
    slug: 'nova-health-dijital-deneyim',
    title: 'Nova Health',
    client: 'Nova Health Sağlık Hizmetleri A.Ş.',
    summary: 'Türkiye\'nin büyüyen özel sağlık ağı için güveni öne alan dijital deneyim tasarımı.',
    category: 'UX/UI & Web Geliştirme',
    year: 2024,
    duration: '4 ay',
    tags: ['Web', 'UI/UX', 'Branding'],
    brief: `Nova Health, İstanbul ve Ankara'da 8 klinik ile hizmet veren hızla büyüyen bir özel sağlık zinciriydi. Dijital randevu sistemi kullanıcılar için karmaşık ve güvensizdi; hasta memnuniyet skorları sistem kullanımı sonrası düşüyordu. Aynı zamanda kurumsal kimlik; modern, güvende hissettiren ama steril görünümden kaçınan bir dil arıyordu.`,
    strategy: `Sağlık alanında kullanıcı araştırması; "güven", "hız" ve "kişisellik" üçlüsünün belirleyici olduğunu ortaya koydu. Nova Health'in rakiplerine göre en güçlü yanı doktor kadrosunun birebir ilgisiydi — bunu öne çıkardık. Tasarım sistemi; yumuşak bej-beyaz arka planlar üzerinde koyu bir accent renk olarak gece mavi ve altın tonu kullandı.`,
    solution: `Yeni platform; online randevu akışını 11 adımdan 3 adıma indirdi. Doktor profil sayfaları derinleştirildi — CV, video tanışma, hasta yorumları entegre edildi. İçerik stratejisi kapsamında her uzmanlık dalı için SEO-odaklı sağlık rehberi içerikleri üretildi. Framer Motion ile sayfa geçişleri medikal bir soğukluktan uzaklaştırıldı.`,
    results: `Online randevu oranı 3 ayda %310 arttı. Doktor profil sayfaları en yüksek ziyaret alan sayfa kategorisi oldu. Organik arama trafiği 5 ayda 4 katına çıktı. App Store puanı 3.2'den 4.7'ye yükseldi.`,
    kpis: [
      { label: 'Online Randevu', value: '+310%', description: 'İlk 3 ayda artış' },
      { label: 'Organik Trafik', value: '4x', description: '5 ay içinde büyüme' },
      { label: 'App Store Puanı', value: '4.7', description: '3.2\'den yükseldi' },
      { label: 'Randevu Terk Oranı', value: '-%62', description: 'Akış optimizasyonu' },
    ],
    testimonial: {
      quote: 'Dijital randevu sürecimiz artık bir engel değil, güven inşa eden bir deneyim. Hastaların doktorlarımızla daha online bağlantı kurmasını sağladı.',
      author: 'Deniz Şahin',
      title: 'CEO, Nova Health',
    },
    coverColor: '#161616',
    relatedSlugs: ['meridyen-holding-kurumsal-kimlik', 'premia-eticaret-platformu'],
  },
  'premia-eticaret-platformu': {
    slug: 'premia-eticaret-platformu',
    title: 'Premia',
    client: 'Premia Yaşam Ürünleri Ltd. Şti.',
    summary: 'Premium ev tekstili markasının e-ticaret platformunu lüks perakende estetiğiyle buluşturdu.',
    category: 'E-Ticaret & Marka Kimliği',
    year: 2023,
    duration: '5 ay',
    tags: ['E-Ticaret', 'Branding', 'Web'],
    brief: `Premia, 2019'da kurulan ve orta-üst segment ev tekstili ürünleri satan büyüyen bir D2C markasıydı. Mevcut Shopify teması rakiplerine fazla benziyordu; ürünlerin gerçek kalitesi ve hikayesi dijitalde yeterince aktarılamıyordu. Sepete ekleme oranı düşük, iade oranı yüksekti — müşteriler ürünü yeterince deneyimleyemeden satın alıyordu.`,
    strategy: `Lüks perakende araştırmamız; ürün hikayeciliği, materyal detayları ve lifestyle görsellemenin satın alma kararını doğrudan etkilediğini ortaya koydu. Premia için "ev alanını güzelleştirme" vizyonunu merkeze alan içerik stratejisi ve buna eşlik eden minimalist ama sıcak bir tasarım dili benimsendi.`,
    solution: `Headless Shopify + Next.js mimarisi ile ultra-hızlı, animasyonlu ürün deneyimi kuruldu. Her ürün sayfasında materyal detay zoom'u, 360° görsel ve lifestyle bağlam eklendi. "Oda tasarımcısı" özelliği ile müşteriler ürünleri kendi odasında sanal olarak deneyimledi. Yeni marka kimliği; logodan ambalaja, dijitalden fiziksel mağazaya tutarlı bir dil oluşturdu.`,
    results: `Dönüşüm oranı ilk 6 ayda %180 arttı. Ortalama sepet değeri %45 yükseldi. Organik arama trafiği 8 ayda 3.2 katına çıktı. Fiziksel mağaza açılışında 400+ kişilik waitlist oluştu.`,
    kpis: [
      { label: 'Dönüşüm Oranı', value: '+180%', description: 'İlk 6 ayda artış' },
      { label: 'Ortalama Sepet', value: '+45%', description: 'Değer artışı' },
      { label: 'İade Oranı', value: '-%38', description: 'Azalan iade' },
      { label: 'Organik Büyüme', value: '3.2x', description: '8 ayda' },
    ],
    testimonial: {
      quote: 'E-ticaret platformumuzun dönüşüm oranı 6 ayda %180 arttı ama asıl kazancımız marka imajımızın kurumsal ölçeğe taşınması oldu. ROIVA ile çalışmak bir yatırım, masraf değil.',
      author: 'Aslı Kılıç',
      title: 'CMO, Premia',
    },
    coverColor: '#0F0F0F',
    relatedSlugs: ['meridyen-holding-kurumsal-kimlik', 'nova-health-dijital-deneyim'],
  },
}

interface ProjectData {
  slug: string
  title: string
  client: string
  summary: string
  category: string
  year: number
  duration: string
  tags: string[]
  brief: string
  strategy: string
  solution: string
  results: string
  kpis: Array<{ label: string; value: string; description: string }>
  testimonial: { quote: string; author: string; title: string }
  coverColor: string
  relatedSlugs: string[]
}

export async function generateStaticParams() {
  return Object.keys(PROJECTS).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const project = PROJECTS[params.slug]
  if (!project) return { title: 'Proje Bulunamadı' }

  return {
    title: `${project.title} — ${project.category}`,
    description: project.summary,
  }
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = PROJECTS[params.slug]
  if (!project) notFound()

  const relatedProjects = project.relatedSlugs
    .map((s) => PROJECTS[s])
    .filter(Boolean)
    .slice(0, 2)

  return <ProjectDetail project={project} relatedProjects={relatedProjects} />
}
