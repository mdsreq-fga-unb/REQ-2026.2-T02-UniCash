# Evidências da Definition of Ready

Esta página reúne as evidências de aplicação da **Definition of Ready (DoR)**
nos itens preparados para desenvolvimento. Os critérios normativos permanecem
em [Definition of Ready e Definition of Done](dor_dod.md); esta página contém
somente os registros visuais e a identificação dos itens validados.

As capturas foram registradas nos itens do backlog do GitHub e mostram o
checklist do DoR preenchido e validado pela equipe.

## UC01 — Gerenciar receitas

**Item no backlog:** [#28](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/28)

![Checklist de DoR da UC01 — Gerenciar receitas](images/evidencias/dor/uc01-gerenciar-receitas.png)

*Figura 1 — Checklist de DoR preenchido para a UC01. Validações registradas
entre 28/10/2026 e 01/11/2026.*

## UC02 — Gerenciar despesas e categorias

**Item no backlog:** [#29](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/29)

![Checklist de DoR da UC02 — Gerenciar despesas e categorias](images/evidencias/dor/uc02-gerenciar-despesas-e-categorias.png)

*Figura 2 — Checklist de DoR preenchido para a UC02. Validações registradas
entre 28/10/2026 e 01/11/2026.*

## UC03 — Consultar resumo financeiro e evolução mensal

**Item no backlog:** [#30](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/30)

![Checklist de DoR da UC03 — Consultar resumo financeiro](images/evidencias/dor/uc03-consultar-resumo-financeiro.png)

*Figura 3 — Checklist de DoR preenchido para a UC03. Validações registradas
entre 28/10/2026 e 01/11/2026.*

## Relação com o cronograma

Estas evidências correspondem à preparação dos itens para desenvolvimento e
estão associadas ao **Timebox 4 (30/10/2026–12/11/2026)** no
[cronograma e entregas](cronograma.md).

## Versões avaliadas e alterações posteriores

O Timebox 4 começou em 30/10/2026. As validações de 28/10 e 29/10 antecedem a seleção dos itens; as de 31/10 e 01/11 ocorreram depois do início do timebox, no mesmo período em que os casos de uso foram detalhados. Entre a primeira e a última validação, o texto dos casos de uso foi alterado, de modo que as validações registradas não se referem a uma única versão.

| Caso de uso | Validações registradas | Versão no início da avaliação | Alterações durante ou depois da avaliação | Reavaliação |
| --- | --- | --- | --- | --- |
| UC01 ([#28](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/28)) | 28/10 a 01/11 | Commit [`6b9a2db7`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/6b9a2db7) (27/10) | [`ab04c12b`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/ab04c12b) (28/10, RNF38) e [`4721e436`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/4721e436) (31/10, detalhamento após a revisão). A revisão de 31/10 propôs mudanças na stack, na recorrência, na sincronização e nos fluxos e sugeriu revalidar o DoR. | As mudanças foram incorporadas ao caso de uso e ao checklist técnico, mas não há registro de nova avaliação do DoR com participantes, data e versão. |
| UC02 ([#29](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/29)) | 28/10 a 01/11 | Commit [`6b9a2db7`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/6b9a2db7) (27/10) | [`ab04c12b`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/ab04c12b) (28/10), [`4721e436`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/4721e436) (31/10) e [`680c4a48`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/680c4a48) (01/11, detalhamento do UC02). | Há o registro "Pendências ajustadas (31/10/2026)", publicado em 15/11, sem nova lista de validação. |
| UC03 ([#30](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/30)) | 28/10 a 01/11 | Commit [`6b9a2db7`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/6b9a2db7) (27/10) | [`ab04c12b`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/ab04c12b) (28/10), [`4721e436`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/4721e436) (31/10) e [`cd71ca11`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/cd71ca11) (01/11, detalhamento do UC03). | Há o registro "Pendências ajustadas (31/10/2026)", publicado em 15/11, sem nova lista de validação. Em 24/11, foi pedida a revalidação das mudanças técnicas do [PR #69](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/69), sem resposta registrada. |
| UC08 ([#45](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/45)) | 25/11 | Catálogo no commit [`60c0b630`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/60c0b630); implementação a partir da `develop` em `504cfe00` | Revisão do saldo inicial na proposta [D30](decisoes.md#d30), em 30/11. | A confirmação da versão pelo revisor e a aprovação do contrato com o UC04 ficaram em aberto na avaliação. A D30 exige nova avaliação. |

A partir desta revisão, o registro do DoR segue as regras de versão avaliada e reavaliação da [Definition of Ready](dor_dod.md#versao-avaliada-e-reavaliacao).

## Dependências planejadas

| Caso de uso | Depende de | Contrato registrado | Desenvolvido em paralelo | Sem verificação até a integração | Situação na `develop` em 30/11/2026 |
| --- | --- | --- | --- | --- | --- |
| UC08 | UC04, para exibir o saldo inicial no resumo | Saldo em centavos inteiros e mês de referência, proposto na avaliação de 25/11 da issue #45, com aprovação do revisor em aberto | Cadastro, validação e sincronização do saldo inicial | Exibição da referência no resumo, que usava a tabela provisória do [PR #68](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/68) | Integrados pelos PRs [#68](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/68) e [#119](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/119). A forma de cálculo do saldo foi revista na D30, ainda não implementada. |
| UC12 | UC05, para os alertas de limite das metas de gasto | Modelo `Meta` e função `calcularProgresso`, registrados no UC12 como aprovados no início do timebox | Cadastro, edição, exclusão, progresso e sincronização das metas | Alertas de limite das metas de gasto | Alertas das metas de gasto não implementados ([D31](decisoes.md#d31)). |
| UC13 | UC04, para o resultado do mês, e UC12, para as metas concluídas | Modelo de lançamento e função de resultado do mês (RN15); situação `alcancada` das metas do UC12 | Selos, pontuação e notificação, com metas de exemplo | Pontuação com metas reais | Integrado às metas do UC12 pelo [PR #132](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/132). |
| UC05 | UC14, para a preferência do tipo "limite" | `NotificationPreferences.isEnabled(tipo)`, registrado no UC14 | Cálculo e emissão dos alertas, com preferências próprias | Uso da preferência do UC14 pelos alertas | O UC05 ainda usa a sua própria configuração de alertas, e não a preferência "limite" do UC14. |
| UC11, UC14 e UC16 | UC10, para a sessão | `SessionState`, registrado como aprovado no início do timebox | Telas e regras com sessão simulada | Envio e restauração no serviço real | UC10 integrado pelo [PR #81](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/81). Não há registro de sincronização no Firebase real ([Atendimento dos RNFs](requisitos_nao_funcionais.md#atendimento-dos-rnfs)). |

## UC03: lista ou calendário

O [PR #69](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/69) adotou a lista de receitas por dia de forma provisória, com a decisão entre lista e calendário pendente com a cliente. A escolha não era necessária para a fatia selecionada: o RF11 pede a soma das receitas do período, e o UC03 apresenta, além dela, as receitas de cada dia com lançamento, o que a lista atende. A equipe assumiu a lista como solução provisória. Na [R10](atas/posts/r10.md), a cliente Leinad preferiu o calendário para consultar as receitas do mês; a implementação do calendário é acompanhada na [issue #144](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/144).


## Reavaliação do DoR após as decisões D30 a D33

**Issue:** [#167](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/167).

**Data da revisão documental:** 09/12/2026.

**Responsável pela análise:** Evellyn Rocha.

**Versão dos casos de uso:** 1.43, commit `f72c659`.

**Participantes da aprovação coletiva:** pendentes de confirmação.

**Resultado:** reavaliação documental preliminar, sem aprovação integral do DoR.

As avaliações anteriores permanecem como registros históricos e não representam aprovação automática das versões posteriores.

### Casos de uso afetados

| Caso de uso | Decisões relacionadas | Pontos de reavaliação | Resultado |
| --- | --- | --- | --- |
| UC01 | D32 | Recorrência, edição de séries e identificação de lançamentos previstos | Pendente de revalidação |
| UC02 | D32 | Recorrência, edição de séries e despesas previstas | Pendente de revalidação |
| UC03 | D30, D32 e D33 | Apresentação dos saldos, lançamentos previstos e impactos das metas | Pendente de revalidação |
| UC04 | D30 | Resultado do mês, saldo anterior e saldo acumulado | Pendente de adequação e integração |
| UC05 | D31, D32 e D33 | Travessia de limites, alertas de metas e preferência do UC14 | Pendente de integração e validação |
| UC08 | D30 | Saldo inicial, mês de referência e recálculo dos saldos | Pendente de aprovação do contrato com UC04 |
| UC09 | D31 e D32 | Indicadores de consumo, limites percentuais e lançamentos previstos | Pendente de revalidação |
| UC12 | D31, D32 e D33 | Progresso das metas, despesas totais e alertas | Pendente de adequação e validação |
| UC13 | D30 e D33 | Resultado mensal, metas alcançadas e pontuação | Pendente de revalidação |
| UC14 | Dependência com UC05 | Ativação e desativação dos alertas de limite | Pendente de integração |
| UC15 | D30 | Orientações do tutorial sobre os conceitos de saldo | Pendente de conferência |

### Checklist da reavaliação

- [x] Identificação da versão submetida à revisão documental.
- [x] Identificação dos casos de uso afetados pelas decisões D30 a D33.
- [x] Identificação das dependências e pendências registradas.
- [ ] Confirmação da clareza dos objetivos pelos responsáveis e revisores.
- [ ] Validação integral das regras de negócio e dos fluxos alterados.
- [ ] Aprovação dos contratos técnicos pelos responsáveis e revisores.
- [ ] Confirmação da estimabilidade e dos checklists técnicos atualizados.
- [ ] Registro da aprovação coletiva da versão reavaliada.

### Contrato entre UC04 e UC08

Conforme a [D30](decisoes.md#d30), o contrato documental estabelece:

- O UC08 fornece o saldo inicial em centavos inteiros e o mês de referência.
- O resultado do mês corresponde às receitas menos as despesas do período, independentemente do saldo inicial.
- No mês de referência, o saldo anterior corresponde ao saldo inicial.
- Nos meses seguintes, o saldo anterior corresponde ao saldo acumulado do mês anterior.
- O saldo acumulado corresponde ao saldo anterior somado ao resultado do mês.
- Nos meses anteriores à referência do saldo inicial, apresenta-se somente o resultado mensal.
- Sem saldo inicial, o saldo anterior considera os resultados dos meses anteriores com lançamentos.
- A alteração do saldo inicial recalcula os saldos afetados, sem modificar os resultados mensais.
- O indicador e o alerta de saldo negativo permanecem baseados no resultado do mês.

A D30 possui registro de validação na R10. A aprovação técnica do contrato pelos responsáveis e revisores e a adequação da implementação permanecem pendentes.

**Issue relacionada:** [#143](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/143).

### Contrato entre UC05 e UC14

O contrato registrado no UC14 utiliza `NotificationPreferences.isEnabled(tipo)` para consultar as preferências de notificações.

- O UC05 deve consultar a preferência do tipo `limite` antes de emitir alertas de limite.
- A desativação dessa preferência impede a emissão dos alertas correspondentes.
- O alerta de saldo negativo permanece sempre ativo, conforme a D27 e a R10.
- As permissões de notificação do dispositivo devem ser respeitadas.

A integração real permanece pendente, pois o UC05 utiliza sua própria configuração de alertas, conforme o registro anterior de dependências planejadas.

A aprovação técnica do contrato e a verificação integrada ainda precisam ser registradas.

### Desenvolvimento paralelo e integração

| Dependência | Desenvolvimento paralelo possível | Verificação após integração |
| --- | --- | --- |
| UC04 e UC08 | Cadastro e validação do saldo inicial; funções de cálculo com dados de teste | Recálculo e apresentação dos saldos reais após alteração do saldo inicial |
| UC05 e UC14 | Cálculo dos limites e configuração das preferências com dados simulados | Emissão ou supressão dos alertas conforme a preferência real |
| UC05 e UC12 | Cálculo de consumo e progresso das metas com dados de teste | Alertas das metas de gasto |
| UC04, UC12 e UC13 | Cálculo de resultados, selos e pontuação com dados simulados | Pontuação baseada nos resultados e nas metas reais |
| UC01, UC02 e UC03 | Tratamento de recorrências e apresentação dos lançamentos previstos | Consistência dos registros e dos totais apresentados no resumo |

O desenvolvimento paralelo não substitui a aprovação dos contratos nem a verificação da integração real.

### Pendências de negócio e implementação

| Decisão | Pendência | Referência |
| --- | --- | --- |
| D30 | Adequar os cálculos e a apresentação dos saldos | [#143](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/143) |
| D31 | Validar mês sem receitas, fronteira de 100%, travessias e textos das faixas; implementar a repetição dos alertas e os alertas das metas | [#157](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/157) e D31 |
| D32 | Validar recorrência anual e edição de séries; identificar lançamentos previstos | [#140](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/140) e D32 |
| D33 | Validar situações de progresso e prazo; adequar a meta de gasto ao total de despesas | [#158](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/158) e D33 |

As confirmações parciais registradas na R10 não eliminam as demais pendências. Os critérios sem evidência suficiente permanecem em aberto até nova avaliação pelos responsáveis e revisores.

## Histórico de versões

| Versão | Data | Descrição | Autor |
|---|---|---|---|
| 1.0 | 03/11/2026 | Adiciona as evidências da Definition of Ready do UC01 ao UC03 | Natan França |
| 1.1 | 30/11/2026 | Inclui as versões avaliadas e as alterações posteriores do UC01 ao UC03 e do UC08, as dependências planejadas e a decisão provisória do UC03 (issue #92) | Dante Scarpati |
| 1.2 | 01/12/2026 | Registra a preferência pelo calendário no UC03, manifestada na R10 | Dante Scarpati |
| 1.3 | 09/12/2026 | Registra a reavaliação documental do DoR após as decisões D30 a D33, os contratos técnicos e as pendências de integração e validação (issue #167) | Evellyn Rocha |
