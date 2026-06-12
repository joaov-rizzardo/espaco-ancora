'use client'

import Link from 'next/link'
import { MessageCircle } from 'lucide-react'
import { CONTACT } from '@/lib/constants'
import { whatsappLink } from '@/lib/utils'

export default function WhatsAppButton() {
  const waLink = whatsappLink(CONTACT.phone, CONTACT.whatsappMessage)

  return (
    <Link
      href={waLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar pelo WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all whatsapp-pulse"
    >
      <MessageCircle className="h-7 w-7" aria-hidden="true" />
      <span className="sr-only">Falar pelo WhatsApp</span>

      {/* Tooltip */}
      <span
        aria-hidden="true"
        className="absolute right-16 bg-white text-[var(--color-deep)] text-xs font-sans font-medium px-3 py-1.5 rounded-full shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity"
      >
        Falar pelo WhatsApp
      </span>
    </Link>
  )
}
