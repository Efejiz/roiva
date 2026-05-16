import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'KVKK Aydınlatma Metni',
  description: 'ROIVA Dijital Ajans KVKK kapsamında kişisel verilerin işlenmesine ilişkin aydınlatma metni.',
  robots: { index: false },
}

export default function KVKKPage() {
  return (
    <div className="section-pad pt-40 bg-canvas min-h-screen">
      <div className="container-wide max-w-3xl">
        <span className="badge">Yasal</span>
        <h1 className="mt-8 mb-12 font-display text-5xl font-light tracking-[-0.03em] text-ink">
          KVKK Aydınlatma Metni
        </h1>

        <div className="prose prose-sm space-y-8 text-ink-secondary">
          <div>
            <h2 className="font-display text-2xl font-light text-ink mb-4">1. Veri Sorumlusu</h2>
            <p className="leading-relaxed">
              Bu aydınlatma metni, 6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") uyarınca,
              ROIVA Dijital Ajans ("Şirket") tarafından hazırlanmıştır. Şirketimiz, kişisel verilerinizin
              işlenmesinde veri sorumlusu sıfatını taşımaktadır.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-light text-ink mb-4">2. İşlenen Kişisel Veriler</h2>
            <p className="leading-relaxed">
              Şirketimiz tarafından; ad-soyad, e-posta adresi, telefon numarası, şirket bilgileri,
              proje talep bilgileri, web sitesi kullanım verileri ve çerez verileri işlenebilmektedir.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-light text-ink mb-4">3. İşleme Amaçları</h2>
            <ul className="space-y-2">
              {[
                'Hizmet talebi ve brief değerlendirme süreçlerinin yürütülmesi',
                'Müşteri ilişkilerinin yönetimi ve iletişim faaliyetleri',
                'Sözleşme süreçlerinin planlanması ve ifası',
                'Yasal yükümlülüklerin yerine getirilmesi',
                'Pazarlama ve tanıtım faaliyetleri (açık rıza ile)',
                'Web sitesi güvenliği ve kullanıcı deneyimi iyileştirmeleri',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-gold mt-1">·</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-2xl font-light text-ink mb-4">4. Hukuki Dayanaklar</h2>
            <p className="leading-relaxed">
              Kişisel verileriniz; sözleşmenin kurulması veya ifası, meşru menfaat, hukuki yükümlülük
              ve açık rıza hukuki dayanaklarına dayanılarak işlenmektedir.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-light text-ink mb-4">5. Veri Güvenliği</h2>
            <p className="leading-relaxed">
              Kişisel verileriniz, Firebase Cloud platformu üzerinde güvenli şekilde saklanmaktadır.
              Verilerinize yetkisiz erişim, ifşa, değiştirme veya imha edilmesine karşı teknik
              ve idari önlemler alınmaktadır.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-light text-ink mb-4">6. İlgili Kişi Hakları</h2>
            <p className="leading-relaxed mb-3">KVKK'nın 11. maddesi kapsamında aşağıdaki haklara sahipsiniz:</p>
            <ul className="space-y-1">
              {[
                'Kişisel verilerinizin işlenip işlenmediğini öğrenme',
                'Kişisel verileriniz işlenmişse bilgi talep etme',
                'Kişisel verilerinizin işlenme amacını öğrenme',
                'Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri öğrenme',
                'Kişisel verilerinizin eksik veya yanlış işlenmesi hâlinde düzeltilmesini isteme',
                'KVKK\'nın 7. maddesinde öngörülen koşullar çerçevesinde silinmesini isteme',
                'Verilerin aktarıldığı üçüncü kişilere bildirilmesini isteme',
                'İşlenen verilerin otomatik sistemler vasıtasıyla analiz edilmesi nedeniyle aleyhinize bir sonucun ortaya çıkmasına itiraz etme',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-gold">·</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-2xl font-light text-ink mb-4">7. İletişim</h2>
            <p className="leading-relaxed">
              KVKK kapsamındaki taleplerinizi{' '}
              <a href="mailto:kvkk@roiva.com.tr" className="text-gold hover:underline">
                kvkk@roiva.com.tr
              </a>{' '}
              adresine iletebilirsiniz. Talepleriniz, başvurunun Şirketimize ulaşmasından itibaren
              en geç 30 gün içinde sonuçlandırılacaktır.
            </p>
          </div>

          <p className="text-xs text-ink-muted border-t border-border pt-6">
            Son güncelleme: Ocak 2025
          </p>
        </div>
      </div>
    </div>
  )
}
