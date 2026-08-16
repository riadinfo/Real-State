import { agents } from './agents.js'

export const cities = [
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

export const propertyTypes = [
  'Apartment',
  'Duplex',
  'Penthouse',
  'Independent House',
  'Plot',
]

export const properties = [
  {
    id: 1,
    slug: 'gulshan-2-lake-residence',
    title: 'Gulshan 2 Lake Residence',
    location: 'Road 55, Gulshan 2, Dhaka',
    city: 'Gulshan',
    price: 85000000,
    type: 'Apartment',
    status: 'For Sale',
    beds: 4,
    baths: 4,
    sqft: 3200,
    year: 2023,
    featured: true,
    isNew: true,
    agentId: 1,
    description:
      'A high-floor Gulshan 2 apartment with lake light in the living hall and a quiet rear for bedrooms. Italian kitchen, two covered car parks, and a building with full generator and 24/7 security — the north-city standard, without the noise of the avenue.',
    amenities: [
      'Lake view',
      '2 car parks',
      'Generator backup',
      'Lift',
      'Community hall',
      'Servant quarter',
    ],
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80',
    ],
  },
  {
    id: 2,
    slug: 'baridhara-diplomatic-duplex',
    title: 'Baridhara Diplomatic Duplex',
    location: 'Diplomatic Zone, Baridhara, Dhaka',
    city: 'Baridhara',
    price: 120000000,
    type: 'Duplex',
    status: 'For Sale',
    beds: 5,
    baths: 5,
    sqft: 4800,
    year: 2021,
    featured: true,
    isNew: false,
    agentId: 1,
    description:
      'A gated duplex on a tree street in Baridhara, a short walk from the diplomatic enclave. Double-height living, a family floor above, and a garden that actually holds shade. Built for households who entertain, and for those who want the city to stay outside the gate.',
    amenities: [
      'Gated street',
      'Private garden',
      '3 car parks',
      'Driver room',
      'RAJUK approved',
      'CCTV & guards',
    ],
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1800&q=80',
      'https://images.unsplash.com/photo-1600585154084-4e5eb7e6d891?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=80',
    ],
  },
  {
    id: 3,
    slug: 'dhanmondi-27-lake-flat',
    title: 'Dhanmondi 27 Lake Flat',
    location: 'Road 8, Dhanmondi, Dhaka',
    city: 'Dhanmondi',
    price: 42000000,
    type: 'Apartment',
    status: 'For Sale',
    beds: 3,
    baths: 3,
    sqft: 2100,
    year: 2019,
    featured: true,
    isNew: false,
    agentId: 3,
    description:
      'A Dhanmondi classic: morning walks around the lake, Rabindra Sarobar at dusk, and a flat that still feels like a home rather than a showroom. Cross-ventilation, a proper dining room, and shops, schools, and clinics within a few minutes on foot.',
    amenities: [
      'Lake nearby',
      'Car park',
      'Gas connection',
      'Generator',
      'Walk to lake',
      'Family building',
    ],
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1800&q=80',
      'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1484154214963-3ca52a34627c?auto=format&fit=crop&w=1600&q=80',
    ],
  },
  {
    id: 4,
    slug: 'banani-11-skyline-penthouse',
    title: 'Banani 11 Skyline Penthouse',
    location: 'Road 11, Banani, Dhaka',
    city: 'Banani',
    price: 67500000,
    type: 'Penthouse',
    status: 'For Sale',
    beds: 4,
    baths: 4,
    sqft: 3600,
    year: 2022,
    featured: true,
    isNew: true,
    agentId: 2,
    description:
      'A penthouse above Banani’s restaurant belt, with a wraparound terrace and a private roof that catches the evening azaan and the city lights. Private lift lobby, smart lighting, and enough room for a home office that does not sit in the bedroom.',
    amenities: [
      'Private terrace',
      'Roof access',
      'Private lift lobby',
      '2 car parks',
      'Gym in building',
      'Smart home',
    ],
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1800&q=80',
      'https://images.unsplash.com/photo-1600607687644-c7171b42498b?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdbc?auto=format&fit=crop&w=1600&q=80',
    ],
  },
  {
    id: 5,
    slug: 'uttara-sector-7-house',
    title: 'Uttara Sector 7 Family House',
    location: 'Sector 7, Uttara, Dhaka',
    city: 'Uttara',
    price: 34000000,
    type: 'Independent House',
    status: 'For Sale',
    beds: 5,
    baths: 4,
    sqft: 3600,
    year: 2018,
    featured: false,
    isNew: false,
    agentId: 4,
    description:
      'A standalone house on a planned Uttara plot — driveway, a small lawn, and a ground-floor sitting room that actually gets used. Minutes from the airport road, far enough from the sector market rush. Built for a joint family or a founder who wants a house, not a floor.',
    amenities: [
      'Independent plot',
      'Driveway parking',
      'Lawn',
      'Generator',
      'Near airport',
      'Corner plot',
    ],
    images: [
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1800&q=80',
      'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600585153490-76fb20a32601?auto=format&fit=crop&w=1600&q=80',
    ],
  },
  {
    id: 6,
    slug: 'bashundhara-block-d-lakeside',
    title: 'Bashundhara Block D Lakeside',
    location: 'Block D, Bashundhara R/A, Dhaka',
    city: 'Bashundhara',
    price: 19500000,
    type: 'Apartment',
    status: 'For Sale',
    beds: 3,
    baths: 3,
    sqft: 1650,
    year: 2024,
    featured: false,
    isNew: true,
    agentId: 4,
    description:
      'A new RAJUK-approved building beside the Block D lake. Clean finishes, a usable balcony, and Jamuna Future Park, schools, and hospitals a short drive away. The kind of flat young families actually move into — not just invest in.',
    amenities: [
      'RAJUK approved',
      'Lake facing',
      'Car park',
      'Lift & generator',
      'Prayer room',
      'CCTV',
    ],
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1800&q=80',
      'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600573472592-401b489a3cdc?auto=format&fit=crop&w=1600&q=80',
    ],
  },
  {
    id: 7,
    slug: 'gulshan-1-serviced-flat',
    title: 'Gulshan 1 Serviced Flat',
    location: 'Road 140, Gulshan 1, Dhaka',
    city: 'Gulshan',
    price: 220000,
    type: 'Apartment',
    status: 'For Rent',
    beds: 3,
    baths: 3,
    sqft: 2200,
    year: 2020,
    featured: false,
    isNew: false,
    agentId: 1,
    description:
      'A furnished Gulshan 1 floor for a twelve-month private lease. Housekeeping optional, two parks, and walking distance to the diplomatic clubs and the better cafés. Suited to embassy staff, returning families, or a quiet city pied-à-terre.',
    amenities: [
      'Furnished',
      '2 car parks',
      'Housekeeping',
      'Generator',
      'High-speed internet',
      'Secure building',
    ],
    images: [
      'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1800&q=80',
      'https://images.unsplash.com/photo-1615874959474-d609969a20d0?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1600&q=80',
    ],
  },
  {
    id: 8,
    slug: 'purbachal-american-city-villa',
    title: 'Purbachal American City Villa',
    location: 'Purbachal American City, Dhaka',
    city: 'Purbachal',
    price: 28500000,
    type: 'Independent House',
    status: 'For Sale',
    beds: 4,
    baths: 4,
    sqft: 2800,
    year: 2024,
    featured: false,
    isNew: true,
    agentId: 4,
    description:
      'A new villa on a planned Purbachal plot — wide roads, setbacks that mean something, and room to grow a garden. For buyers who want Dhaka’s next chapter without giving up a house, a driveway, and a sky they can actually see.',
    amenities: [
      'Planned township',
      'Wide roads',
      'Garden',
      'Parking',
      'New construction',
      'RAJUK plot',
    ],
    images: [
      'https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?auto=format&fit=crop&w=1800&q=80',
      'https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600566753151-384129cf4e3e?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&w=1600&q=80',
    ],
  },
  {
    id: 9,
    slug: 'lalmatia-corner-flat',
    title: 'Lalmatia Corner Flat',
    location: 'Block E, Lalmatia, Dhaka',
    city: 'Lalmatia',
    price: 16800000,
    type: 'Apartment',
    status: 'For Sale',
    beds: 3,
    baths: 2,
    sqft: 1450,
    year: 2016,
    featured: false,
    isNew: false,
    agentId: 3,
    description:
      'A corner flat in Lalmatia with cross-breeze and a balcony that looks onto trees, not the next building. Mohammadpur’s markets, Dhanmondi’s schools, and a neighbourhood that still greets you at the tea stall. Honest, liveable, and priced for a family — not a brochure.',
    amenities: [
      'Corner unit',
      'Balcony',
      'Car park',
      'Gas line',
      'Walkable streets',
      'Family neighbours',
    ],
    images: [
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1800&q=80',
      'https://images.unsplash.com/photo-1560448075-bb485b067938?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1556912172-45b7abe8b7c1?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1600&q=80',
    ],
  },
  {
    id: 10,
    slug: 'banani-dohs-duplex-lease',
    title: 'Banani DOHS Duplex Lease',
    location: 'Banani DOHS, Dhaka',
    city: 'Banani',
    price: 180000,
    type: 'Duplex',
    status: 'For Rent',
    beds: 4,
    baths: 4,
    sqft: 3000,
    year: 2017,
    featured: false,
    isNew: false,
    agentId: 2,
    description:
      'A quiet DOHS duplex on a twelve-month lease. Ground-floor sitting and dining, bedrooms above, and a small yard the children can use. Guards at the gate, neighbours who know each other, and Banani’s dining a few minutes away.',
    amenities: [
      'DOHS security',
      'Yard',
      '2 car parks',
      'Generator',
      'Family duplex',
      'Near Banani',
    ],
    images: [
      'https://images.unsplash.com/photo-1600047509358-9dc75590dcf0?auto=format&fit=crop&w=1800&q=80',
      'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600566752229-250ed79470f8?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80',
    ],
  },
  {
    id: 11,
    slug: 'niketan-quiet-residence',
    title: 'Niketan Quiet Residence',
    location: 'Niketan, Gulshan, Dhaka',
    city: 'Niketan',
    price: 24500000,
    type: 'Apartment',
    status: 'For Sale',
    beds: 3,
    baths: 3,
    sqft: 1800,
    year: 2021,
    featured: false,
    isNew: false,
    agentId: 1,
    description:
      'Niketan is Gulshan without the avenue. This floor sits on a quieter internal road, with Gulshan 1’s offices and the lake a short drive. South-facing living, a proper kitchen, and a building small enough that you will know the other six families.',
    amenities: [
      'Quiet street',
      'South facing',
      'Car park',
      'Generator',
      'Near Gulshan 1',
      'Low-rise building',
    ],
    images: [
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1800&q=80',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1600&q=80',
    ],
  },
  {
    id: 12,
    slug: 'mirpur-dohs-modern-house',
    title: 'Mirpur DOHS Modern House',
    location: 'Mirpur DOHS, Dhaka',
    city: 'Mirpur DOHS',
    price: 21000000,
    type: 'Independent House',
    status: 'For Sale',
    beds: 4,
    baths: 4,
    sqft: 2400,
    year: 2020,
    featured: false,
    isNew: true,
    agentId: 2,
    description:
      'A contemporary house inside Mirpur DOHS — planned roads, a park at the end of the block, and a home that is easier to live in than a Gulshan floor of the same budget. For families who want a gate, a driveway, and schools that are actually nearby.',
    amenities: [
      'DOHS living',
      'Driveway',
      'Park nearby',
      'Generator',
      'Corner house',
      'Family neighbourhood',
    ],
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=80',
      'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1600&q=80',
    ],
  },
]

