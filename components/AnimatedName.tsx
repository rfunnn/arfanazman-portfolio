'use client'
import { motion } from 'framer-motion'

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.045,
      delayChildren: 0.3,
    },
  },
}

const letterVariant = {
  hidden: { y: 60, opacity: 0, rotateX: 90 },
  visible: {
    y: 0,
    opacity: 1,
    rotateX: 0,
    transition: {
      type: 'spring' as const,
      damping: 14,
      stiffness: 160,
    },
  },
}

export default function AnimatedName() {
  const name = 'ARFAN AZMAN.'
  return (
    <span className="name-block" aria-label={name} style={{ perspective: 600 }}>
      <motion.span
        variants={container}
        initial="hidden"
        animate="visible"
        style={{ display: 'inline-flex', flexWrap: 'nowrap' }}
      >
        {name.split('').map((char, i) => (
          <motion.span
            key={i}
            className="name-letter"
            variants={letterVariant}
            style={{
              display: 'inline-block',
              backfaceVisibility: 'hidden',
              whiteSpace: char === ' ' ? 'pre' : undefined,
            }}
          >
            {char}
          </motion.span>
        ))}
      </motion.span>
    </span>
  )
}
