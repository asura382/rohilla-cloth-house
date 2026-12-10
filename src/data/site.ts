export const site = {
  name: 'Rohilla Cloth House',
  wordmark: { first: 'ROHILLA', second: 'CLOTH HOUSE' },
  tagline: 'The Indian fashion editorial, in store.',
  description:
    'A premium showroom of Indian fashion — ethnic wear, occasion dressing and considered everyday pieces, chosen with care.',

  // Replace with the store's real details before launch.
  phoneDisplay: '+91 98XXX XXXXX',
  phoneNumber: '',
  email: 'hello@rohillaclothhouse.com',
  addressLines: ['Store address to be added', 'City, State — PIN'],
  hours: 'Store timings to be confirmed',
  directionsUrl: '',
  instagram: 'https://instagram.com',
  facebook: 'https://facebook.com',

  // Enter the number in international format without symbols, e.g. "919876543210".
  whatsapp: '',

  announcements: [
    'The Festive Edit — now showing in store',
    'Personal styling assistance, in person',
    'Visit us — directions and hours inside',
  ],
} as const

export const whatsappLink = (message: string): string | null => {
  if (!site.whatsapp) return null
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`
}
