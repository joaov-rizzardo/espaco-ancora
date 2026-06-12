# Research: Espaço Âncora — Landing Page

**Date**: 2026-06-11
**Phase**: 0 — Consolidação de decisões técnicas
**Status**: Complete — todas as decisões resolvidas via HOW.md fornecido pelo usuário

---

## Decisão 1: Framework e roteamento

**Decision**: Next.js 14 com App Router

**Rationale**: App Router permite Server Components por padrão, reduzindo JS enviado ao cliente. Seções de conteúdo estático (Hero, About, Services, FAQ) renderizam no servidor. Apenas componentes com estado (Navbar, Testimonials, FAQ accordion, ContactSection) recebem `'use client'`. Isso maximiza performance de carregamento inicial — crítico para visitantes móveis em conexão lenta.

**Alternatives considered**:
- Vite + React SPA: descartado — sem SSR/SSG nativo, piores scores de SEO e LCP
- Next.js Pages Router: descartado — App Router é a direção oficial do framework, e a constitution especifica App Router explicitamente

---

## Decisão 2: Estilização

**Decision**: Tailwind CSS 3.x com CSS custom properties centralizadas em `globals.css`

**Rationale**: Tailwind oferece velocidade de desenvolvimento com purge automático. CSS custom properties permitem referenciar as cores do design system com `text-[var(--color-sage)]` sem criar tokens Tailwind customizados, respeitando a regra da constitution de nunca usar valores hardcoded de cor.

**Alternatives considered**:
- CSS Modules: seria mais verboso para um design system com tantas variações; Tailwind é mais rápido para protótipos de portfólio
- Styled Components / Emotion: proibidos pela constitution (component libraries pesadas)

---

## Decisão 3: Animações

**Decision**: Framer Motion 11.x exclusivamente

**Rationale**: `whileInView` com `viewport={{ once: true }}` garante que animações disparam apenas uma vez ao entrar no viewport. `AnimatePresence` trata adequadamente as transições de entrada/saída no FAQ accordion e no carrossel. O hook `useReducedMotion()` do Framer Motion detecta `prefers-reduced-motion` nativamente.

**Alternatives considered**:
- CSS keyframes: proibidos pela constitution para animações de entrada
- GSAP: dependência adicional desnecessária; Framer Motion já cobre todos os casos

---

## Decisão 4: Formulário e validação

**Decision**: React Hook Form + Zod + @hookform/resolvers

**Rationale**: RHF tem re-renders mínimos (uncontrolled inputs). Zod provê inferência de tipos TypeScript a partir do schema, eliminando duplicação entre schema e tipos. O `zodResolver` conecta os dois sem boilerplate.

**Schema de validação**:
```ts
{
  name:    z.string().min(3, "Nome muito curto"),
  email:   z.string().email("Email inválido"),
  phone:   z.string().min(10, "Telefone inválido"),
  service: z.string().min(1, "Selecione um serviço"),
  message: z.string().min(20, "Mensagem muito curta (mín. 20 caracteres)")
}
```

**Alternatives considered**:
- Formik: mais verboso, re-renders desnecessários em formulários grandes
- HTML5 validation nativo: proibido pela constitution (`<form>` sem RHF não é permitido)

---

## Decisão 5: Testes unitários e de componente

**Decision**: Vitest + React Testing Library + jsdom

**Rationale**: Vitest é compatível com a configuração Vite/esbuild (usado internamente pelo Next.js 14 para testes), oferece hot-reloading de testes e API idêntica ao Jest. RTL incentiva testes orientados ao comportamento do usuário, não à implementação.

**Thresholds de cobertura**: 80% linhas/funções/statements, 75% branches — realistas para uma landing page com muitos componentes visuais de difícil cobertura de branches (ex: animações condicionais).

**Mocks necessários**:
- `IntersectionObserver` — não existe no jsdom; mockado no setup global
- `window.matchMedia` — não existe no jsdom; mockado para `prefers-reduced-motion`
- `next/navigation` — roteamento; mockado com stubs de `useRouter` e `usePathname`

**Alternatives considered**:
- Jest + Babel: mais lento; requer configuração adicional para TS e ESM
- @testing-library/user-event vs fireEvent: usar `userEvent` (mais próximo do comportamento real) para interações; `fireEvent` apenas para eventos que `userEvent` não cobre

---

## Decisão 6: Testes E2E

**Decision**: Playwright com Chromium desktop + iPhone 13 mobile

**Rationale**: Playwright testa o produto no browser real com JavaScript executando, animações ativas e scroll funcionando — o que RTL/jsdom não consegue. Os dois projetos (desktop/mobile) cobrem os breakpoints críticos do design. `reuseExistingServer` agiliza o loop de desenvolvimento local.

**Alternatives considered**:
- Cypress: sem suporte nativo a múltiplos projetos/dispositivos; depende do browser system
- Puppeteer: menos ergonômico que Playwright para múltiplos browsers

---

## Decisão 7: Componente WhatsApp

**Decision**: Botão fixo (`position: fixed`) com link `wa.me` e tooltip no hover

**Rationale**: O link `https://wa.me/11987654321?text=...` abre o WhatsApp (web ou app) diretamente. Pulso CSS (`animation: pulse`) chama atenção sem usar Framer Motion (pois é uma animação CSS contínua, não de entrada, compatível com a constitution). O tooltip de texto ("Falar Comigo") aparece no hover para contexto sem poluir a interface.

**Alternatives considered**:
- WhatsApp Business API: fora de escopo (sem backend real)
- QR Code: complexidade desnecessária para o contexto de portfólio

---

## Decisão 8: Ordem de implementação TDD

**Decision**: Seguir a ordem da constitution exatamente, com ciclo red-green-refactor por comportamento

**Rationale**: A ordem garante que dependências sejam construídas antes dos consumidores. `constants.ts` e `utils.ts` não têm dependências internas, então seus testes são escritos primeiro. Hooks dependem de utilitários. Componentes UI dependem de hooks e utilitários. Seções dependem de componentes UI.

**Ordem**:
1. Setup (create-next-app, instalação de dependências, config Vitest/Playwright)
2. globals.css → constants.ts → animations.ts → utils.ts
3. Componentes UI base (Button, Card, SectionTitle, AnimatedCounter, Toast)
4. Hooks (useIntersection, useCarousel)
5. layout.tsx (fontes, metadata)
6. Seções em ordem: Navbar → Hero → Stats → Sobre → Serviços → Como Funciona → Depoimentos → FAQ → Contato → CTA → Footer → WhatsAppButton
7. Revisão responsividade + acessibilidade
8. `next build` sem erros
