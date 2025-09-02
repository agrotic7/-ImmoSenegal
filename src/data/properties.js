export const properties = [
  {
    id: 1,
    title: 'Appartement moderne Almadies',
    price: 85000000,
    location: 'Almadies, Dakar',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1600&auto=format&fit=crop',
    bedrooms: 3,
    bathrooms: 2,
    area: 120,
  },
  {
    id: 2,
    title: 'Villa avec piscine Fann',
    price: 180000000,
    location: 'Fann Résidence, Dakar',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop',
    bedrooms: 5,
    bathrooms: 4,
    area: 280,
  },
  {
    id: 3,
    title: 'Penthouse vue océan',
    price: 120000000,
    location: 'Corniche Ouest, Dakar',
    image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=1600&auto=format&fit=crop',
    bedrooms: 4,
    bathrooms: 3,
    area: 200,
  },
  {
    id: 4,
    title: 'Résidence de luxe Mermoz',
    price: 250000000,
    location: 'Mermoz, Dakar',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop',
    bedrooms: 6,
    bathrooms: 5,
    area: 350,
  },
  {
    id: 5,
    title: 'Duplex Point E',
    price: 95000000,
    location: 'Point E, Dakar',
    image: 'https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?q=80&w=1600&auto=format&fit=crop',
    bedrooms: 4,
    bathrooms: 3,
    area: 160,
  },
  {
    id: 6,
    title: 'Studio Plateau',
    price: 35000000,
    location: 'Plateau, Dakar',
    image: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=1600&auto=format&fit=crop',
    bedrooms: 1,
    bathrooms: 1,
    area: 45,
  },
]

export function formatPriceCFA(value) {
  return new Intl.NumberFormat('fr-SN', {
    style: 'currency',
    currency: 'XOF',
    maximumFractionDigits: 0,
  }).format(value)
}

// Fonction alternative si XOF n'est pas supporté
export function formatPriceCFACustom(value) {
  return new Intl.NumberFormat('fr-FR', {
    maximumFractionDigits: 0,
  }).format(value) + ' CFA'
}

// Fonction temporaire pour éviter les erreurs de cache
export function formatPriceEUR(value) {
  return formatPriceCFACustom(value)
}



