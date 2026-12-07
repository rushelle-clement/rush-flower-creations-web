import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { themes } from '../data/themes'

// "Weddings in every theme" — one large featured theme plus smaller theme tiles.
export default function ThemeShowcase() {
  const featured = themes.find((t) => t.featured)
  const others = themes.filter((t) => !t.featured)
  return (
    <section className="container-page py-24 md:py-32">
      <SectionHeading eyebrow="Wedding themes" title={<>Weddings in <em className="text-primary-dark">every theme</em></>}>
        From all-white elegance to bold tropical colour — tell us your theme and we’ll bring it to life.
      </SectionHeading>

      <div className="grid gap-4 md:gap-5 lg:grid-cols-4 lg:grid-rows-2">
        {featured && (
          <Reveal className="lg:col-span-2 lg:row-span-2">
            <Link to="/gallery" state={{ category: featured.category }} className="group relative flex h-full min-h-[520px] flex-col justify-end overflow-hidden rounded-[30px] bg-olive p-7 text-white md:p-9">
              <img src={featured.image} alt={`${featured.name} themed wedding décor`} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2b1d0e]/90 via-[#2b1d0e]/35 to-transparent" />
              <div className="relative">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#E8743B] px-3 py-1 text-xs font-medium tracking-wide">Featured theme</span>
                <h3 className="mt-4 text-4xl text-white md:text-5xl">{featured.name} <em className="text-[#F6B26B]">weddings</em></h3>
                <p className="mt-3 max-w-md text-white/85">{featured.text}</p>
                <div className="mt-6 flex items-end justify-between gap-4">
                  <div className="flex -space-x-3">
                    {featured.thumbs?.map((t) => (
                      <img key={t} src={t} alt="" loading="lazy" className="h-16 w-16 rounded-full border-2 border-white object-cover md:h-20 md:w-20" />
                    ))}
                  </div>
                  <span className="flex items-center gap-2 text-sm font-medium">
                    View tropical work
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-olive transition-transform duration-500 group-hover:rotate-45"><ArrowUpRight className="h-5 w-5" /></span>
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>
        )}

        {others.map((t, i) => (
          <Reveal key={t.id} delay={(i % 2) * 0.08}>
            <Link to="/gallery" state={{ category: t.category }} className="group relative flex h-64 flex-col justify-end overflow-hidden rounded-[24px] p-5 text-white">
              <img src={t.image} alt={`${t.name} themed décor`} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-olive/95 via-olive/45 to-olive/5" />
              <div className="relative">
                <h3 className="text-2xl text-white">{t.name}</h3>
                <p className="mt-1 text-sm text-white/80">{t.text}</p>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
