'use client'

import { useEffect, useState } from 'react'
import { collection, getDocs, query, orderBy, limit, where } from 'firebase/firestore'
import { db } from '@/lib/firebase/config'
import { formatDateShort } from '@/lib/utils'
import Link from 'next/link'
import {
  FolderOpen, MessageSquare, Users, TrendingUp,
  AlertCircle, Clock, CheckCircle2, Eye
} from 'lucide-react'

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    projects: 0, briefs: 0, newBriefs: 0, teamMembers: 0,
  })
  const [recentBriefs, setRecentBriefs] = useState<Array<{
    id: string; name: string; company: string; status: string; createdAt: { seconds: number }
  }>>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [projectsSnap, briefsSnap, newBriefsSnap, teamSnap] = await Promise.all([
          getDocs(collection(db, 'projects')),
          getDocs(collection(db, 'brief_submissions')),
          getDocs(query(collection(db, 'brief_submissions'), where('status', '==', 'new'))),
          getDocs(collection(db, 'team_members')),
        ])

        setStats({
          projects: projectsSnap.size,
          briefs: briefsSnap.size,
          newBriefs: newBriefsSnap.size,
          teamMembers: teamSnap.size,
        })

        const recentBriefsSnap = await getDocs(
          query(collection(db, 'brief_submissions'), orderBy('createdAt', 'desc'), limit(5))
        )
        setRecentBriefs(
          recentBriefsSnap.docs.map((d) => ({ id: d.id, ...d.data() } as typeof recentBriefs[0]))
        )
      } catch (e) {
        // Firebase not configured — show empty state
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const STATUS_CONFIG: Record<string, { label: string; color: string; icon: typeof Clock }> = {
    new: { label: 'Yeni', color: 'text-gold', icon: AlertCircle },
    reviewing: { label: 'İnceleniyor', color: 'text-blue-400', icon: Eye },
    proposal: { label: 'Teklif', color: 'text-purple-400', icon: Clock },
    won: { label: 'Kazanıldı', color: 'text-green-400', icon: CheckCircle2 },
    lost: { label: 'Kaybedildi', color: 'text-red-400', icon: AlertCircle },
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-3xl font-light text-ink">Dashboard</h1>
        <p className="mt-1 text-sm text-ink-secondary">ROIVA Admin Paneli — Genel Bakış</p>
      </div>

      {/* Stat cards */}
      <div className="mb-8 grid grid-cols-2 gap-4 xl:grid-cols-4">
        {[
          { label: 'Toplam Proje', value: stats.projects, icon: FolderOpen, href: '/admin/projeler' },
          { label: 'Gelen Brief', value: stats.briefs, icon: MessageSquare, href: '/admin/briefs' },
          { label: 'Yeni Brief', value: stats.newBriefs, icon: AlertCircle, href: '/admin/briefs', highlight: true },
          { label: 'Ekip Üyesi', value: stats.teamMembers, icon: Users, href: '/admin/ekip' },
        ].map((stat) => {
          const Icon = stat.icon
          return (
            <Link
              key={stat.label}
              href={stat.href}
              className={`card-dark flex items-start justify-between ${
                stat.highlight && stat.value > 0 ? 'border-gold/30' : ''
              }`}
            >
              <div>
                <p className="font-mono text-2xs uppercase tracking-wider text-ink-secondary">
                  {stat.label}
                </p>
                <p className={`mt-2 font-display text-4xl font-light ${
                  stat.highlight && stat.value > 0 ? 'text-gold' : 'text-ink'
                }`}>
                  {loading ? '—' : stat.value}
                </p>
              </div>
              <div className={`rounded-xl p-2 ${stat.highlight ? 'bg-gold/10' : 'bg-surface2'}`}>
                <Icon size={18} className={stat.highlight ? 'text-gold' : 'text-ink-secondary'} />
              </div>
            </Link>
          )
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {/* Recent Briefs */}
        <div className="card-dark">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="font-display text-xl font-light text-ink">Son Briefler</h2>
            <Link href="/admin/briefs" className="font-mono text-2xs text-gold hover:underline">
              Tümünü Gör →
            </Link>
          </div>

          {loading ? (
            <div className="space-y-3">
              {[1,2,3].map((i) => <div key={i} className="skeleton h-12 rounded-lg" />)}
            </div>
          ) : recentBriefs.length === 0 ? (
            <p className="text-sm text-ink-secondary">Henüz brief yok.</p>
          ) : (
            <div className="flex flex-col gap-3">
              {recentBriefs.map((brief) => {
                const status = STATUS_CONFIG[brief.status] ?? STATUS_CONFIG.new
                const StatusIcon = status.icon
                return (
                  <Link
                    key={brief.id}
                    href={`/admin/briefs/${brief.id}`}
                    className="flex items-center justify-between rounded-xl border border-border p-3 transition-colors hover:border-border-light"
                  >
                    <div>
                      <p className="text-sm font-medium text-ink">{brief.name}</p>
                      <p className="font-mono text-2xs text-ink-secondary">{brief.company}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="hidden font-mono text-2xs text-ink-muted md:block">
                        {brief.createdAt ? formatDateShort(brief.createdAt) : '—'}
                      </span>
                      <span className={`flex items-center gap-1 font-mono text-2xs ${status.color}`}>
                        <StatusIcon size={11} />
                        {status.label}
                      </span>
                    </div>
                  </Link>
                )
              })}
            </div>
          )}
        </div>

        {/* Quick actions */}
        <div className="card-dark">
          <h2 className="mb-5 font-display text-xl font-light text-ink">Hızlı İşlemler</h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Yeni Proje Ekle', href: '/admin/projeler/yeni' },
              { label: 'Blog Yazısı Yaz', href: '/admin/blog/yeni' },
              { label: 'Ekip Üyesi Ekle', href: '/admin/ekip/yeni' },
              { label: 'Hizmet Düzenle', href: '/admin/hizmetler' },
              { label: 'Medya Yükle', href: '/admin/medya' },
              { label: 'Site Ayarları', href: '/admin/ayarlar' },
            ].map((action) => (
              <Link
                key={action.href}
                href={action.href}
                className="rounded-xl border border-border p-4 text-sm text-ink-secondary transition-all hover:border-gold/30 hover:text-gold"
              >
                {action.label} →
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
