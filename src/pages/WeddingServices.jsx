import { ExternalLink, MapPin } from 'lucide-react'
import Seo from '../components/Seo'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import WhatsAppIcon from '../components/WhatsAppIcon'
import CtaBand from '../components/CtaBand'
import { weddingServices } from '../data/weddingServices'
import { business } from '../config/business'

function ServiceCard({ s }) {
  const [main, ...rest] = s.photos
  const chat =
    s.whatsapp &&
    `https://wa.me/${s.whatsapp}?text=${encodeURIComponent(`Hi, I found you on the ${business.name} website. I'd like to ask about ${s.name.toLowerCase()} for my wedding.`)}`

  return (
    <article id={s.id} className="scroll-mt-28 overflow-hidden rounded-[28px] border border-border bg-white shadow-[0_30px_60px_-40px_rgba(63,66,40,.35)]">
      <div className="grid md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        {/* Photos */}
        <div className="grid grid-cols-3 gap-2 bg-sage/50 p-2">
          <img src={main.src} alt={main.alt} loading="lazy" className={`col-span-3 w-full rounded-[20px] object-cover ${rest.length ? 'aspect-[4/3]' : 'aspect-square'}`} />
          {rest.map((p) => (
            <img key={p.src} src={p.src} alt={p.alt} loading="lazy" className="aspect-square w-full rounded-[16px] object-cover" />
          ))}
        </div>

        {/* About */}
        <div className="flex flex-col p-7 md:p-10">
          <div className="flex items-center gap-4">
            {s.logo && <img src={s.logo} alt="" className="h-20 w-20 shrink-0 object-contain" />}
            <div className="min-w-0">
              <h2 className="text-2xl leading-tight md:text-3xl">{s.name}</h2>
              <p className="mt-1 text-sm text-primary-dark">{s.kind}</p>
              {s.place && (
                <p className="mt-1 flex items-center gap-1 text-sm text-text-light">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> {s.place}
                </p>
              )}
            </div>
          </div>
          <p className="mt-6 leading-relaxed text-text-light">{s.about}</p>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label={`What ${s.name} offers`}>
            {s.offers.map((o) => (
              <li key={o} className="rounded-full border border-border bg-background px-3.5 py-1.5 text-sm text-olive">{o}</li>
            ))}
          </ul>
          <div className="mt-auto pt-8">
            {s.url ? (
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-primary-dark">
                {s.cta ?? 'Visit website'} <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ) : (
              chat && (
                <a href={chat} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-primary-dark">
                  <WhatsAppIcon className="h-4 w-4" /> Contact on WhatsApp
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              )
            )}
          </div>
        </div>
      </div>
    </article>
  )
}

export default function WeddingServices() {
  return (
    <>
      <Seo title="Wedding Services" description="Wedding businesses we know and trust — digital invitations by EventInvito and drone photography & videography." />
      <PageHeader
        eyebrow="Wedding Services"
        title={<>Everything else <em className="text-primary-light">for your day</em></>}
        intro="Wedding businesses we know and trust. See their work and get in touch with them directly."
        image="/images/gallery/rec-monarch-11.webp"
      />
      <section className="container-page max-w-6xl space-y-10 py-24 md:py-32">
        {weddingServices.map((s, i) => (
          <Reveal key={s.id} delay={i * 0.05}><ServiceCard s={s} /></Reveal>
        ))}
      </section>
      <CtaBand image="/images/gallery/classic-white.webp" />
    </>
  )
}
