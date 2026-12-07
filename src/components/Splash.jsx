import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

// Brief logo intro shown once per browser session.
export default function Splash() {
  const reduce = useReducedMotion()
  const [show, setShow] = useState(() => {
    try { return !sessionStorage.getItem('rfc-splash') } catch { return false }
  })
  useEffect(() => {
    if (!show) return
    try { sessionStorage.setItem('rfc-splash', '1') } catch { /* ignore */ }
    const t = setTimeout(() => setShow(false), reduce ? 300 : 1700)
    return () => clearTimeout(t)
  }, [show, reduce])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-background"
          exit={{ opacity: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }}
          aria-hidden="true"
        >
          <motion.img
            src="/images/logo.png" alt=""
            className="h-40 w-auto md:h-52"
            initial={{ opacity: 0, scale: 0.85, filter: 'blur(6px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.div
            className="mt-8 h-px w-40 origin-left bg-gradient-to-r from-transparent via-primary to-transparent"
            initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.2, delay: 0.3 }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
