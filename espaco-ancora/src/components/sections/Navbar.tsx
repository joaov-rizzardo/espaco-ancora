'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { NAV_LINKS, CONTACT, PROFESSIONAL } from '@/lib/constants'
import { whatsappLink } from '@/lib/utils'
import Link from 'next/link'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 80)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function closeMobile() {
    setMobileOpen(false)
  }

  const waLink = whatsappLink(CONTACT.phone, CONTACT.whatsappMessage)

  return (
    <>
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled ? 'bg-white shadow-[0_1px_12px_rgba(0,0,0,0.08)]' : 'bg-transparent'
        }`}
      >
        <nav
          role="navigation"
          aria-label="Navegação principal"
          className="container-main flex items-center justify-between h-16"
        >
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-none">
            <span className="font-playfair font-semibold text-xl text-[var(--color-deep)]">
              Espaço Âncora
            </span>
            <span className="text-xs font-light text-[var(--color-muted)] font-sans">
              Psicologia
            </span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-6 list-none">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-[var(--color-muted)] hover:text-[var(--color-sage)] transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <Link
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Agendar Consulta pelo WhatsApp"
            >
              <Button variant="primary" size="sm">
                Agendar Consulta
              </Button>
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="md:hidden p-2 rounded-lg text-[var(--color-deep)] hover:bg-[var(--color-sage-light)] transition-colors"
            aria-label="Abrir menu"
            onClick={() => setMobileOpen(true)}
          >
            <Menu className="h-6 w-6" aria-hidden="true" />
          </button>
        </nav>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Overlay */}
            <motion.div
              className="fixed inset-0 bg-black z-[60]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={closeMobile}
              aria-hidden="true"
            />

            {/* Drawer */}
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Menu de navegação"
              className="fixed top-0 right-0 h-full w-72 bg-white z-[70] flex flex-col p-6 shadow-2xl"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
            >
              <div className="flex justify-between items-center mb-8">
                <span className="font-playfair font-semibold text-lg text-[var(--color-deep)]">
                  {PROFESSIONAL.name.split(' ')[1]}
                </span>
                <button
                  type="button"
                  onClick={closeMobile}
                  aria-label="Fechar menu"
                  className="p-2 rounded-lg hover:bg-[var(--color-sage-light)] transition-colors"
                >
                  <X className="h-5 w-5 text-[var(--color-deep)]" aria-hidden="true" />
                </button>
              </div>

              <ul className="flex flex-col gap-4 list-none flex-1">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={closeMobile}
                      className="text-xl text-[var(--color-deep)] hover:text-[var(--color-sage)] transition-colors block py-1"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>

              <Link
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMobile}
                className="mt-6"
              >
                <Button variant="primary" size="md" className="w-full">
                  Agendar Consulta
                </Button>
              </Link>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
