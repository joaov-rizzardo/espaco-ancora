'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { TESTIMONIALS } from '@/lib/constants'
import { useCarousel } from '@/hooks/useCarousel'

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} estrelas`}>
      {Array.from({ length: rating }).map((_, i) => (
        <span key={i} className="text-[var(--color-accent)] text-sm" aria-hidden="true">
          ★
        </span>
      ))}
    </div>
  )
}

export default function TestimonialsSection() {
  const { current, next, prev, goTo, pause, resume } = useCarousel(TESTIMONIALS.length, {
    autoplay: true,
    interval: 4000,
  })

  const testimonial = TESTIMONIALS[current]

  return (
    <section
      id="depoimentos"
      role="region"
      aria-label="Depoimentos"
      className="section-padding bg-[var(--color-sage-light)]"
    >
      <div className="container-main">
        <SectionTitle
          badge="O que dizem os pacientes"
          title="Histórias de transformação"
          subtitle="Palavras de quem viveu o processo."
        />

        <div
          className="relative max-w-2xl mx-auto"
          onMouseEnter={pause}
          onMouseLeave={resume}
        >
          <AnimatePresence>
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 80 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -80 }}
              transition={{ duration: 0.35 }}
              className="bg-white rounded-2xl p-8 shadow-[0_4px_24px_rgba(44,62,53,0.08)]"
            >
              {/* Decorative quote */}
              <span
                className="block font-playfair text-6xl text-[var(--color-sage-light)] leading-none mb-2 -mt-2"
                aria-hidden="true"
              >
                &ldquo;
              </span>

              <p className="text-[var(--color-deep)] leading-relaxed mb-6 font-sans">
                {testimonial.text}
              </p>

              <div className="flex items-center justify-between flex-wrap gap-3">
                <div>
                  <p className="font-medium text-[var(--color-deep)] font-sans">
                    {testimonial.author}
                  </p>
                  <StarRating rating={testimonial.rating} />
                </div>
                <p className="text-sm italic text-[var(--color-muted)] font-sans">
                  {testimonial.monthsInTherapy} meses em terapia
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-between mt-6">
            <button
              type="button"
              onClick={prev}
              aria-label="Depoimento anterior"
              className="p-2 rounded-full text-[var(--color-sage)] hover:bg-white transition-colors"
            >
              <ChevronLeft className="h-6 w-6" aria-hidden="true" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-pressed={i === current}
                  aria-label={`Ir para depoimento ${i + 1}`}
                  onClick={() => goTo(i)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    i === current
                      ? 'bg-[var(--color-sage)]'
                      : 'bg-[var(--color-muted)] opacity-40'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={next}
              aria-label="Próximo depoimento"
              className="p-2 rounded-full text-[var(--color-sage)] hover:bg-white transition-colors"
            >
              <ChevronRight className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
