'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function LoadingScreen() {
  const [isVisible, setIsVisible] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    // Simulate load progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        const increment = prev < 60 ? Math.random() * 15 : Math.random() * 5
        return Math.min(prev + increment, 100)
      })
    }, 100)

    const timer = setTimeout(() => {
      setIsVisible(false)
    }, 2200)

    return () => {
      clearInterval(interval)
      clearTimeout(timer)
    }
  }, [])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-canvas"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: [0.87, 0, 0.13, 1] } }}
        >
          {/* Logo mark */}
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
          >
            <span className="font-display text-5xl font-light tracking-[-0.04em] text-ink">
              ROIVA
            </span>
          </motion.div>

          {/* Progress bar */}
          <div className="w-48 h-px bg-border overflow-hidden">
            <motion.div
              className="h-full bg-gold"
              initial={{ scaleX: 0, originX: 0 }}
              animate={{ scaleX: progress / 100, originX: 0 }}
              transition={{ duration: 0.1, ease: 'linear' }}
            />
          </div>

          {/* Progress number */}
          <motion.span
            className="mt-4 font-mono text-xs text-ink-muted"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            {Math.round(progress).toString().padStart(3, '0')}
          </motion.span>

          {/* Bottom tagline */}
          <motion.p
            className="absolute bottom-10 font-mono text-2xs uppercase tracking-widest text-ink-secondary"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Dijitalde mükemmellik
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
