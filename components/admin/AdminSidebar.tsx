'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard, FolderOpen, Briefcase, Users, Trophy,
  MessageSquare, BookOpen, Briefcase as Career, Settings,
  Image, Zap, Globe, Shield, ChevronDown, FileText,
} from 'lucide-react'

const NAV_SECTIONS = [
  {
    label: 'Genel',
    items: [
      { label: 'Dashboard', href: '/admin', icon: LayoutDashboard, exact: true },
    ],
  },
  {
    label: 'İçerik',
    items: [
      { label: 'Projeler', href: '/admin/projeler', icon: FolderOpen },
      { label: 'Hizmetler', href: '/admin/hizmetler', icon: Briefcase },
      { label: 'Ekip', href: '/admin/ekip', icon: Users },
      { label: 'Insights / Blog', href: '/admin/blog', icon: BookOpen },
      { label: 'Testimonials', href: '/admin/testimonials', icon: MessageSquare },
    ],
  },
  {
    label: 'Markalar & Tanınırlık',
    items: [
      { label: 'Ödüller & Basın', href: '/admin/oduller', icon: Trophy },
      { label: 'Müşteri Logoları', href: '/admin/logolar', icon: Image },
      { label: 'Manifesto Blokları', href: '/admin/manifesto', icon: FileText },
    ],
  },
  {
    label: 'CRM & İletişim',
    items: [
      { label: 'Brief Yönetimi', href: '/admin/briefs', icon: Briefcase },
      { label: 'Kariyer İlanları', href: '/admin/kariyer', icon: Career },
    ],
  },
  {
    label: 'Sistem',
    items: [
      { label: 'Medya Kütüphanesi', href: '/admin/medya', icon: Image },
      { label: 'Animasyonlar', href: '/admin/animasyonlar', icon: Zap },
      { label: 'Çoklu Dil', href: '/admin/dil', icon: Globe },
      { label: 'Kullanıcı & Roller', href: '/admin/kullanicilar', icon: Shield },
      { label: 'Site Ayarları', href: '/admin/ayarlar', icon: Settings },
    ],
  },
]

export default function AdminSidebar() {
  const pathname = usePathname()

  const isActive = (href: string, exact?: boolean) => {
    if (exact) return pathname === href
    return pathname.startsWith(href) && href !== '/admin'
  }

  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-border bg-surface overflow-y-auto">
      {/* Logo */}
      <div className="flex h-16 items-center border-b border-border px-6">
        <span className="font-display text-xl font-light tracking-[-0.04em] text-ink">ROIVA</span>
        <span className="ml-2 rounded bg-gold/10 px-1.5 py-0.5 font-mono text-2xs text-gold">
          Admin
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4">
        {NAV_SECTIONS.map((section) => (
          <div key={section.label} className="mb-6">
            <p className="mb-2 px-3 font-mono text-2xs uppercase tracking-widest text-ink-muted">
              {section.label}
            </p>
            {section.items.map((item) => {
              const Icon = item.icon
              const active = isActive(item.href, item.exact)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all duration-200 ${
                    active
                      ? 'bg-gold/10 text-gold'
                      : 'text-ink-secondary hover:bg-surface2 hover:text-ink'
                  }`}
                >
                  <Icon size={15} />
                  {item.label}
                </Link>
              )
            })}
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="border-t border-border p-4">
        <p className="font-mono text-2xs text-ink-muted text-center">
          ROIVA Admin v1.0
        </p>
      </div>
    </aside>
  )
}
