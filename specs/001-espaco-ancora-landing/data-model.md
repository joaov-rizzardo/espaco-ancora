# Data Model: Espaço Âncora — Landing Page

**Date**: 2026-06-11
**Source**: `specs/001-espaco-ancora-landing/spec.md` + constitution

---

## Entidades

Todas as entidades são dados fictícios em memória, centralizados em `src/lib/constants.ts`. Não há persistência ou banco de dados.

---

### Professional

Representa a psicóloga fictícia.

```typescript
interface Professional {
  name: string           // "Dra. Camila Rodrigues"
  crp: string            // "CRP 06/142857"
  title: string          // "Psicóloga Clínica"
  specialization: string // "Terapia Cognitivo-Comportamental (TCC)"
  bio: string            // parágrafo de apresentação
  education: Education[] // lista de formações
  yearsOfExperience: number // 8
  patientsServed: number    // 500
  satisfactionRate: number  // 98 (percentual)
  modalityCount: number     // 2
}

interface Education {
  title: string     // ex: "Graduação em Psicologia"
  institution: string
}
```

---

### Service

Representa uma modalidade de atendimento.

```typescript
interface Service {
  id: string          // slug único: "individual" | "anxiety" | "depression" | "personal-growth"
  icon: string        // nome do ícone Lucide: "Heart" | "Wind" | "Sun" | "Sprout"
  title: string       // "Psicoterapia Individual"
  description: string // descrição em linguagem acessível
  duration: string    // "50 min"
  modality: string    // "Presencial ou Online"
}
```

**Constraint**: Exatamente 4 serviços (coberto por `constants.test.ts`).

---

### Testimonial

Representa um depoimento fictício de paciente.

```typescript
interface Testimonial {
  id: string         // slug: "ana-paula" | "ricardo" | "fernanda" | "marcos"
  text: string       // depoimento entre 80 e 150 palavras
  author: string     // nome fictício abreviado: "Ana Paula M."
  monthsInTherapy: number // 6 | 8 | 12 | 4
  rating: number     // 5 (todos com rating máximo)
}
```

**Constraint**: Exatamente 4 depoimentos (coberto por `constants.test.ts`).

---

### FaqItem

Representa um par pergunta-resposta do accordion.

```typescript
interface FaqItem {
  id: string       // slug único
  question: string
  answer: string
}
```

**Constraint**: Exatamente 6 itens, cobrindo: primeira consulta, frequência, terapia online, sigilo, valores, duração do processo (coberto por `constants.test.ts`).

---

### ContactInfo

Dados de contato exibidos na seção Contato e Rodapé.

```typescript
interface ContactInfo {
  phone: string        // "11987654321" (apenas dígitos — formatado por formatPhone())
  phoneFormatted: string // "(11) 98765-4321"
  email: string        // "contato@espacoancora.com.br"
  address: string      // "Rua Haddock Lobo, 595 — Sala 112"
  neighborhood: string // "Cerqueira César, São Paulo/SP"
  instagram: string    // "@espacoancora.psi"
  hours: BusinessHours
  whatsappMessage: string // mensagem pré-preenchida no link wa.me
}

interface BusinessHours {
  weekdays: string  // "Seg a Sex: 8h às 20h"
  saturday: string  // "Sáb: 8h às 13h"
}
```

---

### ContactFormData

Schema Zod do formulário de contato. Define tanto a validação em runtime quanto o tipo TypeScript via inferência.

```typescript
// Schema Zod (fonte da verdade)
const contactFormSchema = z.object({
  name:    z.string().min(3, "Nome muito curto"),
  email:   z.string().email("Email inválido"),
  phone:   z.string().min(10, "Telefone inválido"),
  service: z.string().min(1, "Selecione um serviço"),
  message: z.string().min(20, "Mensagem muito curta (mín. 20 caracteres)")
})

// Tipo inferido
type ContactFormData = z.infer<typeof contactFormSchema>
```

**Opções de serviço no select**:
```typescript
const SERVICE_OPTIONS = [
  "Psicoterapia Individual",
  "Terapia para Ansiedade",
  "Acompanhamento para Depressão",
  "Desenvolvimento Pessoal",
  "Não sei ainda"
]
```

---

### NavLink

```typescript
interface NavLink {
  label: string   // "Sobre"
  href: string    // "#sobre" (âncora)
}
```

**Constraint**: Links devem usar âncoras para smooth scroll; nenhum link navega para outra página.

---

### Step (How It Works)

```typescript
interface Step {
  number: number   // 1 | 2 | 3 | 4
  title: string
  description: string
}
```

---

## Relacionamentos

```
Professional ──── Education[] (has-many)
Professional ──── Stat[] (derivado: yearsOfExperience, patientsServed, satisfactionRate, modalityCount)
Service[] (4 itens, sem relação entre si)
Testimonial[] (4 itens, sem relação com Service)
FaqItem[] (6 itens, sem relação entre si)
Step[] (4 itens, sequência ordenada)
ContactInfo (singleton)
NavLink[] (5 itens: Sobre, Serviços, Como Funciona, Depoimentos, Contato)
```

---

## Regras de validação

| Campo | Regra | Mensagem de erro |
|-------|-------|-----------------|
| name | min 3 caracteres | "Nome muito curto" |
| email | formato válido | "Email inválido" |
| phone | min 10 dígitos | "Telefone inválido" |
| service | não vazio | "Selecione um serviço" |
| message | min 20 caracteres | "Mensagem muito curta (mín. 20 caracteres)" |

Erros são exibidos inline abaixo do campo, em português, após tentativa de submit.

---

## Invariantes de negócio

- Exatamente 4 serviços — testado em `constants.test.ts`
- Exatamente 4 depoimentos — testado em `constants.test.ts`
- Exatamente 6 perguntas no FAQ — testado em `constants.test.ts`
- Número de WhatsApp com 11 dígitos — testado em `constants.test.ts`
- Email com formato válido — testado em `constants.test.ts`
- Cada serviço tem `title`, `description`, `duration` e `modality` — testado em `constants.test.ts`
- Cada depoimento tem `name`, `text` e `monthsInTherapy` — testado em `constants.test.ts`
- Cada item do FAQ tem `question` e `answer` — testado em `constants.test.ts`
