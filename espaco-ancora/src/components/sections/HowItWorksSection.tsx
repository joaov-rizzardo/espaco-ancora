'use client'

import { motion } from 'framer-motion'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { STEPS } from '@/lib/constants'
import { fadeInUp, staggerContainer } from '@/lib/animations'
import type { Step } from '@/types'

function StepItem({ step, isLast }: { step: Step; isLast: boolean }) {
  return (
    <motion.div variants={fadeInUp} className="flex flex-col items-center text-center relative">
      {/* Connector line (desktop) */}
      {!isLast && (
        <div
          className="hidden lg:block absolute top-6 left-1/2 w-full h-0 border-t-2 border-dashed border-[var(--color-sage)] opacity-40"
          aria-hidden="true"
        />
      )}

      {/* Step circle */}
      <div
        className="relative z-10 w-12 h-12 rounded-full bg-[var(--color-sage)] flex items-center justify-center shadow-md mb-4"
        aria-hidden="true"
      >
        <span className="font-playfair font-semibold text-white text-lg">{step.number}</span>
      </div>

      <h3 className="text-base font-medium text-[var(--color-deep)] font-sans mb-2">
        {step.title}
      </h3>
      <p className="text-sm text-[var(--color-muted)] font-sans leading-relaxed max-w-[200px]">
        {step.description}
      </p>
    </motion.div>
  )
}

export default function HowItWorksSection() {
  return (
    <section
      id="como-funciona"
      role="region"
      aria-label="Como funciona"
      className="section-padding"
    >
      <div className="container-main">
        <SectionTitle
          badge="O processo"
          title="Como funciona?"
          subtitle="Do primeiro contato à evolução contínua — um caminho simples e acolhedor."
        />

        {/* Desktop: horizontal with connectors */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: '-80px' }}
          className="hidden lg:grid grid-cols-4 gap-0"
        >
          {STEPS.map((step, i) => (
            <StepItem key={step.number} step={step} isLast={i === STEPS.length - 1} />
          ))}
        </motion.div>

        {/* Mobile: vertical with left line */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: '-80px' }}
          className="lg:hidden flex flex-col gap-8 relative"
        >
          {/* Vertical line */}
          <div
            className="absolute left-6 top-0 bottom-0 w-0 border-l-2 border-dashed border-[var(--color-sage)] opacity-40"
            aria-hidden="true"
          />

          {STEPS.map((step) => (
            <motion.div key={step.number} variants={fadeInUp} className="flex gap-6 pl-0">
              <div className="relative z-10 flex-shrink-0 w-12 h-12 rounded-full bg-[var(--color-sage)] flex items-center justify-center shadow-md">
                <span className="font-playfair font-semibold text-white text-lg">
                  {step.number}
                </span>
              </div>
              <div className="flex-1 pt-2">
                <h3 className="text-base font-medium text-[var(--color-deep)] font-sans mb-1">
                  {step.title}
                </h3>
                <p className="text-sm text-[var(--color-muted)] font-sans leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
