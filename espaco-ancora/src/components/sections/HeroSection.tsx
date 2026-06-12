'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { PROFESSIONAL, CONTACT } from '@/lib/constants'
import { whatsappLink } from '@/lib/utils'
import { fadeInUp, fadeInRight } from '@/lib/animations'

function OrgBlob() {
  return (
    <svg
      aria-hidden="true"
      className="absolute top-0 right-0 w-[600px] h-[600px] -z-0 opacity-60 pointer-events-none"
      viewBox="0 0 600 600"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M480 80C560 160 580 280 540 380C500 480 380 560 260 540C140 520 40 440 20 320C0 200 80 80 200 40C320 0 400 0 480 80Z"
        fill="var(--color-sage-light)"
      />
    </svg>
  )
}

function SignatureCurve() {
  return (
    <svg
      aria-hidden="true"
      className="absolute bottom-8 left-8 pointer-events-none"
      width="200"
      height="60"
      viewBox="0 0 200 60"
      fill="none"
    >
      <path
        d="M10 50 Q50 10 100 30 Q150 50 190 20"
        stroke="var(--color-sage)"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        opacity="0.12"
      />
    </svg>
  )
}

export default function HeroSection() {
  const waLink = whatsappLink(CONTACT.phone, CONTACT.whatsappMessage)

  return (
    <section
      role="region"
      aria-label="Apresentação"
      className="relative min-h-screen flex items-center overflow-hidden pt-16"
    >
      <OrgBlob />
      <div className="container-main relative z-10 w-full py-20 lg:py-28">
        <div className="grid lg:grid-cols-[3fr_2fr] gap-12 lg:gap-16 items-center">
          {/* Left content */}
          <motion.div
            initial="initial"
            animate="animate"
            className="flex flex-col items-start"
          >
            <motion.span
              variants={fadeInUp}
              className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-[var(--color-sage-light)] text-[var(--color-sage)] text-sm font-medium font-sans"
            >
              {PROFESSIONAL.title} • {PROFESSIONAL.crp}
            </motion.span>

            <motion.h1
              variants={fadeInUp}
              transition={{ delay: 0.15 }}
              className="font-playfair font-semibold text-[3.5rem] leading-[1.15] text-[var(--color-deep)] mb-6 max-sm:text-[2.25rem]"
            >
              Um espaço seguro para a sua jornada interior.
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              transition={{ delay: 0.3 }}
              className="text-[var(--color-muted)] text-lg leading-relaxed mb-8 max-w-xl"
            >
              Especializada em Terapia Cognitivo-Comportamental, ajudo adultos e adolescentes a
              superar ansiedade, depressão e bloqueios emocionais. Atendimento presencial em São
              Paulo e online para todo o Brasil.
            </motion.p>

            <motion.div
              variants={fadeInUp}
              transition={{ delay: 0.45 }}
              className="flex flex-wrap gap-4"
            >
              <Link href={waLink} target="_blank" rel="noopener noreferrer">
                <Button variant="primary" size="lg">
                  Agendar Consulta
                </Button>
              </Link>
              <a href="#como-funciona">
                <Button variant="ghost" size="lg">
                  Como funciona →
                </Button>
              </a>
            </motion.div>
          </motion.div>

          {/* Right card */}
          <motion.div
            variants={fadeInRight}
            initial="initial"
            animate="animate"
            transition={{ delay: 0.2 }}
            className="flex justify-center lg:justify-end"
          >
            <div
              className="relative bg-gradient-to-br from-[var(--color-sage-light)] to-white rounded-2xl p-6 shadow-[0_20px_60px_rgba(44,62,53,0.15)] w-full max-w-xs"
            >
              <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden">
                <Image
                  src="/images/camila-hero.png"
                  alt={`Foto de ${PROFESSIONAL.name}`}
                  fill
                  className="object-cover object-top"
                  priority
                  sizes="(max-width: 1024px) 100vw, 320px"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      <SignatureCurve />
    </section>
  )
}
