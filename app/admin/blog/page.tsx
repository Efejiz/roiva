'use client'

import { useEffect, useState } from 'react'
import { collection, getDocs, orderBy, query, deleteDoc, doc, updateDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '@/lib/firebase/config'
import Link from 'next/link'
import { Plus, Edit, Trash2, Eye, EyeOff } from 'lucide-react'
import { formatDateShort } from '@/lib/utils'
import type { BlogPost } from '@/types'

const CATEGORY_LABELS: Record<string, string> = {
  strateji: 'Strateji', tasarim: 'Tasarım', teknoloji: 'Teknoloji',
  pazarlama: 'Pazarlama', kultur: 'Kültür', sektor: 'Sektör',
}

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetch = async () => {
      try {
        const snap = await getDocs(query(collection(db, 'blog_posts'), orderBy('createdAt', 'desc')))
        setPosts(snap.docs.map((d) => ({ id: d.id, ...d.data() } as BlogPost)))
      } catch { /* ignore */ }
      finally { setLoading(false) }
    }
    fetch()
  }, [])

  const toggleStatus = async (post: BlogPost) => {
    const newStatus = post.status === 'published' ? 'draft' : 'published'
    try {
      await updateDoc(doc(db, 'blog_posts', post.id), { status: newStatus, updatedAt: serverTimestamp() })
      setPosts((prev) => prev.map((p) => p.id === post.id ? { ...p, status: newStatus } : p))
    } catch { /* ignore */ }
  }

  const deletePost = async (id: string) => {
    if (!confirm('Bu yazıyı silmek istediğinizden emin misiniz?')) return
    try {
      await deleteDoc(doc(db, 'blog_posts', id))
      setPosts((prev) => prev.filter((p) => p.id !== id))
    } catch { /* ignore */ }
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-light text-ink">Insights / Blog</h1>
          <p className="mt-1 text-sm text-ink-secondary">{posts.length} yazı</p>
        </div>
        <Link href="/admin/blog/yeni" className="btn-primary">
          <Plus size={16} /> Yeni Yazı
        </Link>
      </div>

      <div className="card-dark overflow-hidden p-0">
        {loading ? (
          <div className="p-6 space-y-3">
            {[1,2,3].map((i) => <div key={i} className="skeleton h-14 rounded-xl" />)}
          </div>
        ) : posts.length === 0 ? (
          <div className="py-20 text-center text-ink-secondary">
            <p className="mb-4">Henüz yazı yok.</p>
            <Link href="/admin/blog/yeni" className="btn-primary">İlk Yazıyı Oluştur →</Link>
          </div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                {['Başlık', 'Kategori', 'Yazar', 'Durum', 'Okuma Süresi', 'Tarih', 'İşlemler'].map((h) => (
                  <th key={h} className="px-4 py-3 text-left font-mono text-2xs uppercase tracking-wider text-ink-muted">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => (
                <tr key={post.id} className="border-b border-border last:border-0 hover:bg-surface2">
                  <td className="px-4 py-4">
                    <div>
                      <p className="text-sm font-medium text-ink">{post.title}</p>
                      <p className="font-mono text-2xs text-ink-secondary">/{post.slug}</p>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <span className="rounded bg-surface2 px-2 py-0.5 font-mono text-2xs text-ink-secondary">
                      {CATEGORY_LABELS[post.category] ?? post.category}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <span className="text-sm text-ink-secondary">{post.authorName}</span>
                  </td>
                  <td className="px-4 py-4">
                    <span className={`font-mono text-2xs ${
                      post.status === 'published' ? 'text-green-400' :
                      post.status === 'scheduled' ? 'text-gold' : 'text-ink-muted'
                    }`}>
                      {post.status === 'published' ? 'Yayında' :
                       post.status === 'scheduled' ? 'Zamanlanmış' : 'Taslak'}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <span className="font-mono text-2xs text-ink-muted">{post.readTime} dk</span>
                  </td>
                  <td className="px-4 py-4">
                    <span className="font-mono text-2xs text-ink-muted">
                      {post.updatedAt ? formatDateShort(post.updatedAt) : '—'}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <button onClick={() => toggleStatus(post)} className="rounded-lg p-2 text-ink-secondary hover:text-gold">
                        {post.status === 'published' ? <EyeOff size={14} /> : <Eye size={14} />}
                      </button>
                      <Link href={`/admin/blog/${post.id}`} className="rounded-lg p-2 text-ink-secondary hover:text-gold">
                        <Edit size={14} />
                      </Link>
                      <button onClick={() => deletePost(post.id)} className="rounded-lg p-2 text-ink-secondary hover:text-destructive">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
