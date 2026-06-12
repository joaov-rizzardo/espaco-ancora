# Espaço Âncora Psicologia Constitution

## Core Principles

### I. Stack Obrigatória
Framework: Next.js 14 com App Router; Linguagem: TypeScript strict mode; Estilização: Tailwind CSS + CSS Modules para componentes complexos; Animações: Framer Motion exclusivamente (não usar CSS keyframes para animações de entrada); Ícones: Lucide React (sem outras libs de ícones); Formulários: React Hook Form + Zod; Fontes: `next/font/google` — Playfair Display + DM Sans.

Proibido: Bootstrap, Material UI, Chakra ou qualquer component library pesada; jQuery; `<form>` HTML nativo sem React Hook Form; `any` no TypeScript; `localStorage` ou `sessionStorage`; dependências sem justificativa explícita.

### II. Estrutura de Pastas Rígida
Seguir rigorosamente a estrutura abaixo. Não criar pastas fora deste padrão sem aviso explícito:

```
/src
  /app
    layout.tsx          → fonte global, metadata, providers
    page.tsx            → composição de seções (apenas imports)
    globals.css         → variáveis CSS, reset, utilitários base
  /components
    /sections           → uma pasta por seção da página
      Navbar.tsx | HeroSection.tsx | AboutSection.tsx | ServicesSection.tsx
      HowItWorksSection.tsx | TestimonialsSection.tsx | FaqSection.tsx
      ContactSection.tsx | Footer.tsx
    /ui                 → componentes reutilizáveis sem lógica de negócio
      Button.tsx | Card.tsx | SectionTitle.tsx | WhatsAppButton.tsx | AnimatedCounter.tsx
  /lib
    constants.ts        → TODOS os textos e dados fictícios centralizados aqui
    animations.ts       → variantes do Framer Motion reutilizáveis
    utils.ts            → funções utilitárias (cn, formatPhone, etc.)
  /types
    index.ts            → interfaces e types globais
/docs
  architecture.md       → decisões de arquitetura
  progress.md           → checklist de progresso com [ ] checkboxes
```

### III. Design System Centralizado (NON-NEGOTIABLE)
Usar SEMPRE as variáveis CSS — nunca valores hardcoded de cor. Paleta definida em `globals.css`:

```css
:root {
  --color-sage:          #7C9E8A;   /* primária — verde sage acolhedor */
  --color-sage-dark:     #5A7A67;   /* hover, active */
  --color-sage-light:    #EAF2EE;   /* backgrounds de seção */
  --color-warm-white:    #FAFAF8;   /* fundo principal da página */
  --color-deep:          #2C3E35;   /* textos principais */
  --color-muted:         #6B7280;   /* textos secundários */
  --color-accent:        #C9A882;   /* dourado — CTAs, destaques */
  --color-accent-light:  #F5EDE2;   /* fundo de cards de destaque */
  --color-white:         #FFFFFF;
  --color-border:        #E5E7EB;
}
```

Tipografia: Playfair Display (400, 600) para h1/h2/citações; DM Sans (300, 400, 500) para todo o resto.
Escala: h1 3.5rem (mobile 2.25rem) | h2 2.25rem (mobile 1.75rem) | h3 1.25rem | body 1rem/1.75 | small 0.875rem.
Container: máx 1200px, padding horizontal 1.5rem. Seções: padding vertical mín 5rem (mobile 3rem).
Elemento assinatura: linha curva SVG orgânica em `--color-sage` opacidade 0.15 em Hero, Sobre e CTA Final — `position: absolute`, `pointer-events: none`, `aria-hidden="true"`.

### IV. Dados Fictícios Centralizados
TODO texto exibido na página DEVE vir de `constants.ts`. Nunca hardcodar string de conteúdo diretamente no JSX.

Profissional: Dra. Camila Rodrigues | CRP 06/142857 | 8+ anos de experiência em TCC | São Paulo + online.
Contato: WhatsApp 11987654321 | email contato@espacoancora.com.br | @espacoancora.psi | Rua Haddock Lobo, 595 — Sala 112, Cerqueira César.
Serviços (4 cards): Psicoterapia Individual, Terapia para Ansiedade, Acompanhamento para Depressão, Desenvolvimento Pessoal — todos 50 min, presencial ou online.
Depoimentos: 4 pacientes fictícios (Ana Paula M., Ricardo S., Fernanda L., Marcos T.).
FAQ: 6 perguntas cobrindo primeira consulta, frequência, terapia online, sigilo, valores, duração do processo.

