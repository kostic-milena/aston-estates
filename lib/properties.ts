export interface Property {
  id: string
  title: string
  address: string
  price: number
  beds: number
  baths: number
  sqft: number
  yearBuilt: number
  image: string
  images: string[]
  status: 'new' | 'sold' | 'available'
  category: string[]
  description: string
  features: string[]
  agent: {
    name: string
    phone: string
    email: string
    image: string
  }
}

export const properties: Property[] = [
  {
    id: '1',
    title: 'The Penthouse at One57',
    address: '157 West 57th Street, New York, NY 10019',
    price: 24500000,
    beds: 5,
    baths: 6,
    sqft: 8255,
    yearBuilt: 2014,
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=2070&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600573472591-ee6981cf35c6?q=80&w=2070&auto=format&fit=crop',
    ],
    status: 'new',
    category: ['penthouse', 'modernist'],
    description:
      'Experience unparalleled luxury at the pinnacle of One57, where floor-to-ceiling windows frame breathtaking Central Park views. This extraordinary penthouse spans nearly the entire floor, offering an unprecedented combination of space, light, and architectural distinction. The residence features a grand salon with 23-foot ceilings, a chef\'s kitchen with Miele appliances, and a private elevator landing.',
    features: [
      'Private elevator landing',
      'Floor-to-ceiling windows',
      '23-foot ceilings in grand salon',
      'Central Park views',
      'Chef\'s kitchen with Miele appliances',
      'Heated marble floors',
      '24/7 concierge service',
      'Private wine cellar',
    ],
    agent: {
      name: 'Victoria Sterling',
      phone: '(212) 555-0147',
      email: 'v.sterling@astonestates.com',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop',
    },
  },
  {
    id: '2',
    title: 'Waterfront Estate',
    address: '724 Fifth Avenue, New York, NY 10019',
    price: 18750000,
    beds: 6,
    baths: 8,
    sqft: 12400,
    yearBuilt: 2019,
    image:
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=2070&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=2070&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=2070&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=2092&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2070&auto=format&fit=crop',
    ],
    status: 'available',
    category: ['waterfront', 'estate'],
    description:
      'A masterpiece of waterfront living, this magnificent estate commands sweeping views across the Hudson River. The residence showcases exceptional craftsmanship with custom millwork, imported marble, and museum-quality finishes throughout. An entertainer\'s dream featuring a grand ballroom, professional chef\'s kitchen, and expansive outdoor terraces overlooking the water.',
    features: [
      'Direct waterfront access',
      'Private dock',
      'Infinity pool with river views',
      'Professional chef\'s kitchen',
      'Grand ballroom',
      'Wine cellar (500+ bottles)',
      'Smart home automation',
      'Generator backup',
    ],
    agent: {
      name: 'James Crawford',
      phone: '(212) 555-0198',
      email: 'j.crawford@astonestates.com',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop',
    },
  },
  {
    id: '3',
    title: 'Modern Glass Mansion',
    address: '432 Park Avenue, Unit 96, New York, NY 10022',
    price: 32000000,
    beds: 4,
    baths: 5,
    sqft: 6300,
    yearBuilt: 2015,
    image:
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=2070&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=2070&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=2070&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600573472591-ee6981cf35c6?q=80&w=2070&auto=format&fit=crop',
    ],
    status: 'sold',
    category: ['modernist', 'penthouse'],
    description:
      'Architectural excellence defines this glass-walled masterpiece at 432 Park Avenue. Every room offers unobstructed 360-degree views through 10x10 foot windows. The minimalist interior features custom Venetian stucco walls, radiant heated floors throughout, and a thoughtfully designed layout that maximizes natural light and panoramic vistas.',
    features: [
      '10x10 foot windows',
      '360-degree views',
      'Venetian stucco walls',
      'Radiant heated floors',
      'Custom Italian cabinetry',
      'Private elevator',
      'Climate-controlled storage',
      'Full-service building amenities',
    ],
    agent: {
      name: 'Victoria Sterling',
      phone: '(212) 555-0147',
      email: 'v.sterling@astonestates.com',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop',
    },
  },
  {
    id: '4',
    title: 'Tribeca Loft Residence',
    address: '56 Leonard Street, New York, NY 10013',
    price: 9850000,
    beds: 3,
    baths: 4,
    sqft: 4850,
    yearBuilt: 2017,
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2074&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2074&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600607687644-c7171b42498f?q=80&w=2070&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2070&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=2092&auto=format&fit=crop',
    ],
    status: 'new',
    category: ['historic', 'modernist'],
    description:
      'Industrial heritage meets contemporary luxury in this spectacular Tribeca loft at the iconic 56 Leonard. Soaring 14-foot ceilings with original cast iron columns create a dramatic living space bathed in natural light. The open floor plan seamlessly integrates living, dining, and culinary spaces, while maintaining intimate private quarters for rest and relaxation.',
    features: [
      '14-foot ceilings',
      'Original cast iron columns',
      'Exposed brick walls',
      'Chef\'s kitchen with Sub-Zero/Wolf',
      'Primary suite with spa bath',
      'Custom built-in storage',
      'Building pool and gym',
      'Pet-friendly',
    ],
    agent: {
      name: 'Marcus Chen',
      phone: '(212) 555-0234',
      email: 'm.chen@astonestates.com',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
    },
  },
  {
    id: '5',
    title: 'Central Park Tower Suite',
    address: '217 West 57th Street, New York, NY 10019',
    price: 45000000,
    beds: 7,
    baths: 9,
    sqft: 11200,
    yearBuilt: 2021,
    image:
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=2092&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=2092&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=2070&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=2070&auto=format&fit=crop',
    ],
    status: 'available',
    category: ['penthouse', 'estate'],
    description:
      'Perched atop the tallest residential building in the Western Hemisphere, this extraordinary residence offers views that extend to the horizon in every direction. The full-floor layout provides ultimate privacy and flexibility, with multiple entertaining spaces, a private library, and staff quarters. Every detail reflects the highest standards of luxury and craftsmanship.',
    features: [
      'Full floor residence',
      'Unobstructed Central Park views',
      'Private library',
      'Staff quarters',
      'Multiple entertainment spaces',
      'Wine room',
      'Smart home technology',
      'Nordstrom styling services',
    ],
    agent: {
      name: 'Victoria Sterling',
      phone: '(212) 555-0147',
      email: 'v.sterling@astonestates.com',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop',
    },
  },
  {
    id: '6',
    title: 'Hudson Yards Residence',
    address: '15 Hudson Yards, New York, NY 10001',
    price: 7250000,
    beds: 4,
    baths: 5,
    sqft: 3950,
    yearBuilt: 2019,
    image:
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2070&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2070&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600573472591-ee6981cf35c6?q=80&w=2070&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=2092&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop',
    ],
    status: 'available',
    category: ['modernist', 'waterfront'],
    description:
      'Welcome to the future of urban living at Hudson Yards. This corner residence captures stunning river views through walls of glass, while the innovative building design provides unmatched amenities including a 75-foot pool, private IMAX theater, and Equinox-operated fitness club. The interiors by Thomas Juul-Hansen feature warm oak floors and seamless indoor-outdoor living.',
    features: [
      'Corner exposure',
      'Hudson River views',
      'Private terrace',
      '75-foot pool',
      'Private IMAX theater',
      'Equinox fitness club',
      'Thomas Juul-Hansen interiors',
      'Direct High Line access',
    ],
    agent: {
      name: 'James Crawford',
      phone: '(212) 555-0198',
      email: 'j.crawford@astonestates.com',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop',
    },
  },
]

export function getPropertyById(id: string): Property | undefined {
  return properties.find((p) => p.id === id)
}

export function getPropertiesByCategory(category: string): Property[] {
  if (category === 'all') return properties
  return properties.filter((p) => p.category.includes(category))
}
