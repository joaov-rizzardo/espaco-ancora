# Quickstart & Validation Guide: Espaço Âncora — Landing Page

**Date**: 2026-06-11

---

## Pré-requisitos

- Node.js 18.x ou superior
- npm 9.x ou superior
- Playwright instalado (`npx playwright install`)

---

## Instalação

```bash
# 1. Criar o projeto Next.js
npx create-next-app@latest espaco-ancora \
  --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"

cd espaco-ancora

# 2. Instalar dependências de produção
npm install \
  framer-motion \
  lucide-react \
  react-hook-form \
  zod \
  @hookform/resolvers \
  clsx \
  tailwind-merge

# 3. Instalar dependências de desenvolvimento
npm install -D \
  vitest \
  @vitest/coverage-v8 \
  @vitejs/plugin-react \
  vite-tsconfig-paths \
  @testing-library/react \
  @testing-library/jest-dom \
  @testing-library/user-event \
  jsdom \
  @playwright/test

# 4. Instalar browsers do Playwright
npx playwright install
```

---

## Executar em desenvolvimento

```bash
npm run dev
# → http://localhost:3000
```

---

## Validação: testes unitários e de componente

```bash
# Todos os testes
npm run test

# Com watch (TDD loop)
npm run test:watch

# Com cobertura (mínimo: 80% linhas, 80% funções, 75% branches)
npm run test:coverage
```

**Resultado esperado**: todos os testes passando, cobertura acima dos thresholds definidos em `vitest.config.ts`.

---

## Validação: TypeScript

```bash
npm run typecheck
# → zero erros
```

---

## Validação: build de produção

```bash
npm run build
# → sem erros TypeScript/ESLint
# → zero console.log no bundle
```

---

## Validação: testes E2E

```bash
# Servidor deve estar rodando antes (npm run dev em outro terminal, ou webServer config do Playwright cuida disso)
npm run test:e2e

# Com UI interativa (útil para depurar testes)
npm run test:e2e:ui
```

**Projetos Playwright**:
- `chromium` — Desktop Chrome, viewport 1280×720
- `mobile` — iPhone 13, viewport 390×844

---

## Cenários de validação end-to-end

### Cenário 1: Credibilidade imediata (FR-001, SC-001)

1. Abrir `http://localhost:3000` no Chrome desktop
2. **Verificar sem rolar**: nome "Dra. Camila Rodrigues", especialização "TCC" e número "CRP 06/142857" devem estar visíveis
3. Resultado esperado: informações identificáveis em menos de 10 segundos

### Cenário 2: Contato via WhatsApp em 1 clique (FR-007, SC-002)

1. Abrir `http://localhost:3000` no mobile (ou DevTools 375px)
2. Clicar no botão verde flutuante (canto inferior direito)
3. Resultado esperado: redireciona para `https://wa.me/11987654321?text=...` em nova aba

### Cenário 3: Envio do formulário de contato (FR-008, SC-003)

1. Abrir `http://localhost:3000` e rolar até a seção "Contato"
2. Tentar submeter com campos vazios → verificar mensagens de erro em português
3. Preencher todos os campos válidos e submeter
4. Resultado esperado: spinner no botão por ~1.5s → toast verde "Mensagem enviada! Retornaremos em até 24h." → formulário limpo

Ver detalhes de validação em [contracts/contact-form.md](./contracts/contact-form.md).

### Cenário 4: FAQ remove objeções (FR-006, SC-004)

1. Rolar até a seção "Perguntas Frequentes"
2. Clicar em cada uma das 6 perguntas e verificar que a resposta aparece e a anterior fecha
3. Resultado esperado: 6 perguntas cobrindo sigilo, frequência, terapia online, valores, duração e primeira consulta

### Cenário 5: Responsividade (SC-005)

1. Testar em 375px (iPhone SE) — hero em coluna única, serviços em 1 coluna
2. Testar em 768px (iPad) — serviços em 2 colunas
3. Testar em 1280px (desktop) — hero em 2 colunas 60/40, serviços em 2×2

### Cenário 6: Acessibilidade via teclado (FR-009, SC-006)

1. Acessar a página e pressionar Tab repetidamente
2. Verificar que todos os botões, links e campos de formulário recebem foco visível (outline sage)
3. Pressionar Enter/Space nos botões e verificar que funcionam
4. Verificar que o skip link "Ir para conteúdo principal" aparece no primeiro Tab

---

## Referências

- Entidades e schemas: [data-model.md](./data-model.md)
- Contrato do formulário: [contracts/contact-form.md](./contracts/contact-form.md)
- Contrato do WhatsApp: [contracts/whatsapp.md](./contracts/whatsapp.md)
- Spec completa: [spec.md](./spec.md)
