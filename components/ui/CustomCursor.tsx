'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false)
  const [isClicking, setIsClicking] = useState(false)
  const [isHidden, setIsHidden] = useState(false)
  const [label, setLabel] = useState('')

  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)

  const springConfig = { stiffness: 500, damping: 40, mass: 0.5 }
  const dotX = useSpring(mouseX, { stiffness: 1000, damping: 50, mass: 0.1 })
  const dotY = useSpring(mouseY, { stiffness: 1000, damping: 50, mass: 0.1 })
  const outlineX = useSpring(mouseX, springConfig)
  const outlineY = useSpring(mouseY, springConfig)

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
      setIsHidden(false)
    }

    const onLeave = () => setIsHidden(true)
    const onEnter = () => setIsHidden(false)
    const onDown = () => setIsClicking(true)
    const onUp = () => setIsClicking(false)

    const onHoverStart = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const cursorLabel = target.closest('[data-cursor-label]')?.getAttribute('data-cursor-label')
      const isInteractive =
        target.closest('a, button, [role="button"], input, textarea, select, [data-magnetic]')

      if (isInteractive) {
        setIsHovering(true)
        setLabel(cursorLabel ?? '')
      }
    }

    const onHoverEnd = () => {
      setIsHovering(false)
      setLabel('')
    }

    window.addEventListener('mousemove', onMove)
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)
    document.addEventListener('mousedown', onDown)
    document.addEventListener('mouseup', onUp)
    document.addEventListener('mouseover', onHoverStart)
    document.addEventListener('mouseout', onHoverEnd)

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('mouseup', onUp)
      document.removeEventListener('mouseover', onHoverStart)
      document.removeEventListener('mouseout', onHoverEnd)
    }
  }, [mouseX, mouseY])

  // Don't show on touch devices
  if (typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches) {
    return null
  }

  return (
    <>
      {/* Dot */}
      <motion.div
        className="cursor-dot"
        style={{ x: dotX, y: dotY }}
        animate={{
          scale: isClicking ? 0.5 : isHovering ? 0 : 1,
          opacity: isHidden ? 0 : 1,
        }}
        transition={{ duration: 0.15 }}
      />

      {/* Outline */}
      <motion.div
        className={`cursor-outline ${isHovering ? 'is-hovering' : ''} ${isClicking ? 'is-clicking' : ''}`}
        style={{ x: outlineX, y: outlineY }}
        animate={{
          opacity: isHidden ? 0 : 1,
          scale: isClicking ? 0.85 : 1,
        }}
        transition={{ duration: 0.2 }}
      >
        {label && (
          <span className="absolute inset-0 flex items-center justify-center text-[10px] font-mono text-gold uppercase tracking-wider">
            {label}
          </span>
        )}
      </motion.div>
    </>
  )
}
