import { MessageCircle } from 'lucide-react'
import { useUI } from '../context/UIContext'
import { whatsappUnavailable } from '../lib/actions'
import { openWhatsApp } from '../lib/whatsapp'

interface WhatsAppButtonProps {
  message: string
  label?: string
  className?: string
  iconClassName?: string
}

export function WhatsAppButton({
  message,
  label = 'Enquire on WhatsApp',
  className = 'btn btn-primary',
  iconClassName = 'size-3.5',
}: WhatsAppButtonProps) {
  const { showNotice } = useUI()

  return (
    <button
      type="button"
      onClick={() => openWhatsApp(message, () => showNotice(whatsappUnavailable))}
      className={className}
    >
      <MessageCircle className={iconClassName} strokeWidth={1.6} aria-hidden="true" />
      {label}
    </button>
  )
}
