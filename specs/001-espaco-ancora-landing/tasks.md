# Tasks: Espaço Âncora — Landing Page

**Input**: Design documents from `specs/001-espaco-ancora-landing/`

**Prerequisites**: plan.md ✅ | spec.md ✅ | research.md ✅ | data-model.md ✅ | contracts/ ✅ | quickstart.md ✅

**Tests**: TDD explicitamente solicitado no HOW.md — ciclo red → green → refactor por comportamento. Testes de componente com Vitest + RTL; E2E com Playwright.

**Organization**: Tarefas agrupadas por User Story da spec.md para permitir entrega e validação incremental.

## Format: `[ID] [P?] [Story?] Description`

- **[P]**: Pode rodar em paralelo (arquivos diferentes, sem dependências de tarefas incompletas)
- **[Story]**: User Story da spec.md (US1, US2, US3, US4)
- Fases de Setup e Foundation: sem label de Story

---

## Phase 1: Setup (Infraestrutura do Projeto)

**Purpose**: Criar projeto Next.js, instalar todas as dependências e configurar ferramentas de teste

- [X] T001 Criar projeto Next.js 14 com App Router via `npx create-next-app@latest espaco-ancora --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"` e instalar todas as dependências de produção e desenvolvimento listadas em `specs/001-espaco-ancora-landing/quickstart.md`
- [X] T002 Criar `vitest.config.ts` na raiz do projeto com configuração jsdom, globals, setupFiles e coverage thresholds (80% lines/functions/statements, 75% branches) conforme `specs/001-espaco-ancora-landing/plan.md` — seção "Configuração TDD"
- [X] T003 [P] Criar `vitest.setup.ts` na raiz com mocks de IntersectionObserver, window.matchMedia e next/navigation
- [X] T004 [P] Criar `playwright.config.ts` na raiz com projetos Chromium desktop e iPhone 13 mobile, webServer apontando para `npm run dev`
- [X] T005 [P] Atualizar `package.json` com scripts: `test`, `test:watch`, `test:coverage`, `test:e2e`, `test:e2e:ui`, `typecheck`

**Checkpoint**: `npm run test` executa (zero testes, sem erros de configuração); `npm run test:e2e` executa (zero testes, sem erros)

---

## Phase 2: Foundation (Pré-requisitos Bloqueantes)

**Purpose**: Design system, dados, utilitários, hooks e componentes UI base — DEVEM estar completos antes de qualquer seção

**⚠️ CRITICAL**: Nenhum trabalho de User Story pode começar até esta fase estar completa

