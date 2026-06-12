# Contract: Contact Form

**Component**: `src/components/sections/ContactSection.tsx`
**Validation schema**: `src/lib/constants.ts` → `contactFormSchema`

---

## Campos

| Campo | Tipo | Obrigatório | Validação | Mensagem de erro |
|-------|------|-------------|-----------|-----------------|
| `name` | text input | Sim | min 3 caracteres | "Nome muito curto" |
| `email` | email input | Sim | formato de email válido | "Email inválido" |
| `phone` | tel input | Sim | min 10 dígitos numéricos | "Telefone inválido" |
| `service` | select | Sim | valor selecionado (não vazio) | "Selecione um serviço" |
| `message` | textarea | Sim | min 20 caracteres | "Mensagem muito curta (mín. 20 caracteres)" |

---

## Opções do select `service`

```
"Psicoterapia Individual"
"Terapia para Ansiedade"
"Acompanhamento para Depressão"
"Desenvolvimento Pessoal"
"Não sei ainda"
```

---

## Comportamento no submit

1. RHF valida todos os campos com o Zod schema
2. Se houver erros: mensagens exibidas inline abaixo de cada campo inválido; submit bloqueado
3. Se válido:
   - Botão exibe spinner (`Loader2` animado) e fica desabilitado
   - Após 1.500ms (`setTimeout` simulando envio): toast de sucesso é exibido; formulário é resetado
4. Toast de sucesso: mensagem "Mensagem enviada! Retornaremos em até 24h.", fundo sage, texto branco, auto-fecha após 5s
5. Duplo envio: o botão fica `disabled` durante o estado de loading, impedindo re-submissão

---

## Acessibilidade

- Cada campo tem `<label>` associado via `htmlFor` + `id`
- Mensagens de erro têm `role="alert"` para leitores de tela
- Botão de submit tem texto visível "Enviar mensagem" (não apenas ícone)
- Todos os campos são alcançáveis e operáveis via teclado

---

## Testes de referência

Ver `__tests__/components/sections/ContactSection.test.tsx` e `__tests__/e2e/contact-form.spec.ts`.
