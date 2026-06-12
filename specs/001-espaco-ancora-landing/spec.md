# Feature Specification: Espaço Âncora — Landing Page

**Feature Branch**: `001-espaco-ancora-landing`

**Created**: 2026-06-11

**Status**: Draft

**Input**: User description: "Landing page de página única para o consultório fictício Espaço Âncora (psicologia clínica), com foco em conversão de visitantes em pacientes e em servir como peça de portfólio freelance."

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 — Visitante avalia a credibilidade da profissional (Priority: P1)

Um adulto que encontrou a página pelo Google ou Instagram quer rapidamente saber com quem está lidando: quem é essa psicóloga, qual é sua formação, onde ela atende e se ela é registrada no conselho profissional.

**Why this priority**: É o gatilho de permanência. Se o visitante não sentir confiança nos primeiros segundos, ele sai sem ler mais nada. Tudo o mais depende de este passo funcionar.

**Independent Test**: Pode ser validado isoladamente apresentando apenas o bloco de apresentação da profissional (nome, registro, especialização, foto) a usuários e perguntando: "Você se sentiria confiante marcando uma consulta com essa pessoa?"

**Acceptance Scenarios**:

1. **Given** um visitante acessa a página pela primeira vez, **When** ele vê o primeiro bloco de conteúdo, **Then** ele consegue identificar o nome completo da psicóloga, o número de registro profissional (CRP), a especialização (TCC) e as modalidades de atendimento (presencial em SP e online).
2. **Given** um visitante quer saber mais sobre a formação, **When** ele rola até a seção "Sobre", **Then** ele encontra graduação, especialização pós-graduada e atividade acadêmica atual da profissional.
3. **Given** um visitante lê as credenciais, **When** ele compara com suas expectativas de qualificação, **Then** ele tem informações suficientes para avaliar sem precisar buscar em outras fontes.

---

### User Story 2 — Visitante entende quais serviços são oferecidos (Priority: P2)

O visitante quer saber se a psicóloga trata o que ele está buscando — ansiedade, depressão, desenvolvimento pessoal ou terapia individual — e como funciona na prática (duração, formato).

**Why this priority**: Elimina a segunda razão mais comum de saída: "não sei se ela atende meu caso." Sem isso, o visitante não avança para o contato.

**Independent Test**: Pode ser validado apresentando apenas a seção de serviços e pedindo ao usuário que identifique se o problema dele está coberto e qual seria o formato do atendimento.

**Acceptance Scenarios**:

1. **Given** um visitante tem interesse em terapia para ansiedade, **When** ele lê a seção de serviços, **Then** ele encontra uma descrição acessível (sem jargão clínico) que confirma que esse problema é atendido.
2. **Given** um visitante quer saber a duração e o formato das sessões, **When** ele lê o card de qualquer serviço, **Then** ele encontra a duração da sessão e as modalidades disponíveis (presencial ou online).
3. **Given** um visitante que nunca fez terapia, **When** ele lê a seção "Como Funciona", **Then** ele consegue descrever os 4 passos do processo de admissão sem ambiguidade.

---

### User Story 3 — Visitante supera suas objeções antes de entrar em contato (Priority: P3)

O visitante tem dúvidas e receios comuns: terapia online é eficaz? O sigilo é garantido? Quanto tempo vai levar? Quanto custa? Ele quer respostas antes de expor suas vulnerabilidades entrando em contato.

**Why this priority**: Remove a fricção pré-contato. Visitantes que chegam ao formulário com objeções não resolvidas tendem a abandonar ou não respondem.

**Independent Test**: Pode ser validado apresentando a seção de FAQ e os depoimentos a usuários com as objeções identificadas e checando se eles encontram respostas satisfatórias.

**Acceptance Scenarios**:

1. **Given** um visitante com dúvida sobre sigilo terapêutico, **When** ele acessa a seção de perguntas frequentes, **Then** ele encontra uma resposta clara sobre confidencialidade das sessões.
2. **Given** um visitante com dúvida sobre terapia online, **When** ele lê o FAQ, **Then** ele encontra uma resposta que aborda eficácia comparada à sessão presencial.
3. **Given** um visitante inseguro sobre o custo e duração, **When** ele lê o FAQ, **Then** ele encontra informações sobre valores e sobre quanto tempo dura um processo terapêutico típico.
4. **Given** um visitante que quer prova social, **When** ele lê os depoimentos, **Then** ele encontra relatos de pacientes que descrevem problemas similares ao seu e o resultado obtido.

---

### User Story 4 — Visitante entra em contato para agendar uma consulta (Priority: P4)

O visitante está convencido e quer dar o próximo passo: entrar em contato para agendar. Ele deve conseguir fazer isso com o mínimo de esforço possível — pelo WhatsApp ou por um formulário.

**Why this priority**: É a conversão final. Todas as seções anteriores existem para preparar este momento. Um atrito mínimo aqui determina se o esforço de toda a página se concretiza.

**Independent Test**: Pode ser validado pedindo a um usuário que "entre em contato para marcar uma consulta" a partir de qualquer ponto da página, e contando o número de ações necessárias para isso.

**Acceptance Scenarios**:

1. **Given** um visitante em qualquer ponto da página decidiu entrar em contato, **When** ele quer usar o WhatsApp, **Then** ele consegue iniciar uma conversa no WhatsApp em no máximo 1 clique, sem precisar rolar até o topo ou o rodapé.
2. **Given** um visitante prefere usar o formulário, **When** ele preenche e envia o formulário, **Then** ele recebe confirmação visual de que sua mensagem foi enviada e tem expectativa de retorno (prazo).
3. **Given** um visitante preenche o formulário com dados inválidos, **When** ele tenta enviar, **Then** ele recebe mensagens de erro claras em português, identificando exatamente o campo com problema.
4. **Given** um visitante está no celular, **When** ele quer entrar em contato, **Then** ele consegue visualizar e usar o botão de WhatsApp e o formulário sem dificuldade em uma tela de 375px.