- [X] T006 Criar `src/app/globals.css` com todas as CSS custom properties do design system (`--color-sage`, `--color-sage-dark`, `--color-sage-light`, `--color-warm-white`, `--color-deep`, `--color-muted`, `--color-accent`, `--color-accent-light`, `--color-border`), reset CSS e classes utilitárias de container (max-width 1200px, padding 1.5rem)
- [X] T007 Criar `src/types/index.ts` com interfaces TypeScript: `Professional`, `Education`, `Service`, `Testimonial`, `FaqItem`, `ContactInfo`, `BusinessHours`, `NavLink`, `Step`, `ContactFormData` — conforme `specs/001-espaco-ancora-landing/data-model.md`
- [X] T008 Escrever testes para `constants.ts` em `__tests__/unit/lib/constants.test.ts` cobrindo: CONTACT tem número com 11 dígitos e email válido; SERVICES tem exatamente 4 itens com title/description/duration/modality; TESTIMONIALS tem exatamente 4 itens com name/text/monthsInTherapy; FAQ tem exatamente 6 itens com question/answer — **rodar e confirmar que FALHAM antes do próximo passo**
- [X] T009 Criar `src/lib/constants.ts` com todos os dados fictícios centralizados (Profissional: Dra. Camila Rodrigues, CRP 06/142857; 4 serviços; 4 depoimentos com Ana Paula M./Ricardo S./Fernanda L./Marcos T.; 6 FAQ; ContactInfo; 5 NavLinks; 4 Steps) — rodar T008 e confirmar que **PASSAM**
- [X] T010 Escrever testes para `utils.ts` em `__tests__/unit/lib/utils.test.ts` cobrindo: `cn()` combina classes, remove falsas, resolve conflitos Tailwind; `whatsappLink()` gera URL com número correto e encoda mensagem; `formatPhone()` formata 11 dígitos e retorna original se inválido — **rodar e confirmar que FALHAM**
- [X] T011 Criar `src/lib/utils.ts` com `cn()` (clsx + tailwind-merge), `formatPhone()` e `whatsappLink()` — rodar T010 e confirmar que **PASSAM**
- [X] T012 [P] Criar `src/lib/animations.ts` com variantes Framer Motion: `fadeInUp`, `fadeInLeft`, `fadeInRight`, `staggerContainer`, `scaleIn` — conforme `specs/001-espaco-ancora-landing/plan.md`
- [X] T013 Escrever testes para `useIntersection` em `__tests__/unit/hooks/useIntersection.test.ts` cobrindo: retorna false antes do viewport; retorna true quando entra; não dispara novamente com `once: true` — **rodar e confirmar que FALHAM**
- [X] T014 [P] Escrever testes para `useCarousel` em `__tests__/unit/hooks/useCarousel.test.ts` cobrindo: começa no índice 0; avança/volta; loops em ambas as direções; autoplay avança após intervalo; pausar interrompe; retomar reinicia — **rodar e confirmar que FALHAM**
- [X] T015 Criar `src/hooks/useIntersection.ts` com IntersectionObserver e suporte a `once: true` e `margin` — rodar T013 e confirmar que **PASSAM**
- [X] T016 Criar `src/hooks/useCarousel.ts` com `next()`, `prev()`, `goTo()`, `pause()`, `resume()` e autoplay via `useEffect` — rodar T014 e confirmar que **PASSAM**
- [X] T017 Escrever testes para `Button` em `__tests__/components/ui/Button.test.tsx` cobrindo: renderiza texto; variantes (primary/secondary/ghost); onClick; disabled bloqueia click; spinner quando loading; type="button" padrão — **rodar e confirmar que FALHAM**
- [X] T018 [P] Escrever testes para `AnimatedCounter` em `__tests__/components/ui/AnimatedCounter.test.tsx` cobrindo: renderiza 0 antes do viewport; renderiza valor final quando IntersectionObserver dispara; renderiza sufixo quando fornecido — **rodar e confirmar que FALHAM**
- [X] T019 [P] Escrever testes para `Toast` em `__tests__/components/ui/Toast.test.tsx` cobrindo: renderiza mensagem; estilos de success e error; onClose ao clicar fechar; onClose automático após timeout — **rodar e confirmar que FALHAM**
- [X] T020 Criar `src/components/ui/Button.tsx` com variantes primary/secondary/ghost, tamanhos sm/md/lg, prop loading com spinner Loader2, interface Props explícita — rodar T017 e confirmar que **PASSAM**
- [X] T021 [P] Criar `src/components/ui/Card.tsx` com shadow padrão, hover shadow + translateY(-4px), transition 0.3s, border-radius 16px
- [X] T022 [P] Criar `src/components/ui/SectionTitle.tsx` com badge eyebrow (uppercase, letter-spacing), h2 Playfair, subtítulo muted, prop `align: 'center' | 'left'`
- [X] T023 Criar `src/components/ui/AnimatedCounter.tsx` usando `useIntersection` e requestAnimationFrame para animar de 0 ao valor final em 2s easing ease-out — rodar T018 e confirmar que **PASSAM**
- [X] T024 Criar `src/components/ui/Toast.tsx` com variantes success/error, botão fechar com X, auto-close via setTimeout, posição fixed top-right — rodar T019 e confirmar que **PASSAM**
- [X] T025 [P] Criar `src/app/layout.tsx` com metadata SEO completa (title, description, keywords pt-BR, OpenGraph tipo website, Twitter card), next/font/google carregando Playfair Display (400, 600) e DM Sans (300, 400, 500), body className com fontes e `bg-[var(--color-warm-white)]`
- [X] T026 Criar `src/app/page.tsx` como Server Component vazio (apenas comentário de placeholder) — será preenchido progressivamente nas fases seguintes

