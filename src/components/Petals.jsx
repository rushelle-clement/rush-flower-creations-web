import { useMemo } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

// Soft gold petals drifting down behind a section. Purely decorative.
export default function Petals({ count = 14 }) {
  const reduce = useReducedMotion()
  const petals = useMemo(
    () => Array.from({ length: count }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 8 + Math.random() * 14,
      delay: Math.random() * 10,
      duration: 12 + Math.random() * 10,
      drift: (Math.random() - 0.5) * 120,
      rotate: Math.random() * 360,
      opacity: 0.25 + Math.random() * 0.35,
    })),
    [count],
  )
  if (reduce) return null
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {petals.map((p) => (
        <motion.svg
          key={p.id}
          viewBox="0 0 20 20"
          className="absolute -top-8 text-primary-light"
          style={{ left: `${p.left}%`, width: p.size, height: p.size, opacity: p.opacity }}
          animate={{ y: ['0vh', '115vh'], x: [0, p.drift], rotate: [p.rotate, p.rotate + 260] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'linear' }}
        >
          <path d="M10 1C14 5 15 11 10 19 5 11 6 5 10 1Z" fill="currentColor" />
        </motion.svg>
      ))}
    </div>
  )
}
