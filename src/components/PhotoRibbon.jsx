import { Link } from 'react-router-dom'
import { gallery } from '../data/gallery'

// Endless, slowly scrolling strip of photos. Pauses on hover.
export default function PhotoRibbon() {
  const pics = gallery.filter((_, i) => i % 3 === 0).slice(0, 14)
  const row = [...pics, ...pics]
  return (
    <section aria-label="Recent work" className="group overflow-hidden py-6">
      <div className="animate-marquee-slow flex w-max gap-4 group-hover:[animation-play-state:paused]">
        {row.map((p, i) => (
          <Link
            to="/gallery"
            key={i}
            tabIndex={i >= pics.length ? -1 : 0}
            aria-hidden={i >= pics.length}
            className={`relative block h-56 shrink-0 overflow-hidden md:h-72 ${i % 2 ? 'w-44 rounded-[20px] md:w-56' : 'arch w-40 md:w-52'}`}
          >
            <img src={p.src} alt={p.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 hover:scale-110" />
          </Link>
        ))}
      </div>
    </section>
  )
}
