# ROIVA — Premium Dijital Ajans Web Sitesi

## Proje Genel Bakış

**Next.js 14 (App Router) + Firebase** tabanlı premium kurumsal dijital ajans web sitesi.

- **Marka:** ROIVA — Premium 360° Dijital Ajans
- **Ton:** Sofistike, minimalist premium, hikaye anlatan
- **Hedef:** Awwwards Site of the Day kalitesinde
- **Renk:** Koyu arka plan (#080808) + Altın vurgu (#C8A96E)
- **Font:** Cormorant Garamond (display) + Inter (body) + DM Mono (accent)

## Tech Stack

| Katman | Teknoloji |
|--------|-----------|
| Frontend | Next.js 14 App Router, TypeScript, React |
| Styling | Tailwind CSS, CSS Variables |
| Animasyon | GSAP + ScrollTrigger, Framer Motion, Lottie, Rive |
| Scroll | Lenis (smooth scroll) |
| 3D | Three.js / Spline (opsiyonel) |
| Backend | Firebase (Firestore, Storage, Auth, Hosting) |
| Admin | Custom admin panel (/admin) |
| AI | OpenAI (brief scoring + content assistant) |
| Email | Resend |
| Forms | React Hook Form + Zod |

## Klasör Yapısı

```
roiva/
├── app/
│   ├── (site)/          # Public site (layout with Header/Footer)
│   │   ├── page.tsx     # Homepage
│   │   ├── studio/      # Hakkımızda
│   │   ├── projeler/    # Projeler listesi + [slug]
│   │   ├── hizmetler/   # Hizmetler listesi + [slug]
│   │   ├── insights/    # Blog listesi + [slug]
│   │   ├── kariyer/     # Kariyer
│   │   ├── iletisim/    # İletişim + Brief form
│   │   └── kvkk/        # Yasal sayfalar
│   ├── admin/           # Admin panel (/admin/giris, /admin/...)
│   ├── api/             # API routes (brief submission vb.)
│   └── not-found.tsx    # 404 sayfası
├── components/
│   ├── home/            # Anasayfa bölüm bileşenleri
│   ├── layout/          # Header, Footer
│   ├── ui/              # CustomCursor, MagneticButton, TextReveal vb.
│   ├── studio/          # Studio sayfa bileşenleri
│   ├── projects/        # Proje bileşenleri
│   ├── contact/         # İletişim formu
│   └── admin/           # Admin panel bileşenleri
├── lib/
│   ├── firebase/        # Firebase config, firestore, storage, auth
│   └── utils.ts         # Yardımcı fonksiyonlar
├── types/
│   └── index.ts         # TypeScript tipleri
├── firestore.rules      # Firebase güvenlik kuralları
├── storage.rules        # Storage güvenlik kuralları
└── firestore.indexes.json
```

## Geliştirme Komutları

```bash
npm run dev         # Geliştirme sunucusu
npm run build       # Production build
npm run type-check  # TypeScript kontrol
```

## Ortam Değişkenleri

`.env.local.example` dosyasını kopyalayıp `.env.local` oluşturun ve değerleri doldurun.

## Firebase Setup

1. Firebase Console'da proje oluşturun
2. Firestore, Storage, Authentication ve Hosting'i etkinleştirin
3. `.env.local` dosyasına Firebase config değerlerini ekleyin
4. `firebase deploy --only firestore:rules,storage` ile güvenlik kurallarını deploy edin
5. Firestore indexes için: `firebase deploy --only firestore:indexes`

## Admin Panel

`/admin/giris` → Firebase Authentication ile giriş.

Roller: `super_admin`, `editor`, `author`, `viewer`

İlk admin kullanıcısını Firebase Console > Authentication > Users üzerinden oluşturun,
ardından Firestore'da `users/{uid}` dökümanı oluşturup `role: "super_admin"` ekleyin.

## Firebase Koleksiyonları

- `projects` — Vaka çalışmaları
- `services` — Hizmetler
- `team_members` — Ekip üyeleri
- `testimonials` — Müşteri yorumları
- `awards` — Ödüller
- `press_mentions` — Basın yer alımları
- `blog_posts` — Insights yazıları
- `career_jobs` — Kariyer ilanları
- `career_applications` — Kariyer başvuruları
- `brief_submissions` — Gelen briefler
- `brand_logos` — Müşteri logoları
- `manifesto_blocks` — Manifesto metinleri
- `settings` — Site ayarları (tek döküman: `main`)
- `animations_config` — Animasyon konfigürasyonu
- `ai_lead_scores` — AI brief skorları
- `audit_logs` — Audit kayıtları
- `users` — Admin kullanıcılar

## Animasyon Stratejisi

- **GSAP + ScrollTrigger**: Hero parallax, manifesto text reveal, scroll-based animations
- **Framer Motion**: Component animations, page transitions, AnimatePresence
- **Lenis**: Smooth scroll (tüm sayfalarda aktif)
- **Custom Cursor**: Desktop'ta altın renkli, hover state'ine göre şekil değiştiren cursor
- **MagneticButton**: CTA butonlarında mouse'a yapışma efekti
- **TextReveal**: Kelime kelime/harf harf reveal animasyonları

## Sprint Planı

| Sprint | Süre | Odak |
|--------|------|------|
| 1 | 2 hafta | Firebase + Next.js setup, design system, animasyon altyapısı |
| 2 | 2 hafta | Admin CRUD (projeler, ekip, hizmetler) |
| 3 | 1-2 hafta | Admin devam (blog, kariyer, brief, ayarlar) |
| 4 | 2-3 hafta | Frontend anasayfa + tüm animasyonlar |
| 5 | 2 hafta | Proje detay sayfaları (Awwwards hedefli) |
| 6 | 1-2 hafta | İç sayfalar |
| 7 | 1 hafta | AI lead scoring, chatbot |
| 8 | 1 hafta | Çoklu dil, SEO, optimizasyon |
| 9 | 1 hafta | Test, performance, lansman |
