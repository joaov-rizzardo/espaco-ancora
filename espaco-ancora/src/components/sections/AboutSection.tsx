'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { CheckCircle } from 'lucide-react'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { PROFESSIONAL } from '@/lib/constants'
import { fadeInLeft, fadeInRight } from '@/lib/animations'

export default function AboutSection() {
  return (
    <section
      id="sobre"
      role="region"
      aria-label="Sobre a psicóloga"
      className="section-padding"
    >
      <div className="container-main">
        <div className="grid lg:grid-cols-[45fr_55fr] gap-12 lg:gap-16 items-center">
          {/* Photo column */}
          <motion.div
            variants={fadeInLeft}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: '-80px' }}
            className="relative mx-auto lg:mx-0 max-w-sm w-full"
          >
            {/* Ornament */}
            <div
              className="absolute -bottom-4 -left-4 w-20 h-20 bg-[var(--color-sage-light)] rounded-xl -z-10"
              aria-hidden="true"
            />
            <div
              className="relative w-full aspect-[3/4] overflow-hidden"
              style={{ borderRadius: '16px 48px 16px 48px' }}
            >
              <Image
                src="/images/camila-sobre.png"
                alt={`Foto de ${PROFESSIONAL.name}`}
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 384px"
              />
            </div>
          </motion.div>

          {/* Content column */}
          <motion.div
            variants={fadeInRight}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: '-80px' }}
          >
            <SectionTitle
              badge="Sobre mim"
              title="Psicóloga com propósito"
              align="left"
            />

            <p className="text-[var(--color-muted)] leading-relaxed mb-8">
              {PROFESSIONAL.bio}
            </p>

            <ul className="space-y-3 mb-8">
              {PROFESSIONAL.education.map((edu) => (
                <li key={edu.title} className="flex items-start gap-3">
                  <CheckCircle
                    className="h-5 w-5 text-[var(--color-sage)] flex-shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="text-[var(--color-deep)] font-medium font-sans">
                      {edu.title}
                    </span>
                    <span className="text-[var(--color-muted)] text-sm font-sans block">
                      {edu.institution}
                    </span>
                  </div>
                </li>
              ))}
            </ul>

            <div className="grid grid-cols-2 gap-4">
              {[
                { value: `${PROFESSIONAL.yearsOfExperience}+`, label: 'Anos de experiência' },
                { value: `${PROFESSIONAL.patientsServed}+`, label: 'Pacientes atendidos' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="bg-[var(--color-sage-light)] rounded-xl p-4 text-center"
                >
                  <p className="font-playfair text-3xl font-semibold text-[var(--color-deep)]">
                    {item.value}
                  </p>
                  <p className="text-sm text-[var(--color-muted)] font-sans mt-1">{item.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
