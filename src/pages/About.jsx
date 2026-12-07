import { Flower2, Heart, Palette, Sparkles } from 'lucide-react'
import Seo from '../components/Seo'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import CtaBand from '../components/CtaBand'
import { business } from '../config/business'

const values = [
  { icon: Palette, title: 'Designed around you', text: 'Every setup starts with your colours, theme and venue — no two events look the same.' },
  { icon: Flower2, title: 'Detail in every stem', text: 'From grand entrance arches to the smallest buttonhole, each piece is arranged with care.' },
  { icon: Heart, title: 'Personal & friendly', text: 'You talk to us directly, from the first message to the moment everything is in place.' },
  { icon: Sparkles, title: 'Every kind of venue', text: 'Churches, hotels, halls, gardens and homes — we adapt our designs to the space.' },
]

export default function About() {
  return (
    <>
      <Seo title="About" description={`About ${business.name} — floral decorations and event styling based in ${business.location}.`} />
      <PageHeader
        eyebrow="About us"
        title={<>The story behind <em className="text-primary-light">the flowers</em></>}
        intro="A floral decoration studio creating beautiful spaces for weddings, churches and celebrations."
        image="/images/gallery/engagement-03.webp"
      />

      <section className="container-page grid items-center gap-14 py-24 md:py-32 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative">
          <img src="/images/gallery/wedding-04.webp" alt="Floral archway leading into a church" className="arch aspect-[4/5] w-full object-cover" />
          <div className="arch pointer-events-none absolute -inset-3 border border-primary/40" />
          <img src="/images/gallery/bouquet-03.webp" alt="Garden rose bouquet" loading="lazy" className="absolute -right-4 -bottom-8 hidden aspect-square w-44 rounded-[22px] border-[6px] border-background object-cover shadow-xl sm:block md:w-56" />
        </Reveal>
        <div>
          <SectionHeading align="left" eyebrow="Who we are" title={<>Flowers with <em className="text-primary-dark">heart</em></>} />
          <Reveal delay={0.1} className="-mt-6 space-y-5 text-lg leading-relaxed text-text-light">
            <p>
              {business.name} is based in {business.location}. We design and set up floral décor for weddings, church
              services, receptions, engagements, homecomings, birthdays and special events.
            </p>
            <p>
              Our style leans towards elegant, romantic and botanical — lush greenery, soft whites and creams, and colour where
              you want it. But the best designs come from listening, so every project starts with your ideas.
            </p>
            <p>
              We handle the details — planning, arranging, delivering and setting up — so that on the day you can simply enjoy it.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-sage/60 py-24 md:py-32">
        <div className="container-page">
          <SectionHeading eyebrow="Our approach" title={<>What you can <em className="text-primary-dark">expect</em></>} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.08} className="rounded-[26px] border border-border bg-white p-8">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary-dark"><Icon className="h-5 w-5" /></span>
                <h3 className="mt-6 text-xl">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-text-light">{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-24">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
          {['wedding-07', 'reception-01', 'engagement-07', 'event-03'].map((f, i) => (
            <Reveal key={f} delay={i * 0.08}>
              <img src={`/images/gallery/${f}.webp`} alt="" loading="lazy" className={`aspect-[3/4] w-full object-cover ${i % 2 ? 'rounded-[22px] md:mt-12' : 'arch'}`} />
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand image="/images/gallery/wedding-02.webp" />
    </>
  )
}
