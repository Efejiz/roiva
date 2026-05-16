'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import MagneticButton from '@/components/ui/MagneticButton'

const NAV_ITEMS = [
  { label: 'Stüdyo', href: '/studio' },
  { label: 'Projeler', href: '/projeler' },
  { label: 'Hizmetler', href: '/hizmetler' },
  { label: 'Insights', href: '/insights' },
  { label: 'Kariyer', href: '/kariyer' },
]

const menuVariants = {
  closed: { opacity: 0, clipPath: 'inset(0 0 100% 0)' },
  open: {
    opacity: 1,
    clipPath: 'inset(0 0 0% 0)',
    transition: { duration: 0.7, ease: [0.87, 0, 0.13, 1] },
  },
}

const menuItemVariants = {
  closed: { opacity: 0, y: 40 },
  open: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.1 + i * 0.07, ease: [0.19, 1, 0.22, 1] },
  }),
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  // Lock body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-500 ${
          scrolled ? 'bg-canvas/80 backdrop-blur-md border-b border-border' : ''
        }`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 2.4, ease: [0.19, 1, 0.22, 1] }}
      >
        <div className="container-wide flex h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-3">
            <span className="font-display text-2xl font-light tracking-[-0.04em] text-ink transition-colors group-hover:text-gold">
              ROIVA
            </span>
            <span className="hidden font-mono text-2xs uppercase tracking-widest text-ink-secondary md:block">
              Dijital Ajans
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-10 lg:flex">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`font-sans text-sm transition-colors duration-200 underline-gold ${
                  pathname.startsWith(item.href)
                    ? 'text-gold'
                    : 'text-ink-secondary hover:text-ink'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-6">
            <MagneticButton className="hidden lg:block">
              <Link
                href="/iletisim"
                className="btn-ghost text-sm"
              >
                Brief Gönderin
              </Link>
            </MagneticButton>

            {/* Hamburger */}
            <button
              className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            >
              <span
                className={`h-px w-6 bg-ink transition-all duration-400 ${
                  menuOpen ? 'translate-y-2 rotate-45' : ''
                }`}
              />
              <span
                className={`h-px bg-ink transition-all duration-300 ${
                  menuOpen ? 'w-0 opacity-0' : 'w-4'
                }`}
              />
              <span
                className={`h-px w-6 bg-ink transition-all duration-400 ${
                  menuOpen ? '-translate-y-2 -rotate-45' : ''
                }`}
              />
            </button>

            {/* Desktop hamburger for fullscreen menu */}
            <button
              className="hidden h-10 w-10 flex-col items-center justify-center gap-1.5 lg:flex"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menü"
            >
              <span
                className={`h-px w-6 bg-ink transition-all duration-400 ${
                  menuOpen ? 'translate-y-2 rotate-45' : ''
                }`}
              />
              <span
                className={`h-px bg-ink transition-all duration-300 ${
                  menuOpen ? 'w-0 opacity-0' : 'w-4'
                }`}
              />
              <span
                className={`h-px w-6 bg-ink transition-all duration-400 ${
                  menuOpen ? '-translate-y-2 -rotate-45' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Fullscreen Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[999] flex flex-col bg-surface"
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit={{ ...menuVariants.closed, transition: { duration: 0.5, ease: [0.87, 0, 0.13, 1] } }}
          >
            <div className="container-wide flex h-20 items-center justify-between">
              <Link href="/" onClick={() => setMenuOpen(false)}>
                <span className="font-display text-2xl font-light tracking-[-0.04em] text-ink">
                  ROIVA
                </span>
              </Link>
              <button
                onClick={() => setMenuOpen(false)}
                className="font-mono text-xs uppercase tracking-widest text-ink-secondary hover:text-ink"
              >
                Kapat
              </button>
            </div>

            <div className="container-wide flex flex-1 flex-col justify-center">
              <nav className="flex flex-col gap-2">
                {NAV_ITEMS.map((item, i) => (
                  <motion.div key={item.href} variants={menuItemVariants} custom={i}>
                    <Link
                      href={item.href}
                      className="group inline-block overflow-hidden py-2"
                      onClick={() => setMenuOpen(false)}
                    >
                      <span className="flex items-end gap-6 font-display text-6xl font-light tracking-[-0.03em] text-ink transition-colors duration-200 group-hover:text-gold md:text-8xl">
                        {item.label}
                        <span className="font-mono text-sm text-ink-secondary transition-colors group-hover:text-gold/60">
                          0{i + 1}
                        </span>
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <motion.div
                className="mt-16 flex flex-col gap-4 border-t border-border pt-10 md:flex-row md:items-center md:justify-between"
                variants={menuItemVariants}
                custom={NAV_ITEMS.length + 1}
              >
                <div className="flex gap-8">
                  {['Instagram', 'LinkedIn', 'Behance'].map((s) => (
                    <a
                      key={s}
                      href="#"
                      className="font-mono text-xs uppercase tracking-widest text-ink-secondary transition-colors hover:text-gold"
                    >
                      {s}
                    </a>
                  ))}
                </div>
                <Link
                  href="/iletisim"
                  className="btn-primary w-fit"
                  onClick={() => setMenuOpen(false)}
                >
                  Brief Gönderin →
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
