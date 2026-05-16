import type { Metadata } from 'next'
import ProjectsGrid from '@/components/projects/ProjectsGrid'

export const metadata: Metadata = {
  title: 'Projeler — Vaka Çalışmaları',
  description:
    'ROIVA\'nın tamamladığı seçili projeler ve vaka çalışmaları. Marka kimliği, web tasarım, e-ticaret ve dijital strateji alanlarında kurumsal çalışmalar.',
}

export default function ProjectsPage() {
  return <ProjectsGrid />
}
