import type { Metadata } from 'next'
import Hero from '@/components/home/Hero'
import Brands from '@/components/home/Brands'
import Manifesto from '@/components/home/Manifesto'
import FeaturedProjects from '@/components/home/FeaturedProjects'
import Services from '@/components/home/Services'
import Process from '@/components/home/Process'
import Awards from '@/components/home/Awards'
import Team from '@/components/home/Team'
import Testimonials from '@/components/home/Testimonials'
import Insights from '@/components/home/Insights'
import ContactCTA from '@/components/home/ContactCTA'

export const metadata: Metadata = {
  title: 'ROIVA — Premium Dijital Ajans',
  description:
    'Markanızı baştan sona dijitalde yönetiyoruz. Marka kimliği, web tasarım, dijital strateji ve dönüşüm danışmanlığında kurumsal markalar için 360° hizmet.',
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <Brands />
      <Manifesto />
      <FeaturedProjects />
      <Services />
      <Process />
      <Awards />
      <Team />
      <Testimonials />
      <Insights />
      <ContactCTA />
    </>
  )
}