export const neighborhoods = [
  {
    name: 'Gulshan',
    city: 'Gulshan',
    homes: 28,
    image:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1400&q=80',
  },
  {
    name: 'Banani',
    city: 'Banani',
    homes: 16,
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80',
  },
  {
    name: 'Dhanmondi',
    city: 'Dhanmondi',
    homes: 21,
    image:
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1400&q=80',
  },
  {
    name: 'Uttara',
    city: 'Uttara',
    homes: 14,
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80',
  },
]

export const testimonials = [
  {
    quote:
      'They knew which Gulshan buildings actually get lake light — not just which ones print it on the brochure. We saw three floors. The third was home.',
    name: 'Rafi & Nabila H.',
    place: 'Gulshan 2, Dhaka',
  },
  {
    quote:
      'Quiet, exact, and unusually calm for this market. They understood we wanted Dhanmondi for the lake and the schools, not for a skyline shot.',
    name: 'Dr. Samira Kabir',
    place: 'Dhanmondi, Dhaka',
  },
  {
    quote:
      'From first call at the Gulshan office to handover in Uttara, the process felt considered. That is rare in Dhaka real estate.',
    name: 'Arif Chowdhury',
    place: 'Uttara, Dhaka',
  },
]

export function formatPrice(price, status) {
  const formatted = formatBDT(price)
  if (status === 'For Rent') return `৳ ${formatted}/month`
  return `৳ ${formatted}`
}

export function formatBDT(amount) {
  if (amount >= 10000000) {
    const crore = amount / 10000000
    const value = crore % 1 === 0 ? String(crore) : crore.toFixed(2).replace(/\.?0+$/, '')
    return `${value} Crore`
  }
  if (amount >= 100000) {
    const lakh = amount / 100000
    const value = lakh % 1 === 0 ? String(lakh) : lakh.toFixed(1).replace(/\.0$/, '')
    return `${value} Lakh`
  }
  return amount.toLocaleString('en-BD')
}

export function getPropertyBySlug(slug) {
  return properties.find((item) => item.slug === slug)
}

export function getAgentById(id) {
  return agents.find((item) => item.id === id)
}

export function getSimilarProperties(property, limit = 3) {
  return properties
    .filter(
      (item) =>
        item.id !== property.id &&
        (item.city === property.city || item.type === property.type),
    )
    .slice(0, limit)
}
