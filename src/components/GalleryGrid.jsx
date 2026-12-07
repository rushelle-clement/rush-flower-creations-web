import { useState } from 'react'
import { motion } from 'framer-motion'
import { Expand } from 'lucide-react'
import Lightbox from './Lightbox'
import { galleryCategories } from '../data/gallery'

const catLabel = Object.fromEntries(galleryCategories.map((c) => [c.id, c.label]))

// Masonry-style photo grid with a click-to-enlarge viewer.
export default function GalleryGrid({ items }) {
  const [index, setIndex] = useState(null)
  return (
    <>
      <div className="columns-2 gap-3 md:columns-3 md:gap-5 xl:columns-4">
        {items.map((item, i) => (
          <motion.button
            layout
            key={item.src}
            type="button"
            onClick={() => setIndex(i)}
            className="group skeleton relative mb-3 block w-full overflow-hidden rounded-xl md:mb-5"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6 }}
            aria-label={`View photo: ${item.alt}`}
          >
            <img src={item.src} alt={item.alt} loading="lazy" decoding="async" className="w-full transition-transform duration-700 group-hover:scale-105" />
            <span className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-olive/75 via-olive/10 to-transparent p-4 text-left opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
              <span className="text-[11px] tracking-[0.2em] text-primary-light uppercase">{catLabel[item.category]}</span>
              <span className="mt-1 line-clamp-2 text-sm text-white">{item.alt}</span>
            </span>
            <span className="pointer-events-none absolute top-3 right-3 flex h-9 w-9 scale-75 items-center justify-center rounded-full bg-white/90 text-olive opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100">
              <Expand className="h-4 w-4" />
            </span>
          </motion.button>
        ))}
      </div>
      <Lightbox items={items} index={index} onClose={() => setIndex(null)} onChange={setIndex} />
    </>
  )
}
