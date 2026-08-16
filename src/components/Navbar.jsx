import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Heart, Menu, X } from 'lucide-react'
import { useFavorites } from '../context/FavoritesContext.jsx'
import { Container } from './Reveal.jsx'

const links = [
  { to: '/', label: 'Home' },
  { to: '/properties', label: 'Residences' },
  { to: '/about', label: 'About' },
  { to: '/agents', label: 'Advisors' },
  { to: '/contact', label: 'Contact' },
]

export function Navbar() {
  const location = useLocation()
  const { ids } = useFavorites()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const isHome = location.pathname === '/'
  const inverted = isHome && !scrolled

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition duration-300 ${
        inverted ? 'bg-transparent' : 'border-b border-sand/80 bg-cream/90 backdrop-blur-md'
      }`}
    >
      <Container className="flex h-20 items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <span
            className={`grid h-9 w-9 place-items-center border ${
              inverted ? 'border-gold text-gold' : 'border-navy text-navy'
            }`}
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M4 16 12 6l8 10" />
              <path d="M7 16h10v4H7z" />
            </svg>
          </span>
          <span className={`text-sm font-medium tracking-[0.32em] uppercase ${inverted ? 'text-white' : 'text-navy'}`}>
            Aurelia
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `text-[12px] tracking-[0.18em] uppercase transition ${
                  inverted ? 'text-white/80 hover:text-white' : 'text-mute hover:text-navy'
                } ${isActive ? (inverted ? 'text-gold-soft' : 'text-navy') : ''}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/favorites"
            className={`relative grid h-10 w-10 place-items-center ${inverted ? 'text-white' : 'text-navy'}`}
            aria-label="Saved homes"
          >
            <Heart size={18} />
            {ids.length > 0 ? (
              <span className="absolute top-1 right-1 grid h-4 min-w-4 place-items-center rounded-full bg-gold px-1 text-[10px] text-navy">
                {ids.length}
              </span>
            ) : null}
          </Link>
          <Link
            to="/contact"
            className={`hidden px-4 py-2 text-[11px] tracking-[0.2em] uppercase sm:inline-flex ${
              inverted ? 'bg-gold text-navy' : 'bg-navy text-cream'
            }`}
          >
            Book a visit
          </Link>
          <button
            type="button"
            className={`grid h-10 w-10 place-items-center lg:hidden ${inverted ? 'text-white' : 'text-navy'}`}
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>
        </div>
      </Container>

      {open ? (
        <div className="fixed inset-0 z-50 bg-navy text-cream lg:hidden">
          <Container className="flex h-20 items-center justify-between">
            <span className="text-sm tracking-[0.32em] uppercase">Aurelia</span>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close menu">
              <X />
            </button>
          </Container>
          <nav className="flex flex-col gap-6 px-8 pt-10">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className="font-display text-4xl"
              >
                {link.label}
              </NavLink>
            ))}
            <Link to="/favorites" className="font-display text-4xl">
              Saved
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
