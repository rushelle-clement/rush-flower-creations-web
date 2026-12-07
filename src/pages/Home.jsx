import { Link } from 'react-router-dom'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Flower2, MessageCircle, Palette, Sparkles } from 'lucide-react'
import Seo from '../components/Seo'
import Button from '../components/Button'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import Ornament from '../components/Ornament'
import CtaBand from '../components/CtaBand'
import Petals from '../components/Petals'
import PhotoRibbon from '../components/PhotoRibbon'
import CornerLeaves from '../components/CornerLeaves'
import ThemeShowcase from '../components/ThemeShowcase'
import WhatsAppIcon from '../components/WhatsAppIcon'
import { services } from '../data/services'
import { gallery } from '../data/gallery'
import { business, whatsappLink } from '../config/business'

const ease = [0.22, 1, 0.36, 1]

function Hero() {
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 600], [0, reduce ? 0 : -60])
  const y2 = useTransform(scrollY, [0, 600], [0, reduce ? 0 : 40])
  const fade = (d) => (reduce ? {} : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 1, delay: d, ease } })

  return (
    <section className="grain relative overflow-hidden pt-32 pb-20 md:pt-40 lg:pb-28">
      {/* soft background shapes */}
      <div className="pointer-events-none absolute -top-40 -right-40 h-[520px] w-[520px] rounded-full bg-primary-light/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[420px] w-[420px] rounded-full bg-sage blur-3xl" />
      <Petals />

      <div className="container-page relative grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div className="text-center lg:text-left">
          <motion.p {...fade(0.1)} className="eyebrow inline-flex items-center gap-2">
            <Flower2 className="hidden h-4 w-4 sm:block" /> Floral decorations · Event styling
          </motion.p>
          <motion.h1 {...fade(0.2)} className="mt-6 text-[2.9rem] leading-[1.02] sm:text-6xl lg:text-[5.4rem]">
            Flowers that turn your day into a <em className="gold-text pr-2 font-normal">memory</em>
          </motion.h1>
          <motion.p {...fade(0.35)} className="mx-auto mt-7 max-w-lg text-lg leading-relaxed text-text-light lg:mx-0">
            Wedding arches, church aisles, reception tables and bridal bouquets — designed around your colours, your venue and your story.
          </motion.p>
          <motion.div {...fade(0.5)} className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <Button href={whatsappLink(`Hello ${business.name}, I'd like a quotation for my event.\n\nEvent type:\nDate:\nVenue:\n`)}>
              <WhatsAppIcon className="h-4 w-4" /> Request a quotation
            </Button>
            <Button to="/gallery" variant="outline">See our work <ArrowRight className="h-4 w-4" /></Button>
          </motion.div>
          <motion.dl {...fade(0.65)} className="mx-auto mt-14 grid max-w-md grid-cols-3 divide-x divide-border border-y border-border py-5 lg:mx-0">
            {[['Weddings', '& church'], ['Receptions', '& hotels'], ['Bouquets', '& more']].map(([a, b]) => (
              <div key={a} className="px-2 text-center">
                <dt className="font-display text-lg text-olive">{a}</dt>
                <dd className="text-xs tracking-wide text-text-light">{b}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Arched photo composition */}
        <div className="relative mx-auto h-[520px] w-full max-w-[520px] sm:h-[600px]">
          <motion.div style={{ y: y1 }} className="absolute top-0 right-0 h-[88%] w-[72%]">
            <motion.div
              initial={reduce ? false : { clipPath: 'inset(100% 0 0 0)' }}
              animate={{ clipPath: 'inset(0% 0 0 0)' }}
              transition={{ duration: 1.4, ease, delay: 0.2 }}
              className="arch h-full w-full overflow-hidden shadow-[0_40px_80px_-40px_rgba(63,66,40,.6)]"
            >
              <img src="/images/gallery/wedding-01.webp" alt="White floral arch at a church entrance" className="h-full w-full object-cover" fetchpriority="high" />
            </motion.div>
            <div className="arch pointer-events-none absolute -inset-3 border border-primary/50" />
          </motion.div>

          <motion.div
            style={{ y: y2 }}
            initial={reduce ? false : { opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease, delay: 0.7 }}
            className="absolute bottom-0 left-0 h-[46%] w-[46%] overflow-hidden rounded-[24px] border-[6px] border-background shadow-[0_30px_60px_-30px_rgba(63,66,40,.7)]"
          >
            <img src="/images/gallery/bouquet-02.webp" alt="White bridal bouquet" className="h-full w-full object-cover" />
          </motion.div>

          {/* rotating badge */}
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 1.1, ease }}
            className="animate-float absolute top-[8%] left-[4%] h-28 w-28 sm:h-32 sm:w-32"
          >
            <div className="relative h-full w-full rounded-full bg-background/90 shadow-lg backdrop-blur">
              <svg viewBox="0 0 100 100" className={`h-full w-full text-primary-dark ${reduce ? '' : 'animate-[spin_22s_linear_infinite]'}`} aria-hidden="true">
                <defs><path id="circle" d="M50 50m-37 0a37 37 0 1 1 74 0a37 37 0 1 1-74 0" /></defs>
                <text fontSize="9.2" letterSpacing="2.4" fill="currentColor" style={{ textTransform: 'uppercase' }}>
                  <textPath href="#circle">Handcrafted · Floral · Styling ·</textPath>
                </text>
              </svg>
              <Flower2 className="absolute inset-0 m-auto h-7 w-7 text-primary" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function Marquee() {
  const words = ['Wedding arches', 'Church aisles', 'Reception tables', 'Bridal bouquets', 'Homecomings', 'Engagements', 'Birthdays', 'Floral backdrops']
  const row = [...words, ...words]
  return (
    <div className="overflow-hidden border-y border-border bg-white/60 py-5" aria-hidden="true">
      <div className="animate-marquee flex w-max gap-10 whitespace-nowrap">
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-2xl text-olive/80 italic md:text-3xl">
            {w} <Sparkles className="h-4 w-4 text-primary" />
          </span>
        ))}
      </div>
    </div>
  )
}