---

### Edge Cases

- O que acontece se o visitante acessa pelo celular em conexão lenta — o conteúdo principal (nome, especialidade, contato) deve aparecer mesmo com imagens ainda carregando?
- O que acontece se o visitante tenta enviar o formulário duas vezes seguidas — a página deve evitar duplo envio?
- O que acontece se o visitante usa apenas o teclado (sem mouse) — todos os links e botões devem ser alcançáveis e visíveis no foco?
- O que acontece se o visitante tem preferência por movimento reduzido no sistema operacional — as animações devem ser desativadas ou reduzidas?

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: A página DEVE apresentar o nome completo da profissional, número de registro no conselho (CRP), especialização e modalidades de atendimento na primeira tela visível sem rolagem (above the fold) em desktop e mobile.
- **FR-002**: A página DEVE exibir uma seção sobre a profissional com informações de formação acadêmica (graduação, pós-graduação, atividade de pesquisa) apresentadas de forma escaneável.
- **FR-003**: A página DEVE exibir ao menos 4 modalidades de serviço, cada uma com nome, descrição em linguagem não clínica, duração da sessão e formatos disponíveis (presencial/online).
- **FR-004**: A página DEVE explicar o processo de admissão como paciente em etapas sequenciais e numeradas, cobrindo desde o primeiro contato até o acompanhamento contínuo.
- **FR-005**: A página DEVE exibir ao menos 4 depoimentos fictícios de pacientes com problema apresentado, resultado obtido, nome fictício e tempo em terapia.
- **FR-006**: A página DEVE apresentar uma seção de perguntas frequentes cobrindo: funcionamento da primeira consulta, frequência das sessões, eficácia da terapia online, sigilo, valores e duração do processo.
- **FR-007**: A página DEVE oferecer um botão de WhatsApp sempre visível, acessível em 1 clique a partir de qualquer ponto da página, que inicie uma conversa com mensagem pré-preenchida.
- **FR-008**: A página DEVE oferecer um formulário de contato com campos: nome, e-mail, telefone, serviço de interesse e mensagem livre — com validação e feedback visual de sucesso ou erro.
- **FR-009**: Todos os elementos interativos (botões, links, campos de formulário, accordions, carrossel) DEVEM ser operáveis por teclado e DEVEM ter indicação visual de foco.
- **FR-010**: A página DEVE ser funcional e legível em telas com largura mínima de 375px.
- **FR-011**: A página DEVE exibir estatísticas de credibilidade da profissional (anos de experiência, número de pacientes, índice de satisfação, modalidades) com contadores animados que disparam ao entrar no viewport.
- **FR-012**: A navegação DEVE permitir ir diretamente a qualquer seção principal da página a partir de qualquer ponto, sem recarregar a página.

### Key Entities

- **Profissional**: Psicóloga fictícia com nome, CRP, especialização, formação, foto placeholder e dados de contato.
- **Serviço**: Modalidade de atendimento com nome, descrição, duração e formato(s) disponíveis.
- **Depoimento**: Relato fictício com texto, identificação anônima do paciente (nome, tempo em terapia) e avaliação por estrelas.
- **Pergunta Frequente**: Par pergunta-resposta cobrindo objeções comuns à terapia.
- **Contato**: Dados de localização, telefone, e-mail, redes sociais e horário de atendimento.
- **Mensagem de Contato**: Formulário com nome, e-mail, telefone, serviço de interesse e mensagem.

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Um visitante que nunca ouviu falar da profissional consegue identificar nome, especialização e como entrar em contato em menos de 10 segundos após o carregamento da página.
- **SC-002**: Um visitante em qualquer ponto da página consegue iniciar contato via WhatsApp em no máximo 1 clique.
- **SC-003**: Um visitante que decidiu usar o formulário consegue preenchê-lo e enviá-lo em menos de 3 minutos.
- **SC-004**: 100% das 6 objeções pré-definidas (sigilo, frequência, eficácia online, valores, duração, primeira consulta) são respondidas na seção de FAQ sem o visitante precisar buscar informação em outro lugar.
- **SC-005**: A página mantém legibilidade e funcionalidade completas em resoluções de 375px, 768px e 1280px de largura.
- **SC-006**: Todos os elementos interativos são acessíveis via teclado com indicação visual clara de foco, sem nenhum elemento inerte ou inacessível.
- **SC-007**: A página carrega e exibe o conteúdo principal (nome, especialidade, CTA de contato) em condições de conexão móvel padrão sem depender do carregamento completo de imagens.

---

## Assumptions

- Todos os dados exibidos na página são fictícios — nenhum dado representa pessoa ou empresa real; isso é uma peça de portfólio.
- Não há integração real com WhatsApp Business API, CRM ou sistema de agendamento; o formulário simula o envio localmente e o botão de WhatsApp usa link direto.
- A página é de responsabilidade de um único desenvolvedor; não há equipe de conteúdo ou design separada.
- O visitante principal usa smartphone (iOS ou Android) com navegador moderno (Chrome, Safari); compatibilidade com Internet Explorer não é requisito.
- "Consulta de acolhimento gratuita" é uma premissa de negócio fictícia válida para a landing page; não implica nenhum sistema real de agendamento.
- O conteúdo textual é em português brasileiro; não há requisito de internacionalização ou múltiplos idiomas.
- Animações de entrada nas seções são comportamento padrão; visitantes com `prefers-reduced-motion` ativo no sistema operacional recebem a versão sem animação.
