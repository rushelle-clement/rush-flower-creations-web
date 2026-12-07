import { useState } from 'react'
import { Leaf, Palette, Sparkles, SlidersHorizontal } from 'lucide-react'
import Seo from '../components/Seo'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import PackageCard from '../components/PackageCard'
import Lightbox from '../components/Lightbox'
import Button from '../components/Button'
import WhatsAppIcon from '../components/WhatsAppIcon'
import CtaBand from '../components/CtaBand'
import { packages } from '../data/packages'
import { business, whatsappLink } from '../config/business'

export default function Packages() {
  const [open, setOpen] = useState(null)
  const flyers = packages.map((p) => ({ src: p.flyer, alt: `Package ${p.number} – ${p.type}` }))

  return (
    <>
      <Seo title="Packages" description="Wedding reception and engagement decoration packages by Rush Flower Creations — every package can be customised." />
      <PageHeader
        eyebrow="Packages"
        title={<>Our <em className="text-primary-light">packages</em></>}
        intro="Choose a ready-made package — or let us customise one around your venue, colours and ideas."
        image="/images/gallery/wedding-settee.webp"
      />

      <section className="container-page py-24 md:py-32">
        <Reveal className="mx-auto mb-12 flex w-fit items-center gap-3 rounded-full border border-border bg-white px-5 py-2.5 text-sm text-olive">
          <Leaf className="h-4 w-4 text-primary" /> Tap a flyer to see it larger
        </Reveal>

        <div className="flex flex-wrap justify-center gap-7">
          {packages.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 0.08} className="w-full sm:w-[calc(50%-0.875rem)] lg:w-[calc(33.333%-1.17rem)]">
              <PackageCard pkg={p} onOpen={() => setOpen(i)} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Customise */}
      <section className="bg-sage/60 py-24 md:py-28">
        <div className="container-page grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">Made for you</p>
            <h2 className="mt-4 text-4xl leading-tight md:text-5xl">We can <em className="text-primary-dark">customise</em> any package</h2>
            <p className="mt-6 text-lg leading-relaxed text-text-light">
              Every package is a starting point. Add or remove items, change the colours, mix designs from different packages —
              or tell us your idea and we’ll create a package just for you.
            </p>
            <Button
              href={whatsappLink(`Hello ${business.name}, I'd like a customised decoration package.\n\nEvent type:\nDate:\nVenue:\nColours / theme:\nWhat I'd like included:\n`)}
              className="mt-9"
            >
              <WhatsAppIcon className="h-4 w-4" /> Ask for a custom package
            </Button>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {[
              [SlidersHorizontal, 'Add or remove items', 'Keep what you love, drop what you don’t need.'],
              [Palette, 'Your colours', 'White, pink, red, purple — or your own palette.'],
              [Sparkles, 'Your own design', 'Share a photo or idea and we’ll build around it.'],
            ].map(([Icon, t, d], i) => (
              <Reveal key={t} delay={i * 0.08} className="flex items-start gap-4 rounded-[22px] border border-border bg-white p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary-dark"><Icon className="h-5 w-5" /></span>
                <div>
                  <h3 className="text-xl">{t}</h3>
                  <p className="mt-1 text-sm text-text-light">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand image="/images/gallery/rec-divya-01.webp" />
      <Lightbox items={flyers} index={open} onClose={() => setOpen(null)} onChange={setOpen} />
    </>
  )
}
