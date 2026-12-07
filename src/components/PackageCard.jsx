import { Expand } from 'lucide-react'
import { business, whatsappLink } from '../config/business'
import WhatsAppIcon from './WhatsAppIcon'

// One package flyer with a "view larger" action and a quotation button.
export default function PackageCard({ pkg, onOpen }) {
  const msg = `Hello ${business.name}, I'm interested in Package ${pkg.number} (${pkg.type}). Could you share a quotation?\n\nEvent date:\nVenue:\nPreferred colour:\n`
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-border bg-white p-3 transition-all duration-500 hover:-translate-y-1 hover:border-primary/60 hover:shadow-[0_30px_60px_-30px_rgba(63,66,40,.35)]">
      <button
        type="button"
        onClick={onOpen}
        className="relative block overflow-hidden rounded-[20px] bg-sage"
        aria-label={`View Package ${pkg.number} flyer larger`}
      >
        <img
          src={pkg.flyer}
          alt={`Package ${pkg.number} – ${pkg.type}: flyer listing what's included`}
          loading="lazy"
          width="853" height="1280"
          className="aspect-[2/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <span className="absolute top-3 right-3 flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-medium text-olive opacity-0 shadow transition-opacity duration-300 group-hover:opacity-100">
          <Expand className="h-3.5 w-3.5" /> View larger
        </span>
      </button>

      <div className="flex flex-1 flex-col px-3 pt-5 pb-3">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-2xl">Package {pkg.number}</h3>
          <span className="text-xs tracking-[0.18em] text-primary-dark uppercase">{pkg.type}</span>
        </div>
        <a
          href={whatsappLink(msg)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 flex items-center justify-center gap-2 rounded-full border border-primary py-3 text-sm font-medium text-primary-dark transition-colors hover:bg-primary hover:text-white"
        >
          <WhatsAppIcon className="h-4 w-4" /> Request a quotation
        </a>
      </div>
    </article>
  )
}
