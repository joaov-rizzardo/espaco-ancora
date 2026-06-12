'use client'

import Link from 'next/link'
import { CONTACT, PROFESSIONAL } from '@/lib/constants'
import { whatsappLink } from '@/lib/utils'

export default function CtaSection() {
  const waLink = whatsappLink(CONTACT.phone, CONTACT.whatsappMessage)

  return (
    <section
      id="cta"
      role="region"
      aria-label="Chamada para ação"
      className="section-padding bg-[var(--color-sage)]"
    >
      <div className="container-main text-center">
        {/* Signature SVG */}
        <svg
          aria-hidden="true"
          className="mx-auto mb-6 w-32 h-10 text-white opacity-60"
          viewBox="0 0 128 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M8 32 C20 8, 40 8, 60 20 C80 32, 100 8, 120 12"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M30 28 C50 20, 70 28, 90 24"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
          />
        </svg>

        <h2 className="font-playfair text-3xl md:text-4xl text-white mb-4">
          O primeiro passo é o mais difícil.
          <br />
          <span className="italic">Vamos dar juntos?</span>
        </h2>

        <p className="font-sans text-white/80 text-lg mb-8 max-w-xl mx-auto">
          A consulta de acolhimento é gratuita e sem compromisso. Em 50 minutos, você entende se a
          terapia é para você — e se somos uma boa dupla.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Agendar consulta com ${PROFESSIONAL.name} pelo WhatsApp`}
            className="inline-flex items-center justify-center gap-2 bg-white text-[var(--color-sage-dark)] font-sans font-medium text-base px-8 py-4 rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all"
          >
            Agendar consulta gratuita
          </Link>

          <a
            href="#contato"
            className="inline-flex items-center justify-center gap-2 border-2 border-white text-white font-sans font-medium text-base px-8 py-4 rounded-full hover:bg-white/10 transition-colors"
          >
            Enviar mensagem
          </a>
        </div>
      </div>
    </section>
  )
}
