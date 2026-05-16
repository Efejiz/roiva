import type { Metadata } from 'next'
import ContactForm from '@/components/contact/ContactForm'

export const metadata: Metadata = {
  title: 'İletişim — Brief Gönderin',
  description:
    'ROIVA ile çalışmaya başlamak için brief gönderin veya görüşme rezerve edin. İlk görüşme ücretsize.',
}

export default function ContactPage() {
  return (
    <div className="section-pad pt-40 bg-canvas min-h-screen">
      <div className="container-wide">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          {/* Left */}
          <div>
            <span className="badge">İletişim</span>
            <h1 className="mt-8 font-display text-6xl font-light leading-[0.95] tracking-[-0.04em] text-ink md:text-7xl">
              Markanızın
              <br />
              <span className="italic text-gradient-gold">hikayesini</span>
              <br />
              anlatalım.
            </h1>
            <p className="mt-8 text-base leading-relaxed text-ink-secondary max-w-md">
              Brief gönderin veya doğrudan görüşme rezerve edin. Her soru değerlidir,
              her proje önemlidir. 24 saat içinde kişisel bir yanıt alacaksınız.
            </p>

            <div className="mt-12 flex flex-col gap-6">
              <div>
                <p className="font-mono text-2xs uppercase tracking-widest text-ink-muted">E-posta</p>
                <a href="mailto:merhaba@roiva.com.tr" className="mt-1 text-lg text-gold hover:underline">
                  merhaba@roiva.com.tr
                </a>
              </div>
              <div>
                <p className="font-mono text-2xs uppercase tracking-widest text-ink-muted">Telefon</p>
                <a href="tel:+902121234567" className="mt-1 text-lg text-ink hover:text-gold">
                  +90 212 123 45 67
                </a>
              </div>
              <div>
                <p className="font-mono text-2xs uppercase tracking-widest text-ink-muted">Adres</p>
                <p className="mt-1 text-base text-ink-secondary">
                  Levent Mahallesi, Büyükdere Cad. No:185<br />
                  Şişli / İstanbul
                </p>
              </div>
              <div>
                <a
                  href={process.env.NEXT_PUBLIC_CALENDLY_URL ?? '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost w-fit"
                >
                  Görüşme Rezerve Edin →
                </a>
              </div>
            </div>
          </div>

          {/* Right — Form */}
          <div>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  )
}
