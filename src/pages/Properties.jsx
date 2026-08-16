import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal } from 'lucide-react'
import { cities, properties, propertyTypes } from '../data/properties.js'
import { PropertyCard } from '../components/PropertyCard.jsx'
import { SearchPanel } from '../components/SearchPanel.jsx'
import { Container, Reveal, SectionLabel } from '../components/Reveal.jsx'

export default function Properties() {
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('featured')
  const [beds, setBeds] = useState('')

  const city = params.get('city') || ''
  const type = params.get('type') || ''
  const status = params.get('status') || ''

  const filtered = useMemo(() => {
    const list = properties.filter((item) => {
      const matchesCity = !city || item.city === city
      const matchesType = !type || item.type === type
      const matchesStatus = !status || item.status === status
      const matchesBeds = !beds || item.beds >= Number(beds)
      const haystack = `${item.title} ${item.location} ${item.type}`.toLowerCase()
      const matchesQuery = !query || haystack.includes(query.toLowerCase())
      return matchesCity && matchesType && matchesStatus && matchesBeds && matchesQuery
    })

    return [...list].sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price
      if (sort === 'price-desc') return b.price - a.price
      if (sort === 'newest') return Number(b.isNew) - Number(a.isNew)
      return Number(b.featured) - Number(a.featured)
    })
  }, [city, type, status, beds, query, sort])

  function updateFilter(key, value) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next)
  }

  return (
    <div className="pt-28 pb-24">
      <Container>
        <Reveal>
          <SectionLabel>The collection</SectionLabel>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <h1 className="font-display max-w-2xl text-4xl text-navy sm:text-6xl">
              Dhaka residences, selected with intention.
            </h1>
            <p className="max-w-md text-sm leading-7 text-mute">
              Filter by area, type, and how you want to live. Every home on this page is
              currently represented by Aurelia in Dhaka.
            </p>
          </div>
        </Reveal>

        <div className="mt-10">
          <SearchPanel key={`${city}-${type}-${status}`} compact initial={{ city, type, status }} />
        </div>

        <div className="mt-8 flex flex-col gap-4 border-y border-sand py-4 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-sm text-mute">
            {filtered.length} {filtered.length === 1 ? 'residence' : 'residences'}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <SlidersHorizontal size={16} className="text-gold" />
            <select
              value={beds}
              onChange={(e) => setBeds(e.target.value)}
              className="border border-sand bg-white px-3 py-2 text-sm"
            >
              <option value="">Any beds</option>
              <option value="2">2+</option>
              <option value="3">3+</option>
              <option value="4">4+</option>
              <option value="5">5+</option>
            </select>
            <select
              value={city}
              onChange={(e) => updateFilter('city', e.target.value)}
              className="border border-sand bg-white px-3 py-2 text-sm"
            >
              <option value="">All areas</option>
              {cities.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
            <select
              value={type}
              onChange={(e) => updateFilter('type', e.target.value)}
              className="border border-sand bg-white px-3 py-2 text-sm"
            >
              <option value="">All types</option>
              {propertyTypes.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name…"
              className="min-w-[180px] border border-sand bg-white px-3 py-2 text-sm outline-none"
            />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="border border-sand bg-white px-3 py-2 text-sm"
            >
              <option value="featured">Featured</option>
              <option value="price-desc">Price: high to low</option>
              <option value="price-asc">Price: low to high</option>
              <option value="newest">Newest</option>
            </select>
          </div>
        </div>

        {filtered.length ? (
          <div className="mt-10 grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((property, index) => (
              <Reveal key={property.id} delay={(index % 6) * 50}>
                <PropertyCard property={property} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-16 border border-dashed border-sand py-20 text-center">
            <p className="font-display text-2xl text-navy">No residences match those filters.</p>
            <p className="mt-2 text-sm text-mute">Try another area, or clear the search.</p>
            <button
              type="button"
              className="mt-6 text-sm tracking-wide text-gold uppercase"
              onClick={() => {
                setParams({})
                setQuery('')
                setBeds('')
              }}
            >
              Reset filters
            </button>
          </div>
        )}
      </Container>
    </div>
  )
}
