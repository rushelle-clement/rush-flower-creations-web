import { ArrowRight } from 'lucide-react'
import Button from './Button'
import Reveal from './Reveal'
import WhatsAppIcon from './WhatsAppIcon'
import { business, whatsappLink } from '../config/business'

export default function CtaBand({ image = '/images/gallery/reception-03.webp' }) {
  return (
    <section className="container-page py-20 md:py-28">
      <Reveal className="relative isolate overflow-hidden rounded-[36px] bg-olive px-6 py-20 text-center md:px-16 md:py-28">
        <img src={image} alt="" loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-40" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-olive/90 via-olive/70 to-olive/40" />
        <p className="eyebrow text-primary-light">Let’s create something beautiful</p>
        <h2 className="mx-auto mt-4 max-w-2xl text-4xl leading-tight text-white md:text-6xl">
          Planning a wedding or celebration?
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-white/75">
          Tell us your date, venue and colours — we’ll get back to you with ideas and a quotation.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href={whatsappLink(`Hello ${business.name}, I'd like a quotation for my event.\n\nEvent type:\nDate:\nVenue:\n`)} variant="primary">
            <WhatsAppIcon className="h-4 w-4" /> Enquire on WhatsApp
          </Button>
          <Button to="/gallery" variant="ghostLight">View our work <ArrowRight className="h-4 w-4" /></Button>
        </div>
      </Reveal>
    </section>
  )
}
