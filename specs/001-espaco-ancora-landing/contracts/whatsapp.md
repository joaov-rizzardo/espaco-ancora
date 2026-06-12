# Contract: WhatsApp Link

**Component**: `src/components/ui/WhatsAppButton.tsx`
**Utility**: `src/lib/utils.ts` → `whatsappLink()`

---

## Formato do link

```
https://wa.me/{number}?text={encodedMessage}
```

| Parâmetro | Valor |
|-----------|-------|
| `{number}` | `11987654321` (apenas dígitos, sem formatação) |
| `{encodedMessage}` | `encodeURIComponent("Olá, gostaria de agendar uma consulta!")` |

**Link completo**:
```
https://wa.me/11987654321?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20consulta!
```

---

## Pontos de uso

| Contexto | Componente | Comportamento |
|----------|-----------|---------------|
| Botão flutuante global | `WhatsAppButton` | Sempre visível, `position: fixed`, `bottom: 24px`, `right: 24px` |
| Botão CTA da Navbar | `Navbar` | Abre no mesmo link |
| Botão CTA da Hero | `HeroSection` | Abre no mesmo link |
| Botão da seção CTA final | `CtaSection` | Abre no mesmo link |
| Link na seção Contato | `ContactSection` | Texto "Falar pelo WhatsApp →" com link |
| Link no Footer | `Footer` | Texto "WhatsApp" com link |

---

## Comportamento

- Todos os links abrem em `target="_blank"` com `rel="noopener noreferrer"`
- O número e a mensagem são centralizados em `constants.ts` (CONTACT.phone e CONTACT.whatsappMessage)
- A função `whatsappLink()` em `utils.ts` constrói a URL: recebe `phone: string` e `message: string`, retorna a URL completa com `encodeURIComponent`

---

## Acessibilidade

- Botão flutuante tem `aria-label="Falar pelo WhatsApp"` (sem texto visível)
- Setas e botões sem texto visível têm `aria-label` descritivo
- Tooltip "Falar Comigo" aparece apenas visualmente no hover; não substitui o `aria-label`

---

## Testes de referência

Ver `__tests__/e2e/whatsapp.spec.ts` e `__tests__/unit/lib/utils.test.ts`.
