import { Mail, MapPin, Phone } from 'lucide-react'
import Seo from '../components/Seo'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import Faq from '../components/Faq'
import WhatsAppIcon from '../components/WhatsAppIcon'
import { FacebookIcon, InstagramIcon, TikTokIcon } from '../components/SocialIcons'
import { business, whatsappLink } from '../config/business'

export default function Contact() {
  return (
    <>
      <Seo title="Contact" description="Get in touch with Rush Flower Creations for a quotation on wedding, church and event decorations." />
      <PageHeader
        eyebrow="Contact"
        title={<>Let’s plan your <em className="text-primary-light">celebration</em></>}
        intro="Tell us about your event and we’ll get back to you with ideas and a quotation."
        image="/images/gallery/engagement-01.webp"
      />

      <section className="container-page grid gap-12 py-24 md:py-32 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <Reveal className="space-y-5 self-center">
          <div className="pb-3">
            <p className="eyebrow">Get in touch</p>
            <h2 className="mt-4 text-4xl leading-tight md:text-5xl">We’d love to hear <em className="text-primary-dark">from you</em></h2>
            <p className="mt-4 text-lg leading-relaxed text-text-light">Send us your event date, venue and the look you have in mind — WhatsApp is the quickest way to reach us.</p>
          </div>
          <a href={whatsappLink(`Hello ${business.name}, I'd like to enquire about decorations for my event.`)} target="_blank" rel="noopener noreferrer"
             className="group flex items-center gap-5 rounded-[26px] bg-olive p-7 text-white transition hover:bg-olive/95">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366]"><WhatsAppIcon className="h-6 w-6" /></span>
            <span>
              <span className="block text-xs tracking-[0.2em] text-primary-light uppercase">Fastest reply</span>
              <span className="mt-1 block font-display text-2xl">Chat on WhatsApp</span>
            </span>
          </a>
          <ul className="divide-y divide-border rounded-[26px] border border-border bg-white">
            {business.phoneDisplay && (
              <li className="flex items-center gap-4 p-6"><Phone className="h-5 w-5 text-primary" />
                <div><p className="text-xs tracking-widest text-text-light uppercase">Phone</p>
                  <a href={`tel:+${business.whatsapp}`} className="text-lg text-olive hover:text-primary-dark">{business.phoneDisplay}</a></div></li>
            )}
            {business.email && (
              <li className="flex items-center gap-4 p-6"><Mail className="h-5 w-5 text-primary" />
                <div><p className="text-xs tracking-widest text-text-light uppercase">Email</p>
                  <a href={`mailto:${business.email}`} className="text-lg text-olive hover:text-primary-dark">{business.email}</a></div></li>
            )}
            {business.location && (
              <li className="flex items-center gap-4 p-6"><MapPin className="h-5 w-5 text-primary" />
                <div><p className="text-xs tracking-widest text-text-light uppercase">Based in</p><p className="text-lg text-olive">{business.location}</p></div></li>
            )}
          </ul>
          {(business.facebook || business.instagram || business.tiktok) && (
            <div>
              <p className="mb-3 text-xs tracking-widest text-text-light uppercase">Follow our work</p>
              <div className="flex flex-wrap gap-3">
                {[
                  [business.facebook, 'Facebook', FacebookIcon],
                  [business.instagram, 'Instagram', InstagramIcon],
                  [business.tiktok, 'TikTok', TikTokIcon],
                ].filter(([url]) => url).map(([url, label, Icon]) => (
                  <a key={label} href={url} target="_blank" rel="noopener noreferrer"
                     className="flex items-center gap-2 rounded-full border border-border bg-white px-5 py-3 text-sm text-olive transition-colors hover:border-primary hover:bg-primary hover:text-white">
                    <Icon className="h-4 w-4" /> {label}
                  </a>
                ))}
              </div>
            </div>
          )}
        </Reveal>

        <Reveal delay={0.1} className="relative">
          <img src="/images/gallery/wedding-aisle.webp" alt="Church aisle lined with white flowers and candles along a red carpet" loading="lazy" className="arch h-full max-h-[640px] min-h-[420px] w-full object-cover" />
          <div className="arch pointer-events-none absolute -inset-3 hidden border border-primary/40 lg:block" />
        </Reveal>
      </section>

      <section className="bg-sage/60 py-24 md:py-32">
        <div className="container-page max-w-3xl">
          <SectionHeading eyebrow="Good to know" title={<>Frequently asked <em className="text-primary-dark">questions</em></>} />
          <Reveal><Faq /></Reveal>
        </div>
      </section>
    </>
  )
}
