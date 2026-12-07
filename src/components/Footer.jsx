import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import { business, whatsappLink } from '../config/business'
import { navLinks } from './Navbar'
import { services } from '../data/services'
import WhatsAppIcon from './WhatsAppIcon'
import { FacebookIcon, InstagramIcon, TikTokIcon } from './SocialIcons'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative bg-olive text-white/75">
      <div className="h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <img src="/images/logo.png" alt={business.name} className="h-28 w-auto" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed">
            Floral decorations and event styling for weddings, churches, receptions and every celebration in between.
          </p>
          <div className="mt-6 flex gap-3">
            {[
              [business.facebook, 'Facebook', FacebookIcon],
              [business.instagram, 'Instagram', InstagramIcon],
              [business.tiktok, 'TikTok', TikTokIcon],
              [whatsappLink(), 'WhatsApp', WhatsAppIcon],
            ].filter(([url]) => url).map(([url, label, Icon]) => (
              <a key={label} href={url} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}
                 className="rounded-full border border-white/20 p-2.5 transition-colors hover:border-primary-light hover:bg-primary-light hover:text-olive">
                <Icon />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.25em] text-primary-light">Explore</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {navLinks.map((l) => (
              <li key={l.to}><Link to={l.to} className="hover:text-white">{l.label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.25em] text-primary-light">Services</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {services.map((s) => (
              <li key={s.id}><Link to={`/services#${s.id}`} className="hover:text-white">{s.title}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.25em] text-primary-light">Get in touch</h3>
          <ul className="mt-5 space-y-4 text-sm">
            {business.phoneDisplay && (
              <li className="flex items-start gap-3"><Phone className="mt-0.5 h-4 w-4 text-primary-light" />
                <a href={`tel:+${business.whatsapp}`} className="hover:text-white">{business.phoneDisplay}</a></li>
            )}
            {business.email && (
              <li className="flex items-start gap-3"><Mail className="mt-0.5 h-4 w-4 text-primary-light" />
                <a href={`mailto:${business.email}`} className="hover:text-white">{business.email}</a></li>
            )}
            {business.location && (
              <li className="flex items-start gap-3"><MapPin className="mt-0.5 h-4 w-4 text-primary-light" />{business.location}</li>
            )}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="container-page py-6 text-center text-xs tracking-wide text-white/50">
          © {year} {business.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
