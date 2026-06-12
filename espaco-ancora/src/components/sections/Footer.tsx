import Link from 'next/link'
import { PROFESSIONAL, CONTACT, NAV_LINKS } from '@/lib/constants'
import { whatsappLink } from '@/lib/utils'

export default function Footer() {
  const waLink = whatsappLink(CONTACT.phone, CONTACT.whatsappMessage)
  const year = new Date().getFullYear()

  return (
    <footer
      role="contentinfo"
      className="bg-[var(--color-deep)] text-white/70 font-sans"
    >
      <div className="container-main py-12">
        <div className="grid md:grid-cols-3 gap-10">
          {/* Brand column */}
          <div>
            <p className="font-playfair text-white text-xl mb-2">{PROFESSIONAL.name}</p>
            <p className="text-sm mb-4">{PROFESSIONAL.crp}</p>
            <p className="text-sm leading-relaxed text-white/50">
              Psicoterapia com base na Terapia
              <br />
              Cognitivo-Comportamental (TCC).
            </p>
          </div>

          {/* Navigation column */}
          <div>
            <p className="font-medium text-white mb-4 text-sm uppercase tracking-wider">
              Navegação
            </p>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact column */}
          <div>
            <p className="font-medium text-white mb-4 text-sm uppercase tracking-wider">
              Contato
            </p>
            <ul className="space-y-2 text-sm">
              <li>{CONTACT.phoneFormatted}</li>
              <li>{CONTACT.email}</li>
              <li>{CONTACT.instagram}</li>
              <li className="pt-1">
                <Link
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-[var(--color-sage)] text-white text-sm px-4 py-2 rounded-full hover:bg-[var(--color-sage-dark)] transition-colors"
                >
                  WhatsApp
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/40">
          <p>
            &copy; {year} {PROFESSIONAL.name}. Todos os direitos reservados.
          </p>
          <p>
            Desenvolvido por{' '}
            <span className="text-white/60">João Victor Rizzardo</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
