import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { Bath, BedDouble, Heart, MapPin, Maximize } from 'lucide-react'
import {
  formatPrice,
  getPropertyBySlug,
  getSimilarProperties,
} from '../data/properties.js'
import { agents } from '../data/agents.js'
import { useFavorites } from '../context/FavoritesContext.jsx'
import { PropertyCard } from '../components/PropertyCard.jsx'
import { Container, Reveal, SectionLabel } from '../components/Reveal.jsx'

export default function PropertyDetail() {
  const { slug } = useParams()
  const property = getPropertyBySlug(slug)
  const { isSaved, toggle } = useFavorites()
  const [active, setActive] = useState(0)
  const [sent, setSent] = useState(false)

  if (!property) return <Navigate to="/properties" replace />

  const agent = agents.find((item) => item.id === property.agentId)
  const similar = getSimilarProperties(property)
  const saved = isSaved(property.id)

  function onInquire(event) {
    event.preventDefault()
    setSent(true)
  }

  return (
    <div className="pt-28 pb-24">
      <Container>
        <p className="text-xs tracking-[0.2em] text-mute uppercase">
          <Link to="/properties" className="hover:text-navy">
            Residences
          </Link>
          <span className="mx-2">/</span>
          {property.city}
        </p>

        <div className="mt-4 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h1 className="font-display text-4xl text-navy sm:text-6xl">{property.title}</h1>
            <p className="mt-3 flex items-center gap-2 text-mute">
              <MapPin size={16} className="text-gold" />
              {property.location}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <p className="font-display text-3xl text-navy">
              {formatPrice(property.price, property.status)}
            </p>
            <button
              type="button"
              onClick={() => toggle(property.id)}
              className="grid h-11 w-11 place-items-center border border-sand"
              aria-label="Save home"
            >
              <Heart size={18} className={saved ? 'fill-gold text-gold' : 'text-navy'} />
            </button>
          </div>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-[1.6fr_0.8fr]">
          <div className="overflow-hidden">
            <img
              src={property.images[active]}
              alt={property.title}
              className="h-[420px] w-full object-cover sm:h-[560px]"
            />
          </div>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-1">
            {property.images.slice(1, 4).map((image, index) => (
              <button
                key={image}
                type="button"
                onClick={() => setActive(index + 1)}
                className={`overflow-hidden ${active === index + 1 ? 'ring-2 ring-gold' : ''}`}
              >
                <img src={image} alt="" className="h-32 w-full object-cover sm:h-44 lg:h-[175px]" />
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 flex gap-2 overflow-x-auto no-scrollbar">
          {property.images.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setActive(index)}
              className={`h-16 w-24 shrink-0 overflow-hidden ${active === index ? 'ring-2 ring-gold' : 'opacity-70'}`}
            >
              <img src={image} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.4fr_0.8fr]">
          <div>
            <div className="grid grid-cols-2 gap-4 border-y border-sand py-6 sm:grid-cols-4">
              {[
                [BedDouble, `${property.beds} beds`],
                [Bath, `${property.baths} baths`],
                [Maximize, `${property.sqft.toLocaleString('en-BD')} sft`],
                [MapPin, property.type],
              ].map(([Icon, label]) => (
                <div key={label} className="flex items-center gap-3 text-sm">
                  <Icon size={18} className="text-gold" />
                  {label}
                </div>
              ))}
            </div>

            <Reveal className="mt-10">
              <SectionLabel>About this home</SectionLabel>
              <p className="max-w-2xl text-base leading-8 text-mute">{property.description}</p>
              <p className="mt-4 text-sm text-mute">
                Built {property.year} · {property.status}
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <SectionLabel>Amenities</SectionLabel>
              <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {property.amenities.map((item) => (
                  <li key={item} className="border border-sand bg-white px-4 py-3 text-sm">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <aside className="h-fit border border-sand bg-white p-6 lg:sticky lg:top-28">
            {agent ? (
              <div className="mb-6 flex gap-4 border-b border-sand pb-6">
                <img src={agent.image} alt={agent.name} className="h-16 w-16 object-cover" />
                <div>
                  <p className="font-medium">{agent.name}</p>
                  <p className="text-sm text-mute">{agent.role}</p>
                  <p className="mt-1 text-xs text-gold">{agent.focus}</p>
                </div>
              </div>
            ) : null}

            {sent ? (
              <div className="py-8 text-center">
                <p className="font-display text-2xl text-navy">Request received.</p>
                <p className="mt-2 text-sm text-mute">
                  An advisor will be in touch within one business day.
                </p>
              </div>
            ) : (
              <form onSubmit={onInquire} className="space-y-3">
                <p className="text-sm font-medium">Request a private viewing</p>
                <input required placeholder="Full name" className="w-full border border-sand px-3 py-3 text-sm outline-none" />
                <input required type="email" placeholder="Email" className="w-full border border-sand px-3 py-3 text-sm outline-none" />
                <input placeholder="Phone" className="w-full border border-sand px-3 py-3 text-sm outline-none" />
                <textarea
                  rows={4}
                  defaultValue={`I would like to know more about ${property.title}.`}
                  className="w-full border border-sand px-3 py-3 text-sm outline-none"
                />
                <button
                  type="submit"
                  className="w-full bg-navy py-3 text-[11px] tracking-[0.2em] text-cream uppercase"
                >
                  Send inquiry
                </button>
              </form>
            )}
          </aside>
        </div>

        {similar.length ? (
          <div className="mt-20">
            <SectionLabel>Nearby in this part of Dhaka</SectionLabel>
            <h2 className="font-display text-3xl text-navy">You may also like</h2>
            <div className="mt-8 grid gap-8 md:grid-cols-3">
              {similar.map((item) => (
                <PropertyCard key={item.id} property={item} />
              ))}
            </div>
          </div>
        ) : null}
      </Container>
    </div>
  )
}
