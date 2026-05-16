'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion, AnimatePresence } from 'framer-motion'
import { SERVICES_MAP, BUDGET_OPTIONS, TIMELINE_OPTIONS } from '@/lib/utils'

const schema = z.object({
  name: z.string().min(2, 'Ad en az 2 karakter olmalı'),
  company: z.string().min(2, 'Şirket adı gerekli'),
  email: z.string().email('Geçerli bir e-posta adresi girin'),
  phone: z.string().optional(),
  website: z.string().url('Geçerli bir URL girin').optional().or(z.literal('')),
  services: z.array(z.string()).min(1, 'En az bir hizmet seçin'),
  budget: z.string().min(1, 'Bütçe aralığı seçin'),
  timeline: z.string().min(1, 'Zaman çizelgesi seçin'),
  description: z.string().min(50, 'Proje açıklaması en az 50 karakter olmalı'),
  referral: z.string().optional(),
})

type FormData = z.infer<typeof schema>

const SERVICES_LIST = Object.entries(SERVICES_MAP)

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [selectedServices, setSelectedServices] = useState<string[]>([])

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { services: [] },
  })

  const toggleService = (key: string) => {
    const updated = selectedServices.includes(key)
      ? selectedServices.filter((s) => s !== key)
      : [...selectedServices, key]
    setSelectedServices(updated)
    setValue('services', updated)
  }

  const onSubmit = async (data: FormData) => {
    setLoading(true)
    try {
      const res = await fetch('/api/brief', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (res.ok) {
        setSubmitted(true)
      }
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  const inputClass =
    'w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-gold/60 focus:outline-none transition-colors duration-200'
  const labelClass = 'block mb-2 font-mono text-2xs uppercase tracking-widest text-ink-secondary'
  const errorClass = 'mt-1 font-mono text-2xs text-destructive'

  return (
    <AnimatePresence mode="wait">
      {submitted ? (
        <motion.div
          key="success"
          className="flex h-full min-h-[400px] flex-col items-center justify-center rounded-2xl border border-gold/20 bg-surface p-12 text-center"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-3xl text-gold">
            ✓
          </div>
          <h3 className="font-display text-3xl font-light text-ink">Brief Alındı!</h3>
          <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
            Projenizi aldık ve 24 saat içinde sizinle iletişime geçeceğiz.
            Bu süreçte brief'inizi detaylı inceliyoruz.
          </p>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {/* Contact info */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className={labelClass}>Ad Soyad *</label>
              <input {...register('name')} placeholder="Adınız" className={inputClass} />
              {errors.name && <p className={errorClass}>{errors.name.message}</p>}
            </div>
            <div>
              <label className={labelClass}>Şirket *</label>
              <input {...register('company')} placeholder="Şirket adı" className={inputClass} />
              {errors.company && <p className={errorClass}>{errors.company.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className={labelClass}>E-posta *</label>
              <input {...register('email')} type="email" placeholder="ornek@sirket.com" className={inputClass} />
              {errors.email && <p className={errorClass}>{errors.email.message}</p>}
            </div>
            <div>
              <label className={labelClass}>Telefon</label>
              <input {...register('phone')} placeholder="+90 5XX XXX XX XX" className={inputClass} />
            </div>
          </div>

          <div>
            <label className={labelClass}>Web Sitesi</label>
            <input {...register('website')} placeholder="https://sirketiniz.com" className={inputClass} />
          </div>

          {/* Services */}
          <div>
            <label className={labelClass}>İhtiyaç Duyduğunuz Hizmetler *</label>
            <div className="flex flex-wrap gap-2">
              {SERVICES_LIST.map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => toggleService(key)}
                  className={`rounded-full border px-4 py-2 font-mono text-xs transition-all duration-200 ${
                    selectedServices.includes(key)
                      ? 'border-gold bg-gold/10 text-gold'
                      : 'border-border text-ink-secondary hover:border-border-light'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            {errors.services && <p className={errorClass}>{errors.services.message}</p>}
          </div>

          {/* Budget & Timeline */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className={labelClass}>Bütçe Aralığı *</label>
              <select {...register('budget')} className={inputClass}>
                <option value="">Seçiniz</option>
                {BUDGET_OPTIONS.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
              {errors.budget && <p className={errorClass}>{errors.budget.message}</p>}
            </div>
            <div>
              <label className={labelClass}>Zaman Çizelgesi *</label>
              <select {...register('timeline')} className={inputClass}>
                <option value="">Seçiniz</option>
                {TIMELINE_OPTIONS.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
              {errors.timeline && <p className={errorClass}>{errors.timeline.message}</p>}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className={labelClass}>Proje Açıklaması *</label>
            <textarea
              {...register('description')}
              rows={5}
              placeholder="Projeniz, hedefleriniz, beklentileriniz ve varsa referans örnekler hakkında bilgi verin..."
              className={`${inputClass} resize-none`}
            />
            {errors.description && <p className={errorClass}>{errors.description.message}</p>}
          </div>

          {/* Referral */}
          <div>
            <label className={labelClass}>Bizi Nereden Duydunuz?</label>
            <input {...register('referral')} placeholder="Google, sosyal medya, tanıdık, vb." className={inputClass} />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary justify-center disabled:opacity-50"
          >
            {loading ? 'Gönderiliyor...' : 'Brief Gönder →'}
          </button>

          <p className="text-center font-mono text-2xs text-ink-muted">
            Gönderdiğiniz bilgiler KVKK kapsamında korunur. Spam yok, ticari iletişim yok.
          </p>
        </motion.form>
      )}
    </AnimatePresence>
  )
}
