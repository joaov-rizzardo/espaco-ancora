'use client'

import { motion } from 'framer-motion'
import { Heart, Wind, Sun, Sprout, LucideIcon } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { SERVICES } from '@/lib/constants'
import { fadeInUp, staggerContainer } from '@/lib/animations'
import type { Service } from '@/types'

const ICON_MAP: Record<string, LucideIcon> = {
  Heart,
  Wind,
  Sun,
  Sprout,
}

function ServiceCard({ service }: { service: Service }) {
  const Icon = ICON_MAP[service.icon] || Heart

  return (
    <motion.div variants={fadeInUp}>
      <Card className="h-full flex flex-col">
        <Icon className="h-8 w-8 text-[var(--color-sage)] mb-4" aria-hidden="true" />
        <h3 className="text-lg font-medium text-[var(--color-deep)] font-sans mb-3">
          {service.title}
        </h3>
        <p className="text-[var(--color-muted)] text-sm leading-[1.7] flex-1 font-sans">
          {service.description}
        </p>
        <div className="flex flex-wrap gap-2 mt-4">
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[var(--color-sage-light)] text-[var(--color-sage)] text-xs font-medium font-sans">
            ⏱ {service.duration}
          </span>
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[var(--color-sage-light)] text-[var(--color-sage)] text-xs font-medium font-sans">
            📍 {service.modality}
          </span>
        </div>
      </Card>
    </motion.div>
  )
}

export default function ServicesSection() {
  return (
    <section
      id="servicos"
      role="region"
      aria-label="Serviços"
      className="bg-[var(--color-sage-light)] section-padding"
    >
      <div className="container-main">
        <SectionTitle
          badge="Como posso ajudar"
          title="Áreas de atendimento"
          subtitle="Cada processo terapêutico é único. Conheça as principais áreas em que atuo."
        />

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: '-80px' }}
          className="grid sm:grid-cols-2 gap-6"
        >
          {SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
