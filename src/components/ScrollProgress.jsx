import { motion, useScroll, useSpring } from 'framer-motion'

// Thin gold bar at the very top that fills as you scroll down the page.
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[55] h-[3px] origin-left bg-gradient-to-r from-primary-dark via-primary-light to-primary"
    />
  )
}
