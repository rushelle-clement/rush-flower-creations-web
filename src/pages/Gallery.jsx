import { useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import Seo from '../components/Seo'
import PageHeader from '../components/PageHeader'
import GalleryGrid from '../components/GalleryGrid'
import CtaBand from '../components/CtaBand'
import { gallery, galleryCategories } from '../data/gallery'

export default function Gallery() {
  const { state } = useLocation()
  const [active, setActive] = useState(state?.category ?? 'all')
  const items = useMemo(() => (active === 'all' ? gallery : gallery.filter((g) => g.category === active)), [active])

  return (
    <>
      <Seo title="Gallery" description="Photos of weddings, church decorations, receptions, homecomings, bouquets and celebrations by Rush Flower Creations." />
      <PageHeader
        eyebrow="Gallery"
        title={<>Our work, <em className="text-primary-light">in bloom</em></>}
        intro="A selection of weddings, churches, receptions and celebrations we’ve had the joy of decorating."
        image="/images/gallery/wedding-08.webp"
      />
      <section className="container-page py-20 md:py-28">
        <div role="tablist" aria-label="Filter photos" className="-mx-5 mb-12 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
          {galleryCategories.map((c) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={active === c.id}
              onClick={() => setActive(c.id)}
              className={`shrink-0 rounded-full border px-5 py-2.5 text-sm transition-colors ${
                active === c.id ? 'border-primary bg-primary text-white' : 'border-border bg-white text-olive hover:border-primary'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
        {items.length ? <GalleryGrid key={active} items={items} /> : <p className="text-center text-text-light">No photos in this category yet.</p>}
      </section>
      <CtaBand image="/images/gallery/reception-11.webp" />
    </>
  )
}