### V. Padrões de Código Estritos
TypeScript: sem `any`, interfaces tipadas para todas as props.
Componentes: named exports com interface Props explícita; máx 150 linhas por arquivo — extrair sub-componentes se necessário; sem lógica duplicada (abstrair em hooks/utilitários).
CSS: usar `cn()` de `utils.ts` para classes condicionais; sem `style={{}}` inline exceto valores dinâmicos impossíveis no Tailwind; variáveis CSS via `text-[var(--color-sage)]`.
Animações: variantes definidas em `animations.ts` (fadeInUp, fadeInLeft, staggerContainer, scaleIn); sempre `whileInView` com `viewport={{ once: true, margin: "-80px" }}`; respeitar `prefers-reduced-motion`.
Proibido: `console.log` no código final; erros de TypeScript ou ESLint ao commitar; criar arquivo sem verificar se já existe similar em `/components/ui`.

## Seções da Página (ordem obrigatória)

Ordem obrigatória de 11 seções:
1. **Navbar** — logo Playfair Display, links âncora, CTA sage, scroll: transparent → white/shadow após 80px, hamburger + drawer Framer Motion no mobile.
2. **Hero** — badge CRP + h1 Playfair + 2 CTAs (esq) | card flutuante com placeholder foto (dir) | blob SVG sage-light | stagger 0.15s.
3. **Stats** — fundo sage-light, 4 `AnimatedCounter` via IntersectionObserver, grid 4 col desktop / 2 col mobile.
4. **Sobre** — 2 colunas foto portrait aspect-ratio 3/4 + formações com `CheckCircle` Lucide em sage.
5. **Serviços** — fundo sage-light, grid 2×2 desktop, cards brancos com hover translateY(-4px) + sombra.
6. **Como Funciona** — 4 passos numerados, linha conectora animada CSS (desktop), vertical com linha à esquerda (mobile).
7. **Depoimentos** — carrossel com autoplay 3s, pausar no hover, `useState`/`useEffect` SEM lib externa, dots + setas ChevronLeft/Right.
8. **FAQ** — accordion AnimatePresence, ChevronDown rotaciona 180°, apenas 1 item aberto por vez.
9. **Contato** — 2 colunas: formulário RHF+Zod (Nome, Email, Telefone, Serviço, Mensagem) + infos de contato | submit com loading + toast fake.
10. **Footer** — logo + tagline + 3 colunas (links, contato, redes) | copyright + CRP | fundo `--color-deep`.
11. **WhatsAppButton** — fixed bottom-6 right-6 z-50, SVG #25D366, tooltip hover, pulso suave, link `wa.me`.

## Performance, SEO e Responsividade

SEO: metadata completa em `layout.tsx` com title, description, keywords pt-BR, OpenGraph tipo website locale pt_BR.
Imagens: `next/image` com width/height/alt obrigatórios; `loading="lazy"` fora do viewport inicial.
`use client`: apenas em componentes com hooks de estado/efeito — seções são Server Components por padrão.
Responsividade obrigatória testada em: 375px (iPhone SE), 768px (iPad), 1280px (desktop padrão).
Breakpoints: < sm (640px) coluna única + fonte reduzida | sm–lg grid 2 colunas | > lg layout completo.

## Fluxo de Desenvolvimento

Ordem obrigatória de implementação (registrar progresso em `docs/progress.md` com `[x]` ao concluir cada item):

1. Setup inicial (next, tailwind, dependências)
2. globals.css com variáveis CSS e reset
3. constants.ts com todos os dados fictícios
4. animations.ts com variantes do Framer Motion
5. Componentes UI base (Button, Card, SectionTitle)
6. layout.tsx com fontes e metadata
7–17. Seções na ordem: Navbar → Hero → Stats → Sobre → Serviços → Como Funciona → Depoimentos → FAQ → Contato → Footer → WhatsAppButton
18. Revisão de responsividade (375 / 768 / 1280px)
19. Revisão de acessibilidade (contraste, aria-labels, focus)
20. `next build` sem erros

## Governance

Esta constituição supersede todos os outros arquivos e decisões. Em caso de conflito, este arquivo sempre vence.

Todos os PRs e revisões devem verificar conformidade com os princípios acima. Complexidade adicional deve ser justificada explicitamente. Todos os dados exibidos são fictícios — nunca usar dados reais de pessoas ou empresas.

**Version**: 1.0.0 | **Ratified**: 2026-06-11 | **Last Amended**: 2026-06-11
