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

O [PR #69](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/69) adotou a lista de receitas por dia de forma provisória, com a decisão entre lista e calendário pendente com a cliente. A escolha não era necessária para a fatia selecionada: o RF11 pede a soma das receitas do período, e o UC03 apresenta, além dela, as receitas de cada dia com lançamento, o que a lista atende. A equipe assumiu a lista como solução provisória. Na [R10](atas/posts/r10.md), a cliente Leinad preferiu o calendário para consultar as receitas do mês; o calendário foi integrado no [`c5174ef`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/c5174ef) pelo [PR #139](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/139) e aparece na [captura da gravação em Android](fluxos_verificacao_dod.md#uc03-calendario-em-android). A [#144](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/144) acompanha o aceite específico da versão instalada e a posição de Maria Vitória.

## Histórico de versões

| Versão | Data | Descrição | Autor |
|---|---|---|---|
| 1.0 | 03/11/2026 | Adiciona as evidências da Definition of Ready do UC01 ao UC03 | Natan França |
| 1.1 | 30/11/2026 | Inclui as versões avaliadas e as alterações posteriores do UC01 ao UC03 e do UC08, as dependências planejadas e a decisão provisória do UC03 (issue #92) | Dante Scarpati |
| 1.2 | 01/12/2026 | Registra a preferência pelo calendário no UC03, manifestada na R10 | Dante Scarpati |
| 1.3 | 09/12/2026 | Vincula a implementação do calendário do UC03 e a evidência em Android (#144). | Equipe UniCash |
