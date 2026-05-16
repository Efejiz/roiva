'use client'

import { useRef, useEffect } from 'react'
import { motion, useInView, Variants } from 'framer-motion'

interface TextRevealProps {
  text: string
  className?: string
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span'
  delay?: number
  duration?: number
  mode?: 'word' | 'char' | 'line'
  once?: boolean
}

const containerVariants: Variants = {
  hidden: {},
  visible: (delay: number) => ({
    transition: { staggerChildren: 0.04, delayChildren: delay },
  }),
}

const wordVariants: Variants = {
  hidden: { y: '110%', opacity: 0 },
  visible: {
    y: '0%',
    opacity: 1,
    transition: { duration: 0.8, ease: [0.19, 1, 0.22, 1] },
  },
}

const charVariants: Variants = {
  hidden: { y: '110%', opacity: 0 },
  visible: {
    y: '0%',
    opacity: 1,
    transition: { duration: 0.6, ease: [0.19, 1, 0.22, 1] },
  },
}

export default function TextReveal({
  text,
  className = '',
  as: Tag = 'p',
  delay = 0,
  mode = 'word',
  once = true,
}: TextRevealProps) {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once, margin: '-10% 0px' })

  const units = mode === 'char' ? text.split('') : text.split(' ')

  return (
    <motion.div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`overflow-hidden ${className}`}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      custom={delay}
    >
      <Tag className="flex flex-wrap gap-x-[0.25em]">
        {units.map((unit, i) => (
          <span key={i} className="overflow-hidden inline-block">
            <motion.span
              className="inline-block"
              variants={mode === 'char' ? charVariants : wordVariants}
            >
              {unit}{mode === 'word' ? ' ' : ''}
            </motion.span>
          </span>
        ))}
      </Tag>
    </motion.div>
  )
}
