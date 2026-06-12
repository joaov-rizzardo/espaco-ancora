import { describe, it, expect } from 'vitest'
import { CONTACT, SERVICES, TESTIMONIALS, FAQ, PROFESSIONAL, NAV_LINKS, STEPS } from '@/lib/constants'

describe('CONTACT', () => {
  it('whatsapp tem 11 dígitos', () => {
    expect(CONTACT.phone).toHaveLength(11)
    expect(/^\d+$/.test(CONTACT.phone)).toBe(true)
  })

  it('email tem formato válido', () => {
    expect(CONTACT.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)
  })

  it('possui mensagem de whatsapp', () => {
    expect(CONTACT.whatsappMessage.length).toBeGreaterThan(0)
  })
})

describe('PROFESSIONAL', () => {
  it('tem nome completo', () => {
    expect(PROFESSIONAL.name.length).toBeGreaterThan(0)
  })

  it('tem CRP no formato correto', () => {
    expect(PROFESSIONAL.crp).toMatch(/^CRP \d{2}\/\d+$/)
  })
})

describe('SERVICES', () => {
  it('tem exatamente 4 serviços', () => {
    expect(SERVICES).toHaveLength(4)
  })

  it('cada serviço tem title', () => {
    SERVICES.forEach((s) => expect(s.title.length).toBeGreaterThan(0))
  })

  it('cada serviço tem description', () => {
    SERVICES.forEach((s) => expect(s.description.length).toBeGreaterThan(0))
  })

  it('cada serviço tem duration', () => {
    SERVICES.forEach((s) => expect(s.duration.length).toBeGreaterThan(0))
  })

  it('cada serviço tem modality', () => {
    SERVICES.forEach((s) => expect(s.modality.length).toBeGreaterThan(0))
  })

  it('cada serviço tem ícone', () => {
    SERVICES.forEach((s) => expect(s.icon.length).toBeGreaterThan(0))
  })
})

describe('TESTIMONIALS', () => {
  it('tem exatamente 4 depoimentos', () => {
    expect(TESTIMONIALS).toHaveLength(4)
  })

  it('cada depoimento tem name', () => {
    TESTIMONIALS.forEach((t) => expect(t.author.length).toBeGreaterThan(0))
  })

  it('cada depoimento tem text', () => {
    TESTIMONIALS.forEach((t) => expect(t.text.length).toBeGreaterThan(0))
  })

  it('cada depoimento tem monthsInTherapy', () => {
    TESTIMONIALS.forEach((t) => expect(t.monthsInTherapy).toBeGreaterThan(0))
  })

  it('cada depoimento tem rating 5', () => {
    TESTIMONIALS.forEach((t) => expect(t.rating).toBe(5))
  })
})

describe('FAQ', () => {
  it('tem exatamente 6 perguntas', () => {
    expect(FAQ).toHaveLength(6)
  })

  it('cada item tem question', () => {
    FAQ.forEach((f) => expect(f.question.length).toBeGreaterThan(0))
  })

  it('cada item tem answer', () => {
    FAQ.forEach((f) => expect(f.answer.length).toBeGreaterThan(0))
  })
})

describe('NAV_LINKS', () => {
  it('tem 5 links de navegação', () => {
    expect(NAV_LINKS).toHaveLength(5)
  })

  it('cada link tem label e href', () => {
    NAV_LINKS.forEach((l) => {
      expect(l.label.length).toBeGreaterThan(0)
      expect(l.href).toMatch(/^#/)
    })
  })
})

describe('STEPS', () => {
  it('tem 4 passos', () => {
    expect(STEPS).toHaveLength(4)
  })

  it('cada passo tem número sequencial', () => {
    STEPS.forEach((s, i) => expect(s.number).toBe(i + 1))
  })

  it('cada passo tem title e description', () => {
    STEPS.forEach((s) => {
      expect(s.title.length).toBeGreaterThan(0)
      expect(s.description.length).toBeGreaterThan(0)
    })
  })
})
