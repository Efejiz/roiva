import type { Metadata } from 'next'
import { Cormorant_Garamond, Inter, DM_Mono } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
})

const dmMono = DM_Mono({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-dm-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://roiva.com.tr'),
  title: {
    default: 'ROIVA — Premium Dijital Ajans',
    template: '%s | ROIVA',
  },
  description:
    'Markanızı baştan sona dijitalde yönetiyoruz. Marka kimliği, web tasarım, dijital strateji ve dönüşüm danışmanlığında kurumsal markalar için 360° hizmet.',
  keywords: [
    'dijital ajans',
    'marka kimliği',
    'web tasarım',
    'dijital strateji',
    'branding',
    'kurumsal',
    'istanbul dijital ajans',
  ],
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url: 'https://roiva.com.tr',
    siteName: 'ROIVA',
    title: 'ROIVA — Premium Dijital Ajans',
    description:
      'Markanızı baştan sona dijitalde yönetiyoruz. Kurumsal markalar için 360° dijital hizmet.',
    images: [
      {
        url: '/og-default.jpg',
        width: 1200,
        height: 630,
        alt: 'ROIVA — Premium Dijital Ajans',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ROIVA — Premium Dijital Ajans',
    description: 'Markanızı baştan sona dijitalde yönetiyoruz.',
    images: ['/og-default.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="tr"
      className={`${cormorant.variable} ${inter.variable} ${dmMono.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-canvas text-ink antialiased">
        {children}
      </body>
    </html>
  )
}
