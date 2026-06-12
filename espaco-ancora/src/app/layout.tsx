import type { Metadata } from 'next'
import { Playfair_Display, DM_Sans } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-playfair',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Espaço Âncora | Psicologia — Dra. Camila Rodrigues',
  description:
    'Psicóloga clínica especializada em TCC. Atendimento para ansiedade, depressão e desenvolvimento pessoal. Presencial em São Paulo e online para todo o Brasil.',
  keywords: [
    'psicóloga São Paulo',
    'terapia online',
    'TCC',
    'ansiedade',
    'depressão',
    'CRP 06/142857',
  ],
  authors: [{ name: 'Dra. Camila Rodrigues' }],
  openGraph: {
    title: 'Espaço Âncora — Psicologia',
    description: 'Cuidando da sua saúde mental com ciência e acolhimento.',
    type: 'website',
    locale: 'pt_BR',
    siteName: 'Espaço Âncora Psicologia',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Espaço Âncora — Psicologia',
  },
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="bg-[var(--color-warm-white)] text-[var(--color-deep)]">
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:bg-[var(--color-sage)] focus:text-white focus:px-4 focus:py-2 focus:rounded-lg focus:text-sm focus:font-medium"
        >
          Ir para conteúdo principal
        </a>
        {children}
      </body>
    </html>
  )
}
