'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect } from 'react'
import Link from 'next/link'

gsap.registerPlugin(ScrollTrigger)

const MANIFESTO_LINES = [
  {
    text: 'Bir marka sadece logo değildir.',
    type: 'large' as const,
    italic: false,
  },
  {
    text: 'Bir vaattir, bir duygudur, bir iz bırakma biçimidir.',
    type: 'medium' as const,
    italic: true,
  },
  {
    text: 'ROIVA\'da markanıza sadece görünürlük değil — anlam, derinlik ve sürdürülebilir bir kimlik kazandırıyoruz.',
    type: 'medium' as const,
    italic: false,
  },
  {
    text: 'Çünkü dijital dünyada var olmak yetmez; hatırlanmak gerekir.',
    type: 'large' as const,
    italic: true,
  },
]

export default function Manifesto() {
  const sectionRef = useRef<HTMLElement>(null)
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-15%' })

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Pin and scrub text color reveal
      gsap.to('.manifesto-fill', {
        color: '#F0EBE3',
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          end: 'center center',
          scrub: 1,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="section-pad bg-canvas">
      <div className="container-wide">
        <div className="grid grid-cols-1 gap-20 lg:grid-cols-12">
          {/* Label */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <span className="badge">Manifestomuz</span>
              <div className="mt-8 h-px w-full bg-border lg:h-32 lg:w-px" />
            </motion.div>
          </div>

          {/* Manifesto text */}
          <div ref={ref} className="lg:col-span-10">
            <div className="flex flex-col gap-8">
              {MANIFESTO_LINES.map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    duration: 0.9,
                    delay: 0.1 + i * 0.12,
                    ease: [0.19, 1, 0.22, 1],
                  }}
                >
                  <p
                    className={`manifesto-fill font-display font-light leading-[1.15] tracking-[-0.02em] text-ink-muted ${
                      line.type === 'large'
                        ? 'text-4xl md:text-5xl xl:text-6xl'
                        : 'text-2xl md:text-3xl xl:text-4xl'
                    } ${line.italic ? 'italic' : ''}`}
                  >
                    {line.text}
                  </p>
                </motion.div>
              ))}
            </div>

            <motion.div
              className="mt-16 flex items-center gap-8"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <Link href="/studio" className="btn-ghost">
                Bizi Daha İyi Tanıyın
              </Link>
              <div className="flex items-center gap-3 font-mono text-xs text-ink-secondary">
                <span className="h-px w-12 bg-border" />
                Stüdyo hikayemiz
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