**Checkpoint**: `npm run test` — todos os testes de Foundation passando; `npm run typecheck` — zero erros

---

## Phase 3: User Story 1 — Visitante avalia a credibilidade da profissional (Priority: P1) 🎯 MVP

**Goal**: Visitante vê nome, CRP, especialização, foto placeholder e formação da profissional sem precisar rolar além do hero. Transmite credibilidade e confiança imediata.

**Independent Test**: Abrir `http://localhost:3000` e verificar que nome "Dra. Camila Rodrigues", "CRP 06/142857" e "TCC" estão visíveis above the fold em 375px e 1280px — conforme quickstart.md Cenário 1.

### Testes para User Story 1 ⚠️ Escrever ANTES da implementação

- [X] T027 Escrever testes para `Navbar` em `__tests__/components/sections/Navbar.test.tsx` cobrindo: renderiza nome e links; renderiza botão "Agendar Consulta"; abre menu mobile ao clicar hamburguer; fecha ao clicar em link; fecha ao clicar no overlay — **rodar e confirmar que FALHAM**
- [X] T028 Escrever testes E2E de navegação em `__tests__/e2e/navigation.spec.ts` cobrindo: scroll spy ativa link correto; clicar em link faz smooth scroll; navbar muda aparência após 80px de scroll; skip link visível no foco e funcional

### Implementação para User Story 1

