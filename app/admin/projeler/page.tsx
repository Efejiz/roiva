'use client'

import { useEffect, useState } from 'react'
import { collection, getDocs, orderBy, query, deleteDoc, doc, updateDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '@/lib/firebase/config'
import Link from 'next/link'
import { Plus, Edit, Trash2, Eye, EyeOff, GripVertical } from 'lucide-react'
import { formatDateShort } from '@/lib/utils'
import type { Project } from '@/types'

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)

  const fetchProjects = async () => {
    try {
      const snap = await getDocs(query(collection(db, 'projects'), orderBy('order', 'asc')))
      setProjects(snap.docs.map((d) => ({ id: d.id, ...d.data() } as Project)))
    } catch {
      // Firebase not configured
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchProjects() }, [])

  const toggleStatus = async (project: Project) => {
    const newStatus = project.status === 'published' ? 'draft' : 'published'
    try {
      await updateDoc(doc(db, 'projects', project.id), {
        status: newStatus, updatedAt: serverTimestamp(),
      })
      setProjects((prev) => prev.map((p) => p.id === project.id ? { ...p, status: newStatus } : p))
    } catch { /* ignore */ }
  }

  const deleteProject = async (id: string) => {
    if (!confirm('Bu projeyi silmek istediğinizden emin misiniz?')) return
    try {
      await deleteDoc(doc(db, 'projects', id))
      setProjects((prev) => prev.filter((p) => p.id !== id))
    } catch { /* ignore */ }
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-light text-ink">Projeler</h1>
          <p className="mt-1 text-sm text-ink-secondary">{projects.length} proje</p>
        </div>
        <Link href="/admin/projeler/yeni" className="btn-primary">
          <Plus size={16} /> Yeni Proje
        </Link>
      </div>

      <div className="card-dark overflow-hidden p-0">
        {loading ? (
          <div className="p-6 space-y-3">
            {[1,2,3].map((i) => <div key={i} className="skeleton h-16 rounded-xl" />)}
          </div>
        ) : projects.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-ink-secondary">
            <p className="mb-4">Henüz proje yok.</p>
            <Link href="/admin/projeler/yeni" className="btn-primary">
              İlk Projeyi Ekle →
            </Link>
          </div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                {['', 'Proje', 'Hizmet Kategorisi', 'Durum', 'Öne Çıkan', 'Güncellendi', 'İşlemler'].map((h) => (
                  <th key={h} className="px-4 py-3 text-left font-mono text-2xs uppercase tracking-wider text-ink-muted">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {projects.map((project) => (
                <tr key={project.id} className="border-b border-border last:border-0 hover:bg-surface2">
                  <td className="px-3 py-4 text-ink-muted">
                    <GripVertical size={14} className="cursor-grab" />
                  </td>
                  <td className="px-4 py-4">
                    <div>
                      <p className="text-sm font-medium text-ink">{project.title}</p>
                      <p className="font-mono text-2xs text-ink-secondary">/{project.slug}</p>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex flex-wrap gap-1">
                      {project.tags?.slice(0, 2).map((tag) => (
                        <span key={tag} className="rounded bg-surface2 px-2 py-0.5 font-mono text-2xs text-ink-secondary">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <span className={`font-mono text-2xs ${
                      project.status === 'published' ? 'text-green-400' :
                      project.status === 'draft' ? 'text-gold' : 'text-ink-muted'
                    }`}>
                      {project.status === 'published' ? 'Yayında' :
                       project.status === 'draft' ? 'Taslak' : 'Arşiv'}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <span className={`font-mono text-2xs ${project.featured ? 'text-gold' : 'text-ink-muted'}`}>
                      {project.featured ? 'Evet' : 'Hayır'}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <span className="font-mono text-2xs text-ink-muted">
                      {project.updatedAt ? formatDateShort(project.updatedAt) : '—'}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => toggleStatus(project)}
                        className="rounded-lg p-2 text-ink-secondary transition-colors hover:text-gold"
                        title={project.status === 'published' ? 'Taslağa Al' : 'Yayınla'}
                      >
                        {project.status === 'published' ? <EyeOff size={14} /> : <Eye size={14} />}
                      </button>
                      <Link
                        href={`/admin/projeler/${project.id}`}
                        className="rounded-lg p-2 text-ink-secondary transition-colors hover:text-gold"
                      >
                        <Edit size={14} />
                      </Link>
                      <button
                        onClick={() => deleteProject(project.id)}
                        className="rounded-lg p-2 text-ink-secondary transition-colors hover:text-destructive"
                      >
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
