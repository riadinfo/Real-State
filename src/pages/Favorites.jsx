import { Link } from 'react-router-dom'
import { properties } from '../data/properties.js'
import { useFavorites } from '../context/FavoritesContext.jsx'
import { PropertyCard } from '../components/PropertyCard.jsx'
import { Container, SectionLabel } from '../components/Reveal.jsx'

export default function Favorites() {
  const { ids } = useFavorites()
  const saved = properties.filter((item) => ids.includes(item.id))

  return (
    <div className="pt-28 pb-24">
      <Container>
        <SectionLabel>Your shortlist</SectionLabel>
        <h1 className="font-display text-4xl text-navy sm:text-6xl">Saved residences</h1>
        <p className="mt-4 max-w-lg text-mute">
          Hearts live in this browser. Use them to keep a private shortlist while you visit
          homes across Dhaka.
        </p>

        {saved.length ? (
          <div className="mt-12 grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
            {saved.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="mt-16 border border-dashed border-sand py-20 text-center">
            <p className="font-display text-2xl text-navy">Nothing saved yet.</p>
            <p className="mt-2 text-sm text-mute">Browse the collection and tap the heart on any home.</p>
            <Link
              to="/properties"
              className="mt-6 inline-block text-sm tracking-wide text-gold uppercase"
            >
              Explore residences
            </Link>
          </div>
        )}
      </Container>
    </div>
  )
}
