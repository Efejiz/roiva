'use client'

import { useEffect, useState } from 'react'
import { getSiteSettings, updateSiteSettings } from '@/lib/firebase/firestore'
import type { SiteSettings } from '@/types'
import { Save } from 'lucide-react'

const inputClass = 'w-full rounded-xl border border-border bg-canvas px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-gold/60 focus:outline-none transition-colors'
const labelClass = 'block mb-2 font-mono text-2xs uppercase tracking-widest text-ink-secondary'

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<Partial<SiteSettings>>({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    getSiteSettings().then((s) => {
      if (s) setSettings(s)
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  const handleSave = async () => {
    setSaving(true)
    try {
      await updateSiteSettings(settings)
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    } catch { /* ignore */ }
    finally { setSaving(false) }
  }

  const update = (key: string, value: unknown) => {
    setSettings((prev) => ({ ...prev, [key]: value }))
  }

  const updateNested = (parent: string, key: string, value: string) => {
    setSettings((prev) => ({
      ...prev,
      [parent]: { ...(prev as Record<string, Record<string, string>>)[parent], [key]: value },
    }))
  }

  if (loading) {
    return <div className="skeleton h-96 rounded-2xl" />
  }

  return (
    <div className="max-w-3xl">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-light text-ink">Site Ayarları</h1>
          <p className="mt-1 text-sm text-ink-secondary">Genel site konfigürasyonu</p>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className={`btn-primary ${saved ? 'bg-green-500/20 text-green-400 border-green-500/30' : ''}`}
        >
          <Save size={15} />
          {saving ? 'Kaydediliyor...' : saved ? 'Kaydedildi!' : 'Kaydet'}
        </button>
      </div>

      <div className="space-y-8">
        {/* General */}
        <div className="card-dark">
          <h2 className="mb-5 font-display text-xl font-light text-ink">Genel Bilgiler</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className={labelClass}>Site Adı</label>
              <input
                className={inputClass}
                value={settings.siteName ?? 'ROIVA'}
                onChange={(e) => update('siteName', e.target.value)}
              />
            </div>
            <div>
              <label className={labelClass}>Tagline</label>
              <input
                className={inputClass}
                value={settings.tagline ?? ''}
                onChange={(e) => update('tagline', e.target.value)}
              />
            </div>
            <div className="md:col-span-2">
              <label className={labelClass}>Açıklama</label>
              <textarea
                className={`${inputClass} resize-none`}
                rows={3}
                value={settings.description ?? ''}
                onChange={(e) => update('description', e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Contact */}
        <div className="card-dark">
          <h2 className="mb-5 font-display text-xl font-light text-ink">İletişim</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {[
              { key: 'email', label: 'E-posta', placeholder: 'merhaba@roiva.com.tr' },
              { key: 'phone', label: 'Telefon', placeholder: '+90 212 123 45 67' },
              { key: 'whatsapp', label: 'WhatsApp', placeholder: '+90 5XX XXX XX XX' },
              { key: 'calendlyUrl', label: 'Calendly URL', placeholder: 'https://calendly.com/roiva' },
            ].map((f) => (
              <div key={f.key}>
                <label className={labelClass}>{f.label}</label>
                <input
                  className={inputClass}
                  value={(settings as Record<string, string>)[f.key] ?? ''}
                  placeholder={f.placeholder}
                  onChange={(e) => update(f.key, e.target.value)}
                />
              </div>
            ))}
            <div className="md:col-span-2">
              <label className={labelClass}>Adres</label>
              <input
                className={inputClass}
                value={settings.address ?? ''}
                onChange={(e) => update('address', e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Socials */}
        <div className="card-dark">
          <h2 className="mb-5 font-display text-xl font-light text-ink">Sosyal Medya</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {['instagram', 'linkedin', 'twitter', 'behance', 'youtube'].map((key) => (
              <div key={key}>
                <label className={labelClass}>{key.charAt(0).toUpperCase() + key.slice(1)}</label>
                <input
                  className={inputClass}
                  value={(settings.social as Record<string, string> | undefined)?.[key] ?? ''}
                  placeholder={`https://${key}.com/roiva`}
                  onChange={(e) => updateNested('social', key, e.target.value)}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Analytics */}
        <div className="card-dark">
          <h2 className="mb-5 font-display text-xl font-light text-ink">Analitik</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className={labelClass}>Google Analytics 4 ID</label>
              <input
                className={inputClass}
                value={(settings.analytics as Record<string, string> | undefined)?.ga4Id ?? ''}
                placeholder="G-XXXXXXXXXX"
                onChange={(e) => updateNested('analytics', 'ga4Id', e.target.value)}
              />
            </div>
            <div>
              <label className={labelClass}>Meta Pixel ID</label>
              <input
                className={inputClass}
                value={(settings.analytics as Record<string, string> | undefined)?.metaPixelId ?? ''}
                placeholder="XXXXXXXXXXXXXXXXXX"
                onChange={(e) => updateNested('analytics', 'metaPixelId', e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* SEO */}
        <div className="card-dark">
          <h2 className="mb-5 font-display text-xl font-light text-ink">SEO Genel</h2>
          <div className="grid grid-cols-1 gap-4">
            <div>
              <label className={labelClass}>Varsayılan Başlık</label>
              <input
                className={inputClass}
                value={(settings.seo as Record<string, string> | undefined)?.defaultTitle ?? ''}
                onChange={(e) => updateNested('seo', 'defaultTitle', e.target.value)}
              />
            </div>
            <div>
              <label className={labelClass}>Başlık Şablonu</label>
              <input
                className={inputClass}
                value={(settings.seo as Record<string, string> | undefined)?.titleTemplate ?? '%s | ROIVA'}
                placeholder="%s | ROIVA"
                onChange={(e) => updateNested('seo', 'titleTemplate', e.target.value)}
              />
            </div>
            <div>
              <label className={labelClass}>Varsayılan Açıklama</label>
              <textarea
                className={`${inputClass} resize-none`}
                rows={3}
                value={(settings.seo as Record<string, string> | undefined)?.defaultDescription ?? ''}
                onChange={(e) => updateNested('seo', 'defaultDescription', e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
