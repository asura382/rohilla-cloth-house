import { whatsappLink } from '../data/site'

export const openWhatsApp = (message: string, onMissing: () => void) => {
  const link = whatsappLink(message)
  if (!link) {
    onMissing()
    return
  }
  window.open(link, '_blank', 'noopener,noreferrer')
}