- [X] T029 Criar `src/components/sections/Navbar.tsx` como Client Component com: logo Playfair Display, 5 links âncora com scroll spy, botão "Agendar Consulta" abrindo WhatsApp, background transparent→white/shadow após 80px (useScrollY + useState), menu mobile com drawer AnimatePresence vindo da direita e overlay com opacity 0.4, `role="navigation"` e `aria-label="Navegação principal"` — rodar T027 e confirmar que **PASSAM**
- [X] T030 [P] Criar `src/components/sections/HeroSection.tsx` como Server Component com: badge pill "Psicóloga Clínica • CRP 06/142857", h1 Playfair Display 600, subtítulo DM Sans, dois botões (primary→WhatsApp, ghost→smooth scroll #como-funciona), card direita com gradient placeholder de foto (aspect-ratio 3/4, border-radius 16px), blob SVG orgânico sage-light no fundo, animações Framer Motion com stagger 0.15s, `role="region"` e `aria-label="Apresentação"`, layout 60/40 desktop / coluna única mobile (foto acima do texto)
- [X] T031 [P] Criar `src/components/sections/StatsSection.tsx` como Server Component com grid 4 colunas desktop / 2×2 mobile, 4 `AnimatedCounter` (8+/anos, 500+/pacientes, 98%/satisfação, 2/modalidades), fundo sage-light, Playfair Display 600 3rem para números, `role="region"` e `aria-label="Estatísticas"`
- [X] T032 [P] Criar `src/components/sections/AboutSection.tsx` como Server Component com layout 45/55 desktop, placeholder de foto com gradient diagonal sage-light→sage→sage-dark (border-radius orgânico 48px top-right/bottom-left), ornamento quadrado sage-light 80×80px absolute, SectionTitle align="left", bio paragraph, lista de formações com `CheckCircle` Lucide sage 20px, `role="region"` e `aria-label="Sobre a psicóloga"`
- [X] T033 Atualizar `src/app/page.tsx` importando e compondo Navbar, HeroSection, StatsSection, AboutSection na ordem correta; rodar E2E de navigation (T028) e validar quickstart.md Cenário 1 (credibilidade above the fold em 375px e 1280px)

**Checkpoint**: Visitante abre a página e imediatamente vê nome, CRP, especialização e formação. US1 totalmente funcional e testável de forma independente.

---

## Phase 4: User Story 2 — Visitante entende quais serviços são oferecidos (Priority: P2)

**Goal**: Visitante identifica as 4 modalidades de atendimento (individual, ansiedade, depressão, desenvolvimento pessoal) com duração e formato, e compreende os 4 passos do processo de admissão.

**Independent Test**: Visualizar seção de Serviços e confirmar 4 cards com título/descrição/tags, depois seção "Como Funciona" com 4 passos numerados e linha conectora — conforme quickstart.md Cenário 5 (375px/768px/1280px).

### Implementação para User Story 2

- [X] T034 [P] [US2] Criar `src/components/sections/ServicesSection.tsx` como Server Component com SectionTitle centralizado, grid 2×2 desktop / 1 coluna mobile, 4 Cards (Heart/Wind/Sun/Sprout Lucide 32px sage, título DM Sans 500, descrição muted, tags pill sage-light "⏱ 50 min" e "📍 Presencial ou Online"), hover translateY(-4px) + shadow upgrade, `role="region"` e `aria-label="Serviços"`
- [X] T035 [P] [US2] Criar `src/components/sections/HowItWorksSection.tsx` como Server Component com SectionTitle, 4 passos (círculo 48px sage com número Playfair 600 branco, linha conectora `border-top: 2px dashed` sage entre círculos no desktop, layout vertical com linha à esquerda no mobile), `role="region"` e `aria-label="Como funciona"`
- [X] T036 [US2] Atualizar `src/app/page.tsx` adicionando ServicesSection e HowItWorksSection após AboutSection na ordem correta; validar responsividade das seções em 375px, 768px e 1280px (serviços: 1 col / 2 col / 2×2)

**Checkpoint**: Visitante entende os 4 serviços e os 4 passos do processo sem dúvidas. US2 funcional e verificável de forma independente.

---

## Phase 5: User Story 3 — Visitante supera suas objeções (Priority: P3)

**Goal**: Visitante lê depoimentos que espelham seu problema e encontra respostas claras para todas as 6 objeções comuns no FAQ accordion.

**Independent Test**: Navegar por todos os 4 depoimentos (setas + dots), depois abrir/fechar cada um dos 6 items do FAQ e verificar que apenas 1 fica aberto por vez — conforme quickstart.md Cenário 4.

### Testes para User Story 3 ⚠️ Escrever ANTES da implementação

- [X] T037 Escrever testes para `TestimonialsSection` em `__tests__/components/sections/TestimonialsSection.test.tsx` cobrindo: renderiza primeiro depoimento por padrão; avança com seta direita; volta com seta esquerda; dot ativo corresponde ao card; navega direto ao clicar no dot — **rodar e confirmar que FALHAM**
- [X] T038 Escrever testes para `FaqSection` em `__tests__/components/sections/FaqSection.test.tsx` cobrindo: renderiza 6 perguntas; respostas começam ocultas; exibe resposta ao clicar; fecha ao clicar novamente; fecha o item anterior ao abrir novo; ícone ChevronDown rotaciona 180° ao abrir — **rodar e confirmar que FALHAM**
- [X] T039 Escrever testes E2E do carrossel em `__tests__/e2e/carousel.spec.ts` cobrindo: carrossel avança automaticamente a cada 4s; autoplay pausa ao hover; retoma ao tirar hover; setas e dots navegam corretamente

### Implementação para User Story 3

- [X] T040 [US3] Criar `src/components/sections/TestimonialsSection.tsx` como Client Component usando `useCarousel` com autoplay 4s pausado no hover, 1 card mobile / 3 cards desktop, aspas decorativas sage-light 4rem, AnimatePresence com `x: ±80 opacity: 0` na troca, setas ChevronLeft/ChevronRight com `aria-label`, dots 8px, `role="region"` e `aria-label="Depoimentos"` — rodar T037 e confirmar que **PASSAM**
- [X] T041 [US3] Criar `src/components/sections/FaqSection.tsx` como Client Component com accordion (apenas 1 aberto), AnimatePresence animando height, ChevronDown rotaciona 180°, foco visível, `role="region"` e `aria-label="Perguntas frequentes"` — rodar T038 e confirmar que **PASSAM**
- [X] T042 [US3] Atualizar `src/app/page.tsx` adicionando TestimonialsSection e FaqSection após HowItWorksSection; rodar E2E de carrossel (T039) e validar quickstart.md Cenário 4 (6 FAQ respondem todas as objeções)

**Checkpoint**: Visitante sem objeções pendentes — FAQ responde sigilo, frequência, online, valores, duração e primeira consulta. US3 funcional e testável de forma independente.

---

## Phase 6: User Story 4 — Visitante entra em contato para agendar (Priority: P4)

**Goal**: Visitante consegue iniciar conversa no WhatsApp em 1 clique de qualquer ponto da página, ou enviar o formulário com validação e feedback claro de sucesso.

**Independent Test**: Clicar no botão WhatsApp flutuante (1 clique → link wa.me correto); preencher formulário inválido (ver erros em português); preencher válido (ver spinner → toast → formulário limpo) — conforme quickstart.md Cenários 2 e 3.

### Testes para User Story 4 ⚠️ Escrever ANTES da implementação

- [X] T043 Escrever testes para `ContactSection` em `__tests__/components/sections/ContactSection.test.tsx` cobrindo: renderiza todos os campos; erros de validação (nome vazio, email inválido, telefone < 10 dígitos, mensagem < 20 chars); spinner durante envio; toast de sucesso após envio; limpa formulário após sucesso — **rodar e confirmar que FALHAM**
- [X] T044 Escrever testes E2E do formulário em `__tests__/e2e/contact-form.spec.ts` cobrindo: campos inválidos exibem erros; envio válido exibe toast; formulário resetado após sucesso; select tem todas as 5 opções
- [X] T045 [P] Escrever testes E2E do WhatsApp em `__tests__/e2e/whatsapp.spec.ts` cobrindo: botão flutuante sempre visível; botão da navbar abre link correto; botão CTA hero abre link correto; botão CTA final abre link correto; link da seção Contato abre WhatsApp

### Implementação para User Story 4

- [X] T046 [US4] Criar `src/components/sections/ContactSection.tsx` como Client Component com: formulário RHF + zodResolver + schema de `data-model.md`, campos nome/email/telefone/select serviço/textarea mensagem, spinner Loader2 durante setTimeout 1.5s, Toast de sucesso ("Mensagem enviada! Retornaremos em até 24h." fundo sage texto branco), reset após sucesso, coluna direita com ContactInfo de `constants.ts` (telefone, email, endereço, horários, Instagram), `role="region"` e `aria-label="Contato"` — rodar T043 e confirmar que **PASSAM**
- [X] T047 [P] [US4] Criar `src/components/sections/CtaSection.tsx` como Server Component com gradiente diagonal sage→sage-dark, h2 branco, parágrafo branco/80%, botão bg-white text-sage hover:bg-accent-light linkando WhatsApp, elemento assinatura SVG curva orgânica sage opacidade 0.1, `role="region"` e `aria-label="Agende sua consulta"`
- [X] T048 [P] [US4] Criar `src/components/sections/Footer.tsx` como Server Component com fundo deep (#2C3E35), 3 colunas (logo+tagline / links rápidos / contato), textos white/70%, hover white, separador `border-top rgba(255,255,255,0.1)`, copyright + CRP, `role="contentinfo"`
- [X] T049 [US4] Criar `src/components/ui/WhatsAppButton.tsx` como Client Component com: posição fixed bottom-24px right-24px z-9999, círculo 56px fundo #25D366, ícone SVG WhatsApp branco, `box-shadow` pulso CSS animation 2.5s, tooltip "Falar Comigo" à esquerda no hover (bg-deep, text-white, border-radius 6px), `aria-label="Falar pelo WhatsApp"`, link `wa.me` de `whatsappLink()` em `utils.ts`, target="_blank" rel="noopener noreferrer"
- [X] T050 [US4] Atualizar `src/app/page.tsx` adicionando ContactSection, CtaSection, Footer e WhatsAppButton; rodar E2E de formulário (T044) e WhatsApp (T045) e validar quickstart.md Cenários 2 e 3

**Checkpoint**: Visitante consegue contato em 1 clique via WhatsApp ou formulário com toast de confirmação. US4 funcional e testável de forma independente.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Qualidade final, acessibilidade, performance e aprovação do build de produção

- [X] T051 [P] Revisar `src/app/page.tsx` garantindo ordem exata das 11 seções conforme constitution: Navbar → Hero → Stats → Sobre → Serviços → Como Funciona → Depoimentos → FAQ → Contato → CTA → Footer, com WhatsAppButton fora do fluxo (fixed global); adicionar skip link "Ir para conteúdo principal" visível apenas no foco (screen readers)
- [ ] T052 Auditoria de responsividade: verificar cada seção em 375px (iPhone SE), 768px (iPad) e 1280px (desktop) — focar em hero (1 col), serviços (1/2/2×2), stats (2×2/4), carrossel (1/2/3 cards); corrigir qualquer overflow horizontal
- [ ] T053 Auditoria de acessibilidade: verificar `aria-label` em todos os botões sem texto visível (hamburguer, setas do carrossel, WhatsApp); verificar `alt` em todas as imagens; verificar contraste WCAG AA mínimo 4.5:1 em todos os textos; verificar foco visível `outline: 2px solid var(--color-sage)` em todos os elementos interativos
- [ ] T054 [P] Verificar `prefers-reduced-motion`: testar que ao ativar a preferência no OS/DevTools todas as animações Framer Motion são desativadas ou reduzidas; confirmar uso de `useReducedMotion()` ou `motion.div` com props condicionais nos componentes animados
- [X] T055 [P] Revisar meta tags SEO em `src/app/layout.tsx`: confirmar title, description, keywords pt-BR, OpenGraph (title, description, type: "website", locale: "pt_BR", siteName), Twitter card summary_large_image
- [X] T056 Rodar `npm run typecheck` e corrigir todos os erros TypeScript; rodar `npm run build` e confirmar zero erros e zero `console.log` no bundle
- [X] T057 Rodar `npm run test:coverage` e confirmar que todos os thresholds são atingidos: ≥80% lines, ≥80% functions, ≥75% branches, ≥80% statements; corrigir gaps de cobertura se necessário
- [ ] T058 Rodar `npm run test:e2e` (Chromium desktop + iPhone 13 mobile) e confirmar que todos os 16 cenários E2E passam; corrigir falhas encontradas
- [ ] T059 [P] Remover todos os `console.log` e imports não utilizados do código; confirmar que `eslint` não reporta erros; fazer revisão final do checklist de entrega em `specs/001-espaco-ancora-landing/checklists/requirements.md`

**Checkpoint Final**: `next build` sem erros, cobertura ≥80%, todos os testes E2E passando, página acessível e responsiva. Pronto para portfólio.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Sem dependências — pode começar imediatamente
- **Foundation (Phase 2)**: Depende da conclusão do Setup — **BLOQUEIA todas as User Stories**
- **US1 (Phase 3)**: Depende de Foundation — sem dependência de outras US
- **US2 (Phase 4)**: Depende de Foundation — sem dependência de US1 (seções independentes)
- **US3 (Phase 5)**: Depende de Foundation — sem dependência de US1/US2
- **US4 (Phase 6)**: Depende de Foundation — sem dependência de US1/US2/US3
- **Polish (Phase 7)**: Depende de todas as US estarem completas

### User Story Dependencies

- **US1 (P1)**: Pode começar após Foundation — sem dependência de outras US
- **US2 (P2)**: Pode começar após Foundation — independente de US1
- **US3 (P3)**: Pode começar após Foundation — independente de US1/US2
- **US4 (P4)**: Pode começar após Foundation — independente de US1/US2/US3

### Within Each User Story (TDD order)

1. Escrever testes → confirmar que FALHAM
2. Implementar componente mínimo para os testes PASSAREM
3. Refatorar sem quebrar testes
4. Atualizar `page.tsx` e rodar E2E
5. Validar cenário do quickstart.md correspondente

### Parallel Opportunities

- T002, T003, T004, T005: Setup pode paralelizar em 4 tarefas simultâneas
- T013, T014: hooks podem ser escritos em paralelo (arquivos diferentes)
- T017, T018, T019: testes de UI podem ser escritos em paralelo
- T021, T022: Card e SectionTitle sem dependências entre si
- T030, T031, T032: Hero, Stats e About podem ser implementados em paralelo após Navbar
- T034, T035: Services e HowItWorks em paralelo
- T037, T038, T039: testes de US3 em paralelo
- T044, T045: testes E2E de US4 em paralelo
- T047, T048: CtaSection e Footer em paralelo
- T054, T055, T059: Polish tasks sem dependências entre si

---

## Parallel Example: Foundation Phase

```bash
# Escrever testes em paralelo (arquivos diferentes):
Task T008: "__tests__/unit/lib/constants.test.ts"
Task T010: "__tests__/unit/lib/utils.test.ts"

# Após passar em T008 e T010, implementar em paralelo:
Task T009: "src/lib/constants.ts"
Task T011: "src/lib/utils.ts"

# Hooks em paralelo:
Task T013: "__tests__/unit/hooks/useIntersection.test.ts"
Task T014: "__tests__/unit/hooks/useCarousel.test.ts"
```

## Parallel Example: User Story 1

```bash
# Após Navbar estar pronta (T029), Hero/Stats/About em paralelo:
Task T030: "src/components/sections/HeroSection.tsx"
Task T031: "src/components/sections/StatsSection.tsx"
Task T032: "src/components/sections/AboutSection.tsx"
```

---

## Implementation Strategy

### MVP (User Story 1 Apenas)

1. Completar Phase 1: Setup
2. Completar Phase 2: Foundation (CRÍTICO — bloqueia tudo)
3. Completar Phase 3: US1 (Navbar + Hero + Stats + About)
4. **PARAR e VALIDAR**: Abrir `http://localhost:3000` e verificar credibilidade acima da dobra
5. Demo/revisão antes de continuar

### Entrega Incremental

1. Setup + Foundation → Base pronta
2. + US1 → Credibilidade (MVP da landing page)
3. + US2 → Serviços claros
4. + US3 → Objeções removidas
5. + US4 → Conversão funcional
6. Polish → Pronto para portfólio

---

## Notes

- **[P]** = arquivos diferentes, sem dependências de tarefas incompletas
- **[US?]** = mapeia a tarefa para a User Story da spec.md
- Cada User Story é completamente testável e entregável de forma independente
- **TDD**: verificar SEMPRE que o teste falha antes de implementar
- O arquivo `src/app/page.tsx` cresce incrementalmente — cada fase adiciona suas seções
- Committar após cada checkpoint de User Story
- Validar quickstart.md Cenário correspondente ao final de cada US antes de avançar
