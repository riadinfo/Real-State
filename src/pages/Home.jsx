import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { properties, neighborhoods, testimonials } from '../data/properties.js'
import { agents } from '../data/agents.js'
import { PropertyCard } from '../components/PropertyCard.jsx'
import { SearchPanel } from '../components/SearchPanel.jsx'
import { Container, Reveal, SectionLabel } from '../components/Reveal.jsx'

const featured = properties.filter((item) => item.featured)
const areas = [
  'Gulshan',
  'Banani',
  'Baridhara',
  'Dhanmondi',
  'Uttara',
  'Bashundhara',
  'Purbachal',
  'Lalmatia',
  'Niketan',
  'Mirpur DOHS',
]

export default function Home() {
  return (
    <div>
      <section className="relative isolate min-h-[100svh] overflow-hidden bg-navy">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2200&q=80"
          alt="Luxury residence interior"
          className="hero-kenburns absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-navy/55" />
        <div className="absolute inset-0 bg-linear-to-t from-navy via-navy/20 to-navy/30" />

        <Container className="relative flex min-h-[100svh] flex-col justify-end pb-16 pt-32">
          <p className="text-[11px] tracking-[0.35em] text-gold uppercase">
            Dhaka brokerage · Est. 2014
          </p>
          <h1 className="font-display mt-5 max-w-4xl text-5xl leading-[1.05] text-white sm:text-7xl">
            Find your place in Dhaka.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-white/75 sm:text-lg">
            Gulshan apartments, Dhanmondi lake flats, Banani penthouses, and family houses in
            Uttara and Purbachal — selected the way you would choose a home, not a listing.
          </p>
          <div className="mt-10 max-w-4xl">
            <SearchPanel />
          </div>
        </Container>
      </section>

      <div className="overflow-hidden border-y border-sand bg-cream py-4">
        <div className="marquee-track flex w-max gap-12 whitespace-nowrap text-[11px] tracking-[0.28em] text-mute uppercase">
          {[...areas, ...areas].map((city, index) => (
            <span key={`${city}-${index}`} className="flex items-center gap-12">
              {city}
              <span className="text-gold">●</span>
            </span>
          ))}
        </div>
      </div>

      <section className="py-24">
        <Container>
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <SectionLabel>Featured collection</SectionLabel>
                <h2 className="font-display text-4xl text-navy sm:text-5xl">Homes across Dhaka</h2>
              </div>
              <Link
                to="/properties"
                className="inline-flex items-center gap-2 text-sm tracking-wide text-navy"
              >
                View all homes <ArrowUpRight size={16} />
              </Link>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
            {featured.map((property, index) => (
              <Reveal key={property.id} delay={index * 80}>
                <PropertyCard property={property} variant="featured" />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-navy py-24 text-cream">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80"
              alt="Sunlit living room"
              className="h-[520px] w-full object-cover"
            />
          </Reveal>
          <Reveal delay={120}>
            <SectionLabel light>The studio</SectionLabel>
            <h2 className="font-display text-4xl leading-tight sm:text-5xl">
              Fewer listings. Better floors. A quieter way to buy in Dhaka.
            </h2>
            <p className="mt-6 max-w-lg text-cream/70 leading-7">
              Aurelia is a private studio in Gulshan. We represent a short book of apartments,
              duplexes, and houses — and an even smaller number of clients — so every search has
              space, taste, and time.
            </p>
            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-white/10 pt-8">
              {[
                ['12 yrs', 'In Dhaka'],
                ['৳ 1,500 Cr', 'Closed volume'],
                ['94%', 'Repeat clients'],
              ].map(([stat, label]) => (
                <div key={label}>
                  <p className="font-display text-3xl text-gold">{stat}</p>
                  <p className="mt-1 text-xs tracking-wide text-cream/55 uppercase">{label}</p>
                </div>
              ))}
            </div>
            <Link
              to="/about"
              className="mt-10 inline-flex items-center gap-2 border border-gold px-5 py-3 text-[11px] tracking-[0.2em] text-gold uppercase"
            >
              Our story
            </Link>
          </Reveal>
        </Container>
      </section>

      <section className="py-24">
        <Container>
          <Reveal>
            <SectionLabel>Neighbourhoods</SectionLabel>
            <h2 className="font-display text-4xl text-navy sm:text-5xl">Neighbourhoods we know by road</h2>
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {neighborhoods.map((place, index) => (
              <Reveal key={place.name} delay={index * 70}>
                <Link to={`/properties?city=${encodeURIComponent(place.city)}`} className="group block">
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <img
                      src={place.image}
                      alt={place.name}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-navy/35" />
                    <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                      <p className="font-display text-2xl">{place.name}</p>
                      <p className="mt-1 text-xs tracking-wide text-white/75 uppercase">
                        {place.homes} homes · Dhaka
                      </p>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-sand bg-white py-24">
        <Container>
          <Reveal className="mx-auto max-w-2xl text-center">
            <SectionLabel>How we work</SectionLabel>
            <h2 className="font-display text-4xl text-navy">Three steps, no theatre</h2>
          </Reveal>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {[
              ['01', 'Discover', 'A conversation about area, light, schools, and how you actually live — not a form.'],
              ['02', 'Visit', 'Private viewings, off-market introductions, and a short list that already fits Dhaka.'],
              ['03', 'Close', 'Negotiation, papers, and a handover that feels considered to the last key.'],
            ].map(([num, title, copy], index) => (
              <Reveal key={num} delay={index * 90} className="border-t border-sand pt-6">
                <p className="text-sm text-gold">{num}</p>
                <h3 className="font-display mt-3 text-2xl text-navy">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-mute">{copy}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24">
        <Container>
          <Reveal>
            <SectionLabel>Advisors</SectionLabel>
            <div className="flex items-end justify-between gap-4">
              <h2 className="font-display text-4xl text-navy sm:text-5xl">People behind the keys</h2>
              <Link to="/agents" className="hidden items-center gap-2 text-sm sm:inline-flex">
                Meet the team <ArrowUpRight size={16} />
              </Link>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {agents.map((agent, index) => (
              <Reveal key={agent.id} delay={index * 70}>
                <Link to="/agents" className="group block">
                  <div className="overflow-hidden">
                    <img
                      src={agent.image}
                      alt={agent.name}
                      className="aspect-[3/4] w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-4 text-lg font-medium">{agent.name}</p>
                  <p className="text-sm text-mute">{agent.role}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-navy py-24 text-cream">
        <Container>
          <Reveal>
            <SectionLabel light>Client notes</SectionLabel>
            <h2 className="font-display max-w-xl text-4xl">What it feels like to work with us</h2>
          </Reveal>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {testimonials.map((item, index) => (
              <Reveal
                key={item.name}
                delay={index * 80}
                className="border border-white/10 bg-white/5 p-8"
              >
                <p className="font-display text-xl leading-relaxed text-cream/90">“{item.quote}”</p>
                <p className="mt-8 text-sm text-gold">{item.name}</p>
                <p className="text-xs tracking-wide text-cream/50 uppercase">{item.place}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden py-28">
        <img
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=80"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-navy/70" />
        <Container className="relative text-center text-white">
          <Reveal>
            <p className="text-[11px] tracking-[0.3em] text-gold uppercase">Invitation</p>
            <h2 className="font-display mx-auto mt-4 max-w-2xl text-4xl sm:text-6xl">
              Tell us the life you want. We will find the floor.
            </h2>
            <Link
              to="/contact"
              className="mt-10 inline-flex bg-gold px-8 py-4 text-[12px] tracking-[0.22em] text-navy uppercase"
            >
              Book a visit
            </Link>
          </Reveal>
        </Container>
      </section>
    </div>
  )
}
