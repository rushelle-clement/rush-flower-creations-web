import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Check } from 'lucide-react'
import Seo from '../components/Seo'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import Button from '../components/Button'
import CtaBand from '../components/CtaBand'
import ThemeShowcase from '../components/ThemeShowcase'
import WhatsAppIcon from '../components/WhatsAppIcon'
import { services } from '../data/services'
import { business, whatsappLink } from '../config/business'

export default function Services() {
  const { hash } = useLocation()
  useEffect(() => {
    if (hash) setTimeout(() => document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 300)
  }, [hash])

  return (
    <>
      <Seo title="Services" description="Wedding, church, reception, engagement, homecoming and birthday decorations, plus bridal bouquets." />
      <PageHeader
        eyebrow="Our services"
        title={<>Décor for <em className="text-primary-light">every celebration</em></>}
        intro="Choose one service or combine several — every design is tailored to your event."
        image="/images/gallery/wedding-09.webp"
      />

      <nav aria-label="Jump to a service" className="sticky top-[72px] z-30 border-b border-border bg-background/90 backdrop-blur-md">
        <div className="container-page flex gap-2 overflow-x-auto py-3">
          {services.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="shrink-0 rounded-full border border-border bg-white px-4 py-2 text-sm text-olive transition-colors hover:border-primary hover:text-primary-dark">
              {s.title}
            </a>
          ))}
        </div>
      </nav>

      <div className="container-page space-y-24 py-24 md:space-y-36 md:py-32">
        {services.map((s, i) => (
          <section key={s.id} id={s.id} className="grid scroll-mt-40 items-center gap-10 lg:grid-cols-2 lg:gap-20">
            <Reveal className={`relative ${i % 2 ? 'lg:order-2' : ''}`}>
              <img src={s.image} alt={s.title} loading="lazy" className="arch aspect-[4/5] w-full object-cover md:aspect-[5/5]" />
              <span className="absolute -top-6 left-6 font-display text-8xl text-primary/25 italic select-none md:text-9xl">0{i + 1}</span>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="eyebrow">Service 0{i + 1}</p>
              <h2 className="mt-4 text-4xl md:text-5xl">{s.title}</h2>
              <p className="mt-6 text-lg leading-relaxed text-text-light">{s.description}</p>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {s.includes.map((inc) => (
                  <li key={inc} className="flex items-center gap-3 rounded-full border border-border bg-white px-4 py-3 text-sm">
                    <Check className="h-4 w-4 shrink-0 text-primary" /> {inc}
                  </li>
                ))}
              </ul>
              <Button href={whatsappLink(`Hello ${business.name}, I'd like to know more about your ${s.title.toLowerCase()}.\n\nEvent date:\nVenue:\n`)} className="mt-10">
                <WhatsAppIcon className="h-4 w-4" /> Ask about this
              </Button>
            </Reveal>
          </section>
        ))}
      </div>

      <div className="bg-sage/50"><ThemeShowcase /></div>
      <CtaBand image="/images/gallery/tropical-08.webp" />
    </>
  )
}