function ServicesPreview() {
  return (
    <section className="container-page py-24 md:py-32">
      <SectionHeading eyebrow="What we do" title={<>Decorations for every <em className="text-primary-dark">occasion</em></>}>
        From the church door to the last dance, we style the spaces that hold your most important moments.
      </SectionHeading>
      <div className="flex flex-wrap justify-center gap-x-6 gap-y-12">
        {services.map((s, i) => (
          <Reveal key={s.id} delay={(i % 3) * 0.1} className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]">
            <Link to={`/services#${s.id}`} className="group block">
              <div className="arch relative aspect-[4/5] overflow-hidden bg-sage">
                <img src={s.image} alt={s.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-olive/70 via-olive/0 to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
                <span className="absolute right-5 bottom-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-olive transition-all duration-500 group-hover:rotate-45 group-hover:bg-primary group-hover:text-white">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </div>
              <h3 className="mt-6 text-2xl transition-colors group-hover:text-primary-dark">{s.title}</h3>
              <p className="mt-2 text-text-light">{s.short}</p>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function AboutPreview() {
  return (
    <section className="relative overflow-hidden bg-sage/60 py-24 md:py-32">
      <CornerLeaves className="-top-6 -right-6 rotate-90" />
      <CornerLeaves className="-bottom-8 -left-8" />
      <div className="container-page relative grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative order-2 grid grid-cols-2 gap-4 lg:order-1">
          <img src="/images/gallery/engagement-01.webp" alt="Engagement backdrop with greenery and pink florals" loading="lazy" className="arch aspect-[3/4] w-full object-cover" />
          <div className="flex flex-col gap-4 pt-14">
            <img src="/images/gallery/reception-07.webp" alt="White and green table centrepiece" loading="lazy" className="aspect-square w-full rounded-[22px] object-cover" />
            <img src="/images/gallery/wedding-aisle.webp" alt="Church aisle lined with white flowers and candles along a red carpet" loading="lazy" className="aspect-square w-full rounded-[22px] object-cover" />
          </div>
        </Reveal>
        <div className="order-1 lg:order-2">
          <SectionHeading align="left" eyebrow="About us" title={<>Styled with care, <em className="text-primary-dark">arranged by hand</em></>} />
          <Reveal delay={0.1}>
            <p className="-mt-6 text-lg leading-relaxed text-text-light">
              {business.name} is a floral decoration studio based in {business.location.split(',')[0]}. We work closely with couples,
              families, churches and venues to create décor that feels personal — whether it’s a grand church wedding, an intimate
              homecoming or a child’s first birthday.
            </p>
            <ul className="mt-8 grid gap-5 sm:grid-cols-3">
              {[
                [Palette, 'Your colours', 'Designs built around your theme and palette.'],
                [MessageCircle, 'Easy to reach', 'Talk to us directly on WhatsApp.'],
                [Flower2, 'Every detail', 'From entrance to centrepiece to bouquet.'],
              ].map(([Icon, t, d]) => (
                <li key={t}>
                  <Icon className="h-6 w-6 text-primary" />
                  <p className="mt-3 font-display text-lg text-olive">{t}</p>
                  <p className="mt-1 text-sm text-text-light">{d}</p>
                </li>
              ))}
            </ul>
            <Button to="/about" variant="outline" className="mt-10">Our story <ArrowRight className="h-4 w-4" /></Button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function SelectedWork() {
  const featured = gallery.filter((g) => g.featured).slice(0, 7)
  const spans = ['md:col-span-2 md:row-span-2', '', '', 'md:row-span-2', '', 'md:col-span-2', '']
  return (
    <section className="container-page py-24 md:py-32">
      <div className="mb-12 flex flex-col items-center justify-between gap-6 text-center md:flex-row md:items-end md:text-left">
        <div>
          <p className="eyebrow">Selected work</p>
          <h2 className="mt-4 text-4xl md:text-5xl">Moments we’ve <em className="text-primary-dark">dressed in flowers</em></h2>
          <Ornament className="mx-auto mt-5 md:mx-0" />
        </div>
        <Button to="/gallery" variant="outline">View full gallery <ArrowRight className="h-4 w-4" /></Button>
      </div>
      <div className="grid auto-rows-[200px] grid-cols-2 gap-3 md:auto-rows-[230px] md:grid-cols-4 md:gap-5">
        {featured.map((g, i) => (
          <Reveal key={g.src} delay={(i % 4) * 0.08} className={`group relative overflow-hidden rounded-[22px] bg-sage ${spans[i] ?? ''}`}>
            <img src={g.src} alt={g.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-olive/70 to-transparent p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              <p className="text-sm text-white">{g.alt}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Process() {
  const steps = [
    ['Enquire', 'Send us your date, venue and the look you have in mind — WhatsApp is quickest.'],
    ['Plan', 'We talk through colours, flowers and the areas you’d like decorated.'],
    ['Quote', 'You receive a clear quotation tailored to your event.'],
    ['Celebrate', 'We set everything up on the day so you can enjoy every moment.'],
  ]
  return (
    <section className="relative overflow-hidden bg-olive py-24 text-white md:py-32">
      <img src="/images/gallery/wedding-09.webp" alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-15" />
      <div className="container-page relative">
        <SectionHeading light eyebrow="How it works" title={<>Simple from <em className="text-primary-light">first message</em> to final petal</>} />
        <ol className="grid gap-10 md:grid-cols-4 md:gap-6">
          {steps.map(([t, d], i) => (
            <Reveal as="li" key={t} delay={i * 0.12} className="relative text-center md:text-left">
              <span className="font-display text-6xl text-primary-light/80 italic">0{i + 1}</span>
              <div className="my-5 h-px w-16 bg-primary-light/50 max-md:mx-auto" />
              <h3 className="text-2xl text-white">{t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/70">{d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Seo description="Rush Flower Creations designs elegant floral decorations for weddings, churches, receptions, homecomings, birthdays and celebrations in Sri Lanka." />
      <Hero />
      <Marquee />
      <ServicesPreview />
      <ThemeShowcase />
      <AboutPreview />
      <SelectedWork />
      <PhotoRibbon />
      <Process />
      <CtaBand />
    </>
  )
}
