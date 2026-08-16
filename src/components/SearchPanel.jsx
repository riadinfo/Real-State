import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import { cities, propertyTypes } from '../data/properties.js'

export function SearchPanel({ compact = false, initial = {} }) {
  const navigate = useNavigate()
  const [city, setCity] = useState(initial.city || '')
  const [type, setType] = useState(initial.type || '')
  const [status, setStatus] = useState(initial.status || '')

  function onSubmit(event) {
    event.preventDefault()
    const params = new URLSearchParams()
    if (city) params.set('city', city)
    if (type) params.set('type', type)
    if (status) params.set('status', status)
    navigate(`/properties?${params.toString()}`)
  }

  const field =
    'w-full border-0 bg-transparent px-0 py-2 text-sm text-ink outline-none'

  return (
    <form
      onSubmit={onSubmit}
      className={`grid gap-4 bg-white shadow-[0_20px_60px_rgba(12,26,42,0.12)] ${
        compact
          ? 'grid-cols-1 rounded-sm p-4 sm:grid-cols-4'
          : 'grid-cols-1 rounded-sm p-4 sm:p-5 md:grid-cols-4'
      }`}
    >
      <label className="border-b border-sand px-3 py-2 md:border-r md:border-b-0">
        <span className="block text-[10px] tracking-[0.2em] text-mute uppercase">
          Area
        </span>
        <select className={field} value={city} onChange={(e) => setCity(e.target.value)}>
          <option value="">All of Dhaka</option>
          {cities.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>

      <label className="border-b border-sand px-3 py-2 md:border-r md:border-b-0">
        <span className="block text-[10px] tracking-[0.2em] text-mute uppercase">
          Type
        </span>
        <select className={field} value={type} onChange={(e) => setType(e.target.value)}>
          <option value="">Any residence</option>
          {propertyTypes.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>

      <label className="border-b border-sand px-3 py-2 md:border-r md:border-b-0">
        <span className="block text-[10px] tracking-[0.2em] text-mute uppercase">
          Status
        </span>
        <select className={field} value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">Buy or rent</option>
          <option value="For Sale">For sale</option>
          <option value="For Rent">For rent</option>
        </select>
      </label>

      <button
        type="submit"
        className="flex items-center justify-center gap-2 bg-navy px-6 py-4 text-sm tracking-[0.18em] text-cream uppercase transition hover:bg-navy-mid"
      >
        <Search size={16} />
        Search
      </button>
    </form>
  )
}
