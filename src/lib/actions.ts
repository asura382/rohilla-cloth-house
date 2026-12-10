import { site } from '../data/site'

export const callStore = (onMissing: () => void) => {
  if (!site.phoneNumber) {
    onMissing()
    return
  }
  window.location.href = `tel:${site.phoneNumber}`
}

export const openDirections = (onMissing: () => void) => {
  if (!site.directionsUrl) {
    onMissing()
    return
  }
  window.open(site.directionsUrl, '_blank', 'noopener,noreferrer')
}

export const whatsappUnavailable =
  'This is a demo preview — the store’s WhatsApp number has not been connected yet.'

export const phoneUnavailable =
  'This is a demo preview — the store phone number will be added before launch.'

export const directionsUnavailable =
  'This is a demo preview — directions will be enabled once the store address is confirmed.'
