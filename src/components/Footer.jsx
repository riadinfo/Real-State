import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Container } from './Reveal.jsx'

export function Footer() {
  return (
    <footer className="bg-navy text-cream">
      <Container className="grid gap-12 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="text-sm tracking-[0.32em] uppercase">Aurelia Dhaka</p>
          <p className="font-display mt-4 max-w-md text-3xl leading-snug text-cream">
            Homes across Dhaka, chosen with care.
          </p>
          <Link
            to="/contact"
            className="mt-6 inline-flex items-center gap-2 text-sm text-gold"
          >
            Begin a private search <ArrowUpRight size={16} />
          </Link>
        </div>

        <div>
          <p className="text-[11px] tracking-[0.2em] text-gold uppercase">Visit</p>
          <p className="mt-4 text-sm leading-7 text-cream/75">
            Plot 12, Road 53, Gulshan 2
            <br />
            Dhaka 1212, Bangladesh
            <br />
            +880 1711-220100
          </p>
        </div>

        <div>
          <p className="text-[11px] tracking-[0.2em] text-gold uppercase">Explore</p>
          <div className="mt-4 flex flex-col gap-2 text-sm text-cream/75">
            <Link to="/properties">Residences</Link>
            <Link to="/agents">Advisors</Link>
            <Link to="/about">Our studio</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>
      </Container>
      <Container className="flex flex-col gap-3 border-t border-white/10 py-6 text-xs text-cream/50 sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} Aurelia Dhaka. All rights reserved.</p>
        <p>Gulshan · Banani · Dhanmondi · Uttara</p>
      </Container>
    </footer>
  )
}
