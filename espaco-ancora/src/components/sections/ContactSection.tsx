'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Phone, Mail, MapPin, Clock, AtSign } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Toast } from '@/components/ui/Toast'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { CONTACT, SERVICE_OPTIONS } from '@/lib/constants'
import { whatsappLink } from '@/lib/utils'

const schema = z.object({
  name: z.string().min(3, 'Nome muito curto'),
  email: z.string().email('Email inválido'),
  phone: z.string().min(10, 'Telefone inválido'),
  service: z.string().min(1, 'Selecione um serviço'),
  message: z.string().min(20, 'Mensagem muito curta (mín. 20 caracteres)'),
})

type FormData = z.infer<typeof schema>

export default function ContactSection() {
  const [submitting, setSubmitting] = useState(false)
  const [toast, setToast] = useState<{ message: string; variant: 'success' | 'error' } | null>(
    null
  )

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  function onSubmit() {
    setSubmitting(true)
    setTimeout(() => {
      setSubmitting(false)
      setToast({ message: 'Mensagem enviada! Retornaremos em até 24h.', variant: 'success' })
      reset()
    }, 1500)
  }

  const waLink = whatsappLink(CONTACT.phone, CONTACT.whatsappMessage)

  return (
    <>
      {toast && (
        <Toast
          message={toast.message}
          variant={toast.variant}
          onClose={() => setToast(null)}
        />
      )}

      <section
        id="contato"
        role="region"
        aria-label="Contato"
        className="section-padding bg-[var(--color-sage-light)]"
      >
        <div className="container-main">
          <SectionTitle
            badge="Entre em contato"
            title="Vamos conversar?"
            subtitle="Tire suas dúvidas ou agende sua consulta de acolhimento gratuita."
          />

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="bg-white rounded-2xl p-8 shadow-[0_4px_24px_rgba(44,62,53,0.08)] flex flex-col gap-5"
            >
              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-[var(--color-deep)] font-sans mb-1.5"
                >
                  Nome completo <span aria-hidden="true">*</span>
                </label>
                <input
                  id="name"
                  type="text"
                  autoComplete="name"
                  {...register('name')}
                  className="w-full px-4 py-3 rounded-lg border border-[var(--color-border)] text-[var(--color-deep)] font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)] focus:border-transparent"
                />
                {errors.name && (
                  <p role="alert" className="mt-1 text-xs text-red-500 font-sans">
                    {errors.name.message}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-[var(--color-deep)] font-sans mb-1.5"
                >
                  E-mail <span aria-hidden="true">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  {...register('email')}
                  className="w-full px-4 py-3 rounded-lg border border-[var(--color-border)] text-[var(--color-deep)] font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)] focus:border-transparent"
                />
                {errors.email && (
                  <p role="alert" className="mt-1 text-xs text-red-500 font-sans">
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-[var(--color-deep)] font-sans mb-1.5"
                >
                  Telefone <span aria-hidden="true">*</span>
                </label>
                <input
                  id="phone"
                  type="tel"
                  autoComplete="tel"
                  {...register('phone')}
                  className="w-full px-4 py-3 rounded-lg border border-[var(--color-border)] text-[var(--color-deep)] font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)] focus:border-transparent"
                />
                {errors.phone && (
                  <p role="alert" className="mt-1 text-xs text-red-500 font-sans">
                    {errors.phone.message}
                  </p>
                )}
              </div>

              {/* Service */}
              <div>
                <label
                  htmlFor="service"
                  className="block text-sm font-medium text-[var(--color-deep)] font-sans mb-1.5"
                >
                  Serviço de interesse <span aria-hidden="true">*</span>
                </label>
                <select
                  id="service"
                  {...register('service')}
                  className="w-full px-4 py-3 rounded-lg border border-[var(--color-border)] text-[var(--color-deep)] font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)] focus:border-transparent bg-white"
                >
                  <option value="">Selecione...</option>
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                {errors.service && (
                  <p role="alert" className="mt-1 text-xs text-red-500 font-sans">
                    {errors.service.message}
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-[var(--color-deep)] font-sans mb-1.5"
                >
                  Mensagem <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="message"
                  rows={5}
                  {...register('message')}
                  className="w-full px-4 py-3 rounded-lg border border-[var(--color-border)] text-[var(--color-deep)] font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)] focus:border-transparent resize-none"
                />
                {errors.message && (
                  <p role="alert" className="mt-1 text-xs text-red-500 font-sans">
                    {errors.message.message}
                  </p>
                )}
              </div>

              <Button type="submit" variant="primary" size="md" loading={submitting}>
                Enviar mensagem
              </Button>
            </form>

            {/* Contact info */}
            <div className="flex flex-col gap-6 justify-center">
              <div className="flex items-start gap-4">
                <Phone className="h-5 w-5 text-[var(--color-sage)] mt-0.5 flex-shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-medium text-[var(--color-deep)] font-sans">
                    {CONTACT.phoneFormatted}
                  </p>
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[var(--color-sage)] hover:underline font-sans"
                  >
                    Falar pelo WhatsApp →
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="h-5 w-5 text-[var(--color-sage)] mt-0.5 flex-shrink-0" aria-hidden="true" />
                <p className="text-[var(--color-muted)] font-sans text-sm">{CONTACT.email}</p>
              </div>

              <div className="flex items-start gap-4">
                <MapPin className="h-5 w-5 text-[var(--color-sage)] mt-0.5 flex-shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-[var(--color-deep)] font-sans text-sm">{CONTACT.address}</p>
                  <p className="text-[var(--color-muted)] font-sans text-sm">
                    {CONTACT.neighborhood}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="h-5 w-5 text-[var(--color-sage)] mt-0.5 flex-shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-[var(--color-deep)] font-sans text-sm">
                    {CONTACT.hours.weekdays}
                  </p>
                  <p className="text-[var(--color-muted)] font-sans text-sm">
                    {CONTACT.hours.saturday}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <AtSign className="h-5 w-5 text-[var(--color-sage)] mt-0.5 flex-shrink-0" aria-hidden="true" />
                <p className="text-[var(--color-muted)] font-sans text-sm">{CONTACT.instagram}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
