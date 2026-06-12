import { describe, it, expect } from 'vitest'
import { cn, formatPhone, whatsappLink } from '@/lib/utils'

describe('cn()', () => {
  it('combina classes corretamente', () => {
    expect(cn('foo', 'bar')).toBe('foo bar')
  })

  it('remove classes falsas', () => {
    expect(cn('foo', false && 'bar', undefined, null, '')).toBe('foo')
  })

  it('resolve conflitos tailwind (última classe vence)', () => {
    const result = cn('text-red-500', 'text-blue-500')
    expect(result).toBe('text-blue-500')
  })

  it('suporta condicionais com objeto', () => {
    expect(cn({ 'text-green-500': true, 'text-red-500': false })).toBe('text-green-500')
  })
})

describe('formatPhone()', () => {
  it('formata 11 dígitos corretamente', () => {
    expect(formatPhone('11987654321')).toBe('(11) 98765-4321')
  })

  it('formata 10 dígitos corretamente', () => {
    expect(formatPhone('1198765432')).toBe('(11) 9876-5432')
  })

  it('retorna o valor original se inválido', () => {
    expect(formatPhone('123')).toBe('123')
    expect(formatPhone('')).toBe('')
  })
})

describe('whatsappLink()', () => {
  it('gera URL com número correto', () => {
    const url = whatsappLink('11987654321', 'Olá!')
    expect(url).toContain('11987654321')
  })

  it('encoda a mensagem na URL', () => {
    const url = whatsappLink('11987654321', 'Olá, tudo bem?')
    expect(url).toContain('wa.me')
    expect(url).toContain('text=')
    expect(url).not.toContain(' ')
  })

  it('retorna URL válida com formato wa.me', () => {
    const url = whatsappLink('11987654321', 'Teste')
    expect(url).toMatch(/^https:\/\/wa\.me\/\d+\?text=.+/)
  })
})
