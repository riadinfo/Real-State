import { Heart } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useFavorites } from '../context/FavoritesContext.jsx'
import { formatPrice } from '../data/properties.js'

export function PropertyCard({ property, variant = 'grid' }) {
  const { isSaved, toggle } = useFavorites()
  const saved = isSaved(property.id)
  const featured = variant === 'featured'

  return (
    <article className="group relative">
      <button
        type="button"
        aria-label={saved ? 'Remove from saved homes' : 'Save home'}
        onClick={() => toggle(property.id)}
        className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-navy shadow-sm backdrop-blur-sm transition hover:bg-white"
      >
        <Heart
          size={18}
          className={saved ? 'fill-gold text-gold' : 'text-navy'}
        />
      </button>

      <Link to={`/properties/${property.slug}`} className="block">
        <div
          className={`relative overflow-hidden bg-sand ${
            featured ? 'aspect-[4/5] sm:aspect-[3/4]' : 'aspect-[4/3]'
          }`}
        >
          <img
            src={property.images[0]}
            alt={property.title}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-linear-to-t from-navy/55 via-navy/0 to-transparent" />
          <div className="absolute top-4 left-4 flex flex-wrap gap-2">
            <span className="bg-navy/80 px-3 py-1 text-[10px] font-medium tracking-[0.16em] text-cream uppercase backdrop-blur-sm">
              {property.status}
            </span>
            {property.isNew ? (
              <span className="bg-gold px-3 py-1 text-[10px] font-medium tracking-[0.16em] text-navy uppercase">
                New
              </span>
            ) : null}
          </div>
        </div>

        <div className={`${featured ? 'pt-5' : 'pt-4'}`}>
          <p className="font-display text-2xl text-navy sm:text-[1.7rem]">
            {formatPrice(property.price, property.status)}
          </p>
          <h3 className="mt-1 text-lg font-medium text-ink">{property.title}</h3>
          <p className="mt-1 text-sm text-mute">{property.location}</p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs tracking-wide text-mute uppercase">
            <span>{property.beds} beds</span>
            <span>{property.baths} baths</span>
            <span>{property.sqft.toLocaleString('en-BD')} sft</span>
            <span>{property.type}</span>
          </div>
        </div>
      </Link>
    </article>
  )
}
