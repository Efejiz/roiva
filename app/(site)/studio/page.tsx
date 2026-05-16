import type { Metadata } from 'next'
import StudioHero from '@/components/studio/StudioHero'
import StudioPhilosophy from '@/components/studio/StudioPhilosophy'
import StudioTeam from '@/components/studio/StudioTeam'
import StudioCulture from '@/components/studio/StudioCulture'
import StudioAwards from '@/components/studio/StudioAwards'

export const metadata: Metadata = {
  title: 'Stüdyo — ROIVA Dijital Ajans Hakkında',
  description:
    'ROIVA\'nın hikayesi, felsefesi, ekibi ve kültürü. Markalara değer katan bir stüdyonun arka planını keşfedin.',
}

export default function StudioPage() {
  return (
    <>
      <StudioHero />
      <StudioPhilosophy />
      <StudioTeam />
      <StudioCulture />
      <StudioAwards />
    </>
  )
}
