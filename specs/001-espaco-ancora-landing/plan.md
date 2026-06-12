# Implementation Plan: Espaço Âncora — Landing Page

**Branch**: `001-espaco-ancora-landing` | **Date**: 2026-06-11 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/001-espaco-ancora-landing/spec.md`

---

## Summary

Landing page de página única para o consultório fictício Espaço Âncora, construída com Next.js 14 App Router e TypeScript strict. O objetivo é converter visitantes em pacientes via WhatsApp ou formulário de contato, estabelecendo credibilidade da profissional, explicando os serviços e removendo objeções. O projeto também serve como peça de portfólio freelance demonstrando domínio de UI/UX, TDD e performance em Next.js.

---

## Technical Context

**Language/Version**: TypeScript 5.x (strict mode)

**Primary Dependencies**:
- Next.js 14 (App Router) — framework
- Tailwind CSS 3.x — estilização via CSS custom properties
- Framer Motion 11.x — todas as animações de entrada e interação
- Lucide React (latest) — biblioteca exclusiva de ícones
- React Hook Form + Zod + @hookform/resolvers — formulário com validação
- next/font/google — Playfair Display (títulos) + DM Sans (corpo)
- clsx + tailwind-merge — utilitário `cn()` para classes condicionais
- Vitest + @vitejs/plugin-react — testes unitários e de componente
- @testing-library/react + @testing-library/jest-dom — assertions de DOM
- Playwright — testes E2E em Chromium desktop e iPhone 13 mobile

**Storage**: N/A — sem backend real; formulário simula envio com `setTimeout` e exibe toast; dados em `constants.ts`

**Testing**:
- Unitários: Vitest (jsdom), cobertura mínima 80% linhas/funções/statements, 75% branches
- Componentes: React Testing Library com mocks de IntersectionObserver e matchMedia
- E2E: Playwright em Chromium (desktop) e iPhone 13 (mobile), baseURL `http://localhost:3000`

**Target Platform**: Navegadores modernos (Chrome, Safari, Firefox), mobile-first — telas de 375px, 768px e 1280px

**Project Type**: Web application — single-page landing page (Next.js App Router, Server Components por padrão, `'use client'` apenas onde há estado)

**Performance Goals**: Conteúdo principal (nome, especialidade, CTA) visível sem depender do carregamento de imagens; `next build` sem erros TypeScript/ESLint

**Constraints**:
- Página única (sem rotas adicionais)
- Sem integração real com backend, CRM ou WhatsApp Business API
- Todos os dados são fictícios e centralizados em `constants.ts`
- Proibido: `any` no TypeScript; `console.log` no código final; component libraries pesadas; `localStorage`/`sessionStorage`
- Animações DEVEM respeitar `prefers-reduced-motion`

**Scale/Scope**: ~20 componentes, ~30 arquivos de teste, 11 seções de página, ~4.000 linhas de código total estimadas

---

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-checked after Phase 1 design.*

| Gate | Status | Notes |
|------|--------|-------|
| Stack obrigatória | ✅ Pass | Next.js 14 + TS strict + Tailwind + Framer Motion + Lucide + RHF+Zod + next/font |
| Proibições de stack | ✅ Pass | Nenhum Bootstrap/MUI/Chakra/jQuery planejado |
| Estrutura de pastas | ✅ Pass | `/src/app`, `/src/components/sections`, `/src/components/ui`, `/src/lib`, `/src/types`, `/src/hooks` — exatamente como especificado |
| Design system centralizado | ✅ Pass | Cores via CSS custom properties em `globals.css`; sem valores hardcoded |
| Dados fictícios centralizados | ✅ Pass | Todo conteúdo textual vem de `constants.ts` |
| `use client` controlado | ✅ Pass | Apenas componentes com `useState`/`useEffect`; seções são Server Components |
| Acessibilidade mínima | ✅ Pass | `aria-label`, `role`, skip link, foco visível, `prefers-reduced-motion` cobertos nos testes |
| Responsividade obrigatória | ✅ Pass | Testado em 375px (iPhone SE), 768px (iPad), 1280px (desktop) via Playwright |
| Sem `console.log` | ✅ Pass | Coberto pelo checklist de entrega |
| `next build` sem erros | ✅ Pass | Coberto pelo checklist de entrega e `tsc --noEmit` no CI |

**Resultado**: Nenhuma violação. Projeto aprovado para implementação.

---

## Project Structure

### Documentation (this feature)

```text
specs/001-espaco-ancora-landing/
├── plan.md              ← Este arquivo
├── research.md          ← Decisões técnicas consolidadas (Phase 0)
├── data-model.md        ← Entidades, interfaces TypeScript, schemas Zod
├── quickstart.md        ← Guia de validação end-to-end
├── contracts/
│   ├── contact-form.md  ← Schema de validação do formulário
│   └── whatsapp.md      ← Contrato do link e mensagem pré-preenchida
└── tasks.md             ← Tarefas de implementação (gerado por /speckit-tasks)
```

### Source Code (repository root)

```text
src/
├── app/
│   ├── layout.tsx          ← metadata global, next/font, body className
│   ├── page.tsx            ← composição pura (imports de seções)
│   └── globals.css         ← CSS custom properties, reset, utilitários
├── components/
│   ├── sections/
│   │   ├── Navbar.tsx
│   │   ├── HeroSection.tsx
│   │   ├── StatsSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── ServicesSection.tsx
│   │   ├── HowItWorksSection.tsx
│   │   ├── TestimonialsSection.tsx
│   │   ├── FaqSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── CtaSection.tsx
│   │   └── Footer.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── Card.tsx
│       ├── SectionTitle.tsx
│       ├── AnimatedCounter.tsx
│       ├── WhatsAppButton.tsx
│       └── Toast.tsx
├── lib/
│   ├── constants.ts
│   ├── animations.ts
│   └── utils.ts
├── types/
│   └── index.ts
└── hooks/
    ├── useIntersection.ts
    └── useCarousel.ts

__tests__/
├── unit/
│   ├── lib/
│   │   ├── utils.test.ts
│   │   └── constants.test.ts
│   └── hooks/
│       ├── useCarousel.test.ts
│       └── useIntersection.test.ts
├── components/
│   ├── ui/
│   │   ├── Button.test.tsx
│   │   ├── AnimatedCounter.test.tsx
│   │   └── Toast.test.tsx
│   └── sections/
│       ├── Navbar.test.tsx
│       ├── FaqSection.test.tsx
│       ├── ContactSection.test.tsx
│       └── TestimonialsSection.test.tsx
└── e2e/
    ├── navigation.spec.ts
    ├── contact-form.spec.ts
    ├── whatsapp.spec.ts
    └── carousel.spec.ts
```

**Structure Decision**: Opção 1 adaptada (single project). Toda lógica de UI está em `/src`; testes em `/__tests__` (fora do src para não contaminar o build). Sem separação backend/frontend pois não há backend real.

---

## Complexity Tracking

> Nenhuma violação detectada na Constitution Check. Seção não aplicável.
