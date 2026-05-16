'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { signIn } from '@/lib/firebase/auth'
import { motion } from 'framer-motion'

export default function AdminLoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await signIn(email, password)
      router.replace('/admin')
    } catch {
      setError('E-posta veya şifre hatalı.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-canvas px-4">
      <motion.div
        className="w-full max-w-md"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
      >
        <div className="mb-10 text-center">
          <span className="font-display text-4xl font-light tracking-[-0.04em] text-ink">ROIVA</span>
          <p className="mt-2 font-mono text-xs uppercase tracking-widest text-ink-secondary">
            Admin Paneli
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-8">
          <h1 className="mb-6 font-display text-2xl font-light text-ink">Giriş Yap</h1>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="mb-2 block font-mono text-2xs uppercase tracking-widest text-ink-secondary">
                E-posta
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-border bg-canvas px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-gold/60 focus:outline-none"
                placeholder="admin@roiva.com.tr"
                required
              />
            </div>
            <div>
              <label className="mb-2 block font-mono text-2xs uppercase tracking-widest text-ink-secondary">
                Şifre
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-border bg-canvas px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-gold/60 focus:outline-none"
                placeholder="••••••••"
                required
              />
            </div>

            {error && (
              <p className="rounded-lg bg-destructive/10 p-3 font-mono text-xs text-destructive">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-primary mt-2 justify-center disabled:opacity-50"
            >
              {loading ? 'Giriş yapılıyor...' : 'Giriş Yap'}
            </button>
          </form>
        </div>

        <p className="mt-6 text-center font-mono text-2xs text-ink-muted">
          ROIVA Admin Paneli — Yetkisiz erişim yasaktır.
        </p>
      </motion.div>
    </div>
  )
}
