'use client'

import { signOut } from '@/lib/firebase/auth'
import { useRouter } from 'next/navigation'
import type { User } from 'firebase/auth'
import { Bell, LogOut, ExternalLink } from 'lucide-react'
import Link from 'next/link'

export default function AdminHeader({ user }: { user: User }) {
  const router = useRouter()

  const handleSignOut = async () => {
    await signOut()
    router.replace('/admin/giris')
  }

  return (
    <header className="flex h-16 items-center justify-between border-b border-border bg-surface px-6">
      <div className="flex items-center gap-2">
        <span className="text-sm text-ink-secondary">Admin Paneli</span>
      </div>

      <div className="flex items-center gap-4">
        {/* Preview site */}
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 font-mono text-2xs text-ink-secondary transition-colors hover:border-border-light hover:text-ink"
        >
          <ExternalLink size={11} />
          Siteyi Görüntüle
        </Link>

        {/* Notifications */}
        <button className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-border text-ink-secondary hover:text-ink">
          <Bell size={15} />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-gold" />
        </button>

        {/* User */}
        <div className="flex items-center gap-3 rounded-xl border border-border px-3 py-1.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gold/20 font-mono text-xs text-gold">
            {user.email?.[0]?.toUpperCase()}
          </div>
          <span className="hidden text-xs text-ink-secondary md:block">{user.email}</span>
        </div>

        {/* Sign out */}
        <button
          onClick={handleSignOut}
          className="flex items-center gap-1.5 rounded-xl border border-border px-3 py-1.5 font-mono text-2xs text-ink-secondary transition-colors hover:border-destructive/40 hover:text-destructive"
        >
          <LogOut size={13} />
          Çıkış
        </button>
      </div>
    </header>
  )
}
