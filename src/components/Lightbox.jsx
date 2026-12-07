import { useCallback, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

export default function Lightbox({ items, index, onClose, onChange }) {
  const open = index !== null
  const prev = useCallback(() => onChange((index - 1 + items.length) % items.length), [index, items.length, onChange])
  const next = useCallback(() => onChange((index + 1) % items.length), [index, items.length, onChange])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [open, onClose, prev, next])

  const item = open ? items[index] : null
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-olive/95 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.img
            key={item.src}
            src={item.src}
            alt={item.alt}
            className="max-h-[85vh] max-w-full rounded-lg object-contain shadow-2xl"
            initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.35 }}
            onClick={(e) => e.stopPropagation()}
          />
          <p className="absolute bottom-6 left-1/2 w-[90%] -translate-x-1/2 text-center text-sm text-white/70">
            {item.alt} <span className="ml-2 text-white/40">{index + 1} / {items.length}</span>
          </p>
          <button onClick={onClose} aria-label="Close" className="absolute top-5 right-5 rounded-full bg-white/10 p-3 text-white hover:bg-white/20"><X /></button>
          <button onClick={(e) => { e.stopPropagation(); prev() }} aria-label="Previous photo" className="absolute left-3 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 md:left-8"><ChevronLeft /></button>
          <button onClick={(e) => { e.stopPropagation(); next() }} aria-label="Next photo" className="absolute right-3 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 md:right-8"><ChevronRight /></button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
