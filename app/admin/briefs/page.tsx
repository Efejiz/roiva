'use client'

import { useEffect, useState } from 'react'
import { collection, getDocs, orderBy, query, doc, updateDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '@/lib/firebase/config'
import { formatDate } from '@/lib/utils'
import type { BriefSubmission, BriefStatus } from '@/types'

const STATUS_OPTIONS: { value: BriefStatus; label: string; color: string }[] = [
  { value: 'new', label: 'Yeni', color: 'bg-gold/20 text-gold' },
  { value: 'reviewing', label: 'İnceleniyor', color: 'bg-blue-400/20 text-blue-400' },
  { value: 'proposal', label: 'Teklif Aşamasında', color: 'bg-purple-400/20 text-purple-400' },
  { value: 'negotiating', label: 'Görüşülüyor', color: 'bg-yellow-400/20 text-yellow-400' },
  { value: 'won', label: 'Kazanıldı', color: 'bg-green-400/20 text-green-400' },
  { value: 'lost', label: 'Kaybedildi', color: 'bg-red-400/20 text-red-400' },
  { value: 'spam', label: 'Spam', color: 'bg-surface2 text-ink-muted' },
]

export default function AdminBriefsPage() {
  const [briefs, setBriefs] = useState<BriefSubmission[]>([])
  const [selected, setSelected] = useState<BriefSubmission | null>(null)
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<BriefStatus | 'all'>('all')

  useEffect(() => {
    const fetch = async () => {
      try {
        const snap = await getDocs(query(collection(db, 'brief_submissions'), orderBy('createdAt', 'desc')))
        setBriefs(snap.docs.map((d) => ({ id: d.id, ...d.data() } as BriefSubmission)))
      } catch { /* Firebase not configured */ }
      finally { setLoading(false) }
    }
    fetch()
  }, [])

  const updateStatus = async (id: string, status: BriefStatus) => {
    try {
      await updateDoc(doc(db, 'brief_submissions', id), { status, updatedAt: serverTimestamp() })
      setBriefs((prev) => prev.map((b) => b.id === id ? { ...b, status } : b))
      if (selected?.id === id) setSelected((s) => s ? { ...s, status } : s)
    } catch { /* ignore */ }
  }

  const filtered = filter === 'all' ? briefs : briefs.filter((b) => b.status === filter)
  const statusConfig = (s: string) => STATUS_OPTIONS.find((o) => o.value === s) ?? STATUS_OPTIONS[0]

  return (
    <div className="flex h-full gap-6">
      {/* Left — list */}
      <div className="flex-1 min-w-0">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="font-display text-3xl font-light text-ink">Brief Yönetimi</h1>
            <p className="mt-1 text-sm text-ink-secondary">{briefs.length} başvuru</p>
          </div>
          <button className="btn-ghost text-sm">Dışa Aktar</button>
        </div>

        {/* Filters */}
        <div className="mb-4 flex flex-wrap gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`rounded-full border px-4 py-1.5 font-mono text-xs transition-colors ${
              filter === 'all' ? 'border-gold text-gold' : 'border-border text-ink-secondary'
            }`}
          >
            Tümü ({briefs.length})
          </button>
          {STATUS_OPTIONS.slice(0, 5).map((s) => (
            <button
              key={s.value}
              onClick={() => setFilter(s.value)}
              className={`rounded-full border px-4 py-1.5 font-mono text-xs transition-colors ${
                filter === s.value ? 'border-gold text-gold' : 'border-border text-ink-secondary'
              }`}
            >
              {s.label} ({briefs.filter((b) => b.status === s.value).length})
            </button>
          ))}
        </div>

        <div className="card-dark overflow-hidden p-0">
          {loading ? (
            <div className="p-6 space-y-3">
              {[1,2,3].map((i) => <div key={i} className="skeleton h-20 rounded-xl" />)}
            </div>
          ) : filtered.length === 0 ? (
            <div className="py-20 text-center text-ink-secondary">Brief bulunamadı.</div>
          ) : (
            <div className="divide-y divide-border">
              {filtered.map((brief) => {
                const sc = statusConfig(brief.status)
                return (
                  <button
                    key={brief.id}
                    onClick={() => setSelected(brief)}
                    className={`w-full p-4 text-left transition-colors hover:bg-surface2 ${
                      selected?.id === brief.id ? 'bg-surface2' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className="font-medium text-ink truncate">{brief.name}</p>
                          {brief.aiScore && (
                            <span className={`rounded px-2 py-0.5 font-mono text-2xs ${
                              brief.aiScore >= 80 ? 'bg-green-400/20 text-green-400' :
                              brief.aiScore >= 60 ? 'bg-gold/20 text-gold' : 'bg-surface2 text-ink-muted'
                            }`}>
                              AI: {brief.aiScore}
                            </span>
                          )}
                          {brief.isPremium && (
                            <span className="rounded bg-gold/20 px-2 py-0.5 font-mono text-2xs text-gold">
                              Premium
                            </span>
                          )}
                        </div>
                        <p className="font-mono text-xs text-ink-secondary truncate">{brief.company} · {brief.email}</p>
                        <p className="mt-1 text-xs text-ink-muted truncate">{brief.description?.slice(0, 80)}...</p>
                      </div>
                      <div className="shrink-0 text-right">
                        <span className={`inline-block rounded-full px-2 py-0.5 font-mono text-2xs ${sc.color}`}>
                          {sc.label}
                        </span>
                        <p className="mt-1 font-mono text-2xs text-ink-muted">
                          {brief.createdAt ? formatDate(brief.createdAt) : '—'}
                        </p>
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>
          )}
        </div>
      </div>

      {/* Right — detail */}
      {selected && (
        <div className="w-96 shrink-0">
          <div className="card-dark sticky top-0">
            <div className="mb-6 flex items-start justify-between">
              <div>
                <h2 className="font-display text-xl font-light text-ink">{selected.name}</h2>
                <p className="text-sm text-ink-secondary">{selected.company}</p>
              </div>
              <button onClick={() => setSelected(null)} className="text-ink-muted hover:text-ink">✕</button>
            </div>

            {/* Status select */}
            <div className="mb-6">
              <p className="mb-2 font-mono text-2xs uppercase tracking-wider text-ink-secondary">Durum</p>
              <select
                value={selected.status}
                onChange={(e) => updateStatus(selected.id, e.target.value as BriefStatus)}
                className="w-full rounded-xl border border-border bg-canvas px-3 py-2 text-sm text-ink focus:border-gold/60 focus:outline-none"
              >
                {STATUS_OPTIONS.map((s) => (
                  <option key={s.value} value={s.value}>{s.label}</option>
                ))}
              </select>
            </div>

            {/* Info */}
            {[
              { label: 'E-posta', value: selected.email },
              { label: 'Telefon', value: selected.phone ?? '—' },
              { label: 'Web Sitesi', value: selected.website ?? '—' },
              { label: 'Bütçe', value: selected.budget },
              { label: 'Zaman Çizelgesi', value: selected.timeline },
              { label: 'Referans', value: selected.referral ?? '—' },
            ].map((row) => (
              <div key={row.label} className="mb-3">
                <p className="font-mono text-2xs text-ink-muted">{row.label}</p>
                <p className="text-sm text-ink">{row.value}</p>
              </div>
            ))}

            <div className="mb-4">
              <p className="mb-2 font-mono text-2xs text-ink-muted">Hizmetler</p>
              <div className="flex flex-wrap gap-1">
                {selected.services?.map((s) => (
                  <span key={s} className="rounded bg-surface2 px-2 py-0.5 font-mono text-2xs text-ink-secondary">{s}</span>
                ))}
              </div>
            </div>

            <div className="mb-4">
              <p className="mb-2 font-mono text-2xs text-ink-muted">Açıklama</p>
              <p className="text-sm leading-relaxed text-ink-secondary">{selected.description}</p>
            </div>

            {selected.aiScore && (
              <div className="rounded-xl border border-gold/20 bg-gold/5 p-4">
                <p className="mb-2 font-mono text-2xs text-gold">AI Skor</p>
                <p className="font-display text-3xl text-gold">{selected.aiScore}</p>
                <p className="mt-1 text-xs text-ink-secondary">{selected.aiScoreBreakdown?.notes}</p>
              </div>
            )}

            <div className="mt-6 flex gap-3">
              <a href={`mailto:${selected.email}`} className="btn-primary flex-1 justify-center text-sm py-3">
                E-posta Gönder
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
