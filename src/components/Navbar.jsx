import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { business, whatsappLink } from '../config/business'
import WhatsAppIcon from './WhatsAppIcon'

export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/packages', label: 'Packages' },
  { to: '/wedding-services', label: 'Wedding Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : '' }, [open])

  // Inner pages start with a dark banner, so the bar uses light text until you scroll.
  const onDark = pathname !== '/' && !scrolled && !open
  const linkBase = 'relative py-1 text-[13px] font-medium uppercase tracking-[0.16em] transition-colors'

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open ? 'bg-background/90 shadow-[0_1px_0_var(--color-border)] backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav className="container-page flex items-center justify-between py-3" aria-label="Main">
        <Link to="/" className="flex items-center gap-3" aria-label={`${business.name} home`}>
          <img
            src="/images/logo.png"
            alt={business.name}
            className={`w-auto transition-all duration-500 ${scrolled ? 'h-12' : 'h-16 md:h-20'} ${onDark ? 'drop-shadow-[0_2px_8px_rgba(0,0,0,.35)]' : ''}`}
          />
        </Link>

        <ul className="hidden items-center gap-6 lg:flex xl:gap-8">
          {navLinks.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  `${linkBase} ${onDark ? 'text-white/85 hover:text-white' : 'text-olive/80 hover:text-primary-dark'} ${
                    isActive ? `${onDark ? '!text-white' : '!text-primary-dark'} after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:bg-current` : ''
                  }`
                }
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <a
          href={whatsappLink(`Hello ${business.name}, I'd like to enquire about decorations for my event.`)}
          target="_blank"
          rel="noopener noreferrer"
          className={`hidden items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all lg:inline-flex ${
            onDark ? 'border border-white/50 text-white hover:bg-white hover:text-olive' : 'bg-primary text-white hover:bg-primary-dark'
          }`}
        >
          <WhatsAppIcon className="h-4 w-4" /> Enquire
        </a>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className={`rounded-full p-2.5 lg:hidden ${onDark ? 'text-white' : 'text-olive'}`}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100dvh' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden bg-background lg:hidden"
          >
            <ul className="container-page flex flex-col gap-1 pt-6">
              {navLinks.map((l, i) => (
                <motion.li key={l.to} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i + 0.1 }}>
                  <NavLink
                    to={l.to}
                    end={l.to === '/'}
                    className={({ isActive }) =>
                      `block border-b border-border py-4 font-display text-3xl ${isActive ? 'text-primary-dark italic' : 'text-olive'}`
                    }
                  >
                    {l.label}
                  </NavLink>
                </motion.li>
              ))}
            </ul>
            <div className="container-page mt-8">
              <a
                href={whatsappLink(`Hello ${business.name}, I'd like to enquire about decorations for my event.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-full bg-primary py-4 text-white"
              >
                <WhatsAppIcon /> Chat on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
