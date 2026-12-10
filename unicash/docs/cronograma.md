# Cronograma e Entregas

O desenvolvimento do UniCash é conduzido como um projeto de software, seguindo uma abordagem iterativa e incremental baseada no DSDM. O cronograma organiza as fases do projeto, os timeboxes, as atividades de Engenharia de Requisitos e os principais produtos, e separa o que foi previsto do que tem evidência de execução.

O planejamento considera prazo e equipe como restrições fixas. O escopo é ajustado por meio da priorização MoSCoW, e os timeboxes são orientados pelo Backlog do Produto e pelos resultados das validações.

## Cadência adotada

A estratégia prevê timeboxes de até duas semanas ([seção 4.1](estrategia.md)). Na prática, os timeboxes têm de 7 a 14 dias, ajustados ao calendário da disciplina: o Timebox 1 teve 10 dias, o 2 teve 14, o 3 teve 10 e o 4 tem 14; o 5 terá 10 e a Implantação (Timebox 6), 7.

A Consolidação (09/10/2026 a 15/10/2026) e a Revisão e validação (13/11/2026 a 19/11/2026) não são timeboxes nem novas fases do DSDM: são marcos de entrega e revisão do calendário da disciplina. Os períodos de 11/09/2026 a 14/09/2026, 16/10/2026 a 19/10/2026 e 20/11/2026 a 23/11/2026 são intervalos do calendário.

O fechamento de cada timebox é demonstrado por três registros:

1. **Ata da revisão do timebox**, com a cliente, registrando o que foi demonstrado e o resultado de cada item do checklist estruturado avaliado;
2. **Atualização da tabela de situação** desta página, com período realizado, evidências e pendências;
3. **Destino das pendências**, transferidas ao timebox seguinte ou retiradas por repriorização MoSCoW registrada no [Registro de decisões](decisoes.md).

Os Timeboxes 1 a 3 não têm ata de revisão; essa ausência consta nas pendências de cada um.

## Linha do tempo

```mermaid
gantt
    title Fases, timeboxes e técnicas de ER do UniCash (DSDM)
    dateFormat YYYY-MM-DD
    axisFormat %d/%m
    todayMarker stroke-width:3px,stroke:#f59e0b
    section Preparação
    Pré-projeto                     :done, pp, 2026-08-29, 2026-08-31
    Viabilidade                     :done, vb, 2026-09-01, 2026-09-04
    Fundamentos                     :done, fd, 2026-09-05, 2026-09-10
    section Desenvolvimento Evolutivo
    Timebox 1                       :done, tb1, 2026-09-15, 2026-09-24
    Timebox 2                       :done, tb2, 2026-09-25, 2026-10-08
    Consolidação                    :done, cs1, 2026-10-09, 2026-10-15
    Timebox 3                       :done, tb3, 2026-10-20, 2026-10-29
    Timebox 4                       :done, tb4, 2026-10-30, 2026-11-12
    Revisão e validação             :rv, 2026-11-13, 2026-11-19
    Timebox 5                       :active, tb5, 2026-11-24, 2026-12-03
    section Técnicas de ER
    Recrutamento dos participantes  :rc, 2026-11-09, 2026-11-12
    Diário financeiro               :df, 2026-11-13, 2026-11-19
    Entrevista contextual           :ec, 2026-11-24, 2026-11-26
    Análise de tarefas              :at, 2026-11-26, 2026-11-27
    Teste de protótipo              :tp, 2026-11-30, 2026-12-03
    section Encerramento
    Implantação (Timebox 6)         :crit, im, 2026-12-04, 2026-12-10
    Pós-projeto                     :pos, 2026-12-11, 2026-12-17
```

## Situação das etapas

| Situação | Significado |
|---|---|
| **Concluída** | Encerrada, com evidência registrada para as atividades previstas. |
| **Concluída com pendências** | Encerrada, mas parte das atividades previstas não tem evidência ou foi deslocada para outra etapa. |
| **Em andamento** | Período em curso. |
| **Prevista** | Planejada, ainda sem execução. |

A coluna **Evidências registradas** cita apenas o que pode ser conferido: atas, decisões, issues do [Kanban](https://github.com/orgs/mdsreq-fga-unb/projects/123/views/6) e commits da documentação. O que estava previsto e não tem registro aparece em **Pendências**. A situação das issues corresponde à exportação do Kanban de 08/11/2026.

| Período previsto | Período realizado | Etapa | Situação | Evidências registradas | Pendências |
| --- | --- | --- | --- | --- | --- |
| 29/08/2026 a 31/08/2026 | 29/08/2026 a 31/08/2026 | Pré-projeto | Concluída | Entrevista com a cliente na Reunião Diagnóstico do Projeto ([R01](atas/posts/r01.md), 29/08/2026), com gravação no Teams; investigação do problema, registrada na reunião de diagnóstico e na matéria do G1 de 31/08/2026 ([seção 5.6](engenharia_de_requisitos.md#56-registro-das-decisoes-e-evidencias-de-execucao)); criação do repositório (31/08/2026); Rich Picture, Diagrama de Ishikawa e stakeholders ([Cenário](cenario.md), seções 1.3 a 1.6). | Nenhuma registrada. |
| 01/09/2026 a 04/09/2026 | 01/09/2026 a 04/09/2026 | Viabilidade | Concluída com pendências | Adoção do DSDM e do Kanban e formulário de conhecimentos técnicos ([R02](atas/posts/r02.md), [D04](decisoes.md#d04)); fronteiras de escopo ([Solução](solucao.md), seção 2.6). | Lista de riscos, registrada só em 14/11/2026 ([Riscos do projeto](riscos.md)). A declaração inicial dos requisitos ocorreu em 22/09/2026, no Timebox 1. |
| 05/09/2026 a 10/09/2026 | 06/09/2026 a 08/09/2026 | Fundamentos | Concluída com pendências | Documentação da Entrega 1 e publicação automática do site (commits de 06/09/2026 a 08/09/2026). | Business case sem registro. A arquitetura foi definida em 29/10/2026 e 30/10/2026 ([D18](decisoes.md#d18), [D19](decisoes.md#d19)), o backlog de requisitos foi criado em 05/10/2026 ([D14](decisoes.md#d14)) e a priorização ocorreu no Timebox 2. |
| 15/09/2026 a 24/09/2026 | 17/09/2026 a 24/09/2026 | Timebox 1 | Concluída com pendências | Workshop com a cliente ([R03](atas/posts/r03.md), [D05](decisoes.md#d05)); levantamento dos requisitos ([#9](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/9), 18/09/2026 a 23/09/2026); primeira versão dos requisitos em 22/09/2026 ([R04](atas/posts/r04.md), [D06](decisoes.md#d06)); lições aprendidas ([#8](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/8), concluída em 24/09/2026) e revisão da intervenção social ([#3](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/3), concluída em 27/09/2026). | Critérios de aceitação não produzidos, depois substituídos pelo checklist estruturado; prototipação sem registro no período; ata de revisão do timebox. |
| 25/09/2026 a 08/10/2026 | 25/09/2026 a 08/10/2026 | Timebox 2 | Concluída com pendências | Priorização com a cliente e a representante ([R05](atas/posts/r05.md), [D08](decisoes.md#d08)); avaliação cruzada dos requisitos do grupo CyberSetor ([#11](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/11), concluída em 28/09/2026) e tabela de feedback do grupo CyberSetor, com decisão e justificativa por requisito ([Requisitos Funcionais](requisitos_funcionais.md#feedback-do-grupo-cybersetor)); correções da avaliação cruzada e do professor em 28/09/2026 e 29/09/2026 ([D07](decisoes.md#d07)); estratégia ([#4](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/4), concluída em 30/09/2026); reunião de equipe ([R06](atas/posts/r06.md)); validação do MVP ([R07](atas/posts/r07.md), [D09](decisoes.md#d09) a [D12](decisoes.md#d12)); cenário ([#1](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/1), concluída em 05/10/2026); adoção de casos de uso ([R08](atas/posts/r08.md), [D13](decisoes.md#d13), [D14](decisoes.md#d14)); [Escopo do MVP](mvp.md) de 29/09/2026 a 08/10/2026. | Wireframes sem ata de validação; checklist estruturado não produzido; ata de revisão do timebox. |
| 09/10/2026 a 15/10/2026 | 09/10/2026 a 13/10/2026 | Consolidação | Concluída | [DoR e DoD](dor_dod.md) e feedback do grupo CyberSetor em 10/10/2026; processo de ER ([#5](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/5)) e solução proposta ([#2](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/2)), concluídas em 12/10/2026; cronograma ([#6](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/6)), interação ([#7](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/7)) e priorização ([#10](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/10)), concluídas em 13/10/2026; entrega da Unidade II em 13/10/2026. | Nenhuma registrada. |
| 20/10/2026 a 29/10/2026 | 21/10/2026 a 29/10/2026 | Timebox 3 | Concluída com pendências | Issues de correção da Unidade 2 ([#16](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/16) a [#27](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/27)) abertas em 21/10/2026; ajustes do DoR e do DoD em 23/10/2026; RN09 a RN20 em 26/10/2026 e 27/10/2026; RF65 a RF67 ([D16](decisoes.md#d16)); [UC01 a UC05](casos_de_uso.md) em 27/10/2026 e suas issues ([#28](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/28) a [#32](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/32)) em 28/10/2026; ajuste de requisitos ([#13](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/13), concluída em 28/10/2026); paleta ([D17](decisoes.md#d17)); stack ([D18](decisoes.md#d18)) em 29/10/2026. | O timebox foi usado em ER e decisões de arquitetura: incremento funcional, testes, demonstração e feedback previstos sem registro; ata de revisão do timebox. |
| 30/10/2026 a 12/11/2026 | 30/10/2026 a 12/11/2026 | Timebox 4 | Concluída com pendências | Firebase ([D19](decisoes.md#d19)); ambiente Expo Go e EAS com CI e CD ([#33](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/33)), atualização da stack ([#34](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/34)), arquivos de comunidade ([#35](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/35)) e configuração do GitHub Project ([#36](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/36)), concluídas em 31/10/2026; detalhamento dos UC01 a UC03 em 31/10/2026 e 01/11/2026; [checklists de DoR](evidencias_dor.md); Registro de decisões em 03/11/2026; repaginação do site ([#12](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/12), concluída em 04/11/2026); matriz de rastreabilidade em 04/11/2026; UC06 a UC09 e suas issues ([#43](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/43) a [#46](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/46)) em 04/11/2026; [D20](decisoes.md#d20) em 05/11/2026; revisão dos RNFs ([D21](decisoes.md#d21), [#21](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/21)). | UC01 ([#28](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/28)) concluído em 16/11/2026 e UC02 ([#29](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/29)) integrado posteriormente em 19/11/2026 pelo PR #55, ambos no marco Timebox 4; checklist estruturado dos casos de uso; comunicação das [D18](decisoes.md#d18) a [D21](decisoes.md#d21) à cliente; inclusão no catálogo do RF68, citado no UC07; issues da Unidade 2 ainda abertas. |
| 13/11/2026 a 19/11/2026 | Sem registro localizado | Revisão e validação | Prazo encerrado; execucao a comprovar | Sem ata especifica de revisao localizada. | Revisão do incremento do Timebox 4; estimativa de esforço dos RF59, RF61 e RF62, sem valor no campo Estimate do Kanban (os RF63 e RF64 foram retirados pela [D23](decisoes.md#d23)); repriorização MoSCoW do escopo dos Timeboxes 5 e 6. |
| 24/11/2026 a 03/12/2026 | 24/11/2026 a 03/12/2026 (fechamento retrospectivo em 08/12/2026) | Timebox 5 | Concluída com pendências | Incrementos integrados na `develop`; demonstrações na [R09](atas/posts/r09.md) e na [R10](atas/posts/r10.md); integração à `main` pelo PR #154 em 30/11/2026, 22:12 BRT; release `v1.0.0` publicada em 01/12/2026, 09:43 BRT, com APK; tag apontando para o commit de 01/12/2026, 09:30 BRT; CI `46641043476` no commit `396a840`. Detalhes em [Processo, timeboxes e versão entregue](processo_e_entrega.md). | Ata contemporânea de planejamento/revisão; homologação formal; UC14; alertas em aparelho; sincronização real e Rules publicadas; migração nativa; correspondência APK–EAS–commit; itens #140 a #152, #157 e #158. |
| 04/12/2026 a 10/12/2026 | Não iniciada | Implantação (Timebox 6) | Prevista, condicionada aos criterios de entrada | Não se aplica. | Confirmar estabilidade, testes e riscos antes da implantacao. |
| 11/12/2026 a 17/12/2026 | Não iniciada | Pós-projeto | Prevista | Não se aplica. | Não se aplica. |

## Planejamento e fechamento dos timeboxes

A tabela de situação mostra o que tem evidência em cada etapa. Esta seção registra, para cada timebox, o objetivo e os responsáveis definidos na abertura e o resultado e as pendências decididos no fechamento.

Os Timeboxes 1 a 3 não tiveram reunião de planejamento nem de revisão registrada. A abertura e o fechamento deles foram **reconstruídos em 14/11/2026** a partir das atas, das issues do Kanban, dos responsáveis atribuídos e do Registro de decisões. Esses registros não substituem a ata de revisão com a cliente, que continua pendente. O Timebox 4 é o primeiro com o escopo definido por marco no Kanban.

| Timebox | Objetivo | Responsáveis | Resultado no fechamento | Pendências e destino |
| --- | --- | --- | --- | --- |
| Timebox 1 (17/09 a 24/09) | Levantar a primeira versão dos requisitos com a cliente | Erick e Natan | Primeira versão dos requisitos; importação de extratos, grupos e gamificação entram como diferenciais ([D05](decisoes.md#d05)) | Critérios de aceitação: substituídos pelo checklist estruturado. Prototipação: passou ao Timebox 2. Ata de revisão: não feita |
| Timebox 2 (25/09 a 08/10) | Priorizar os requisitos e validar o MVP com a cliente | Erick, Natan e Caio; priorização sem responsável | MVP priorizado e validado; grupos e automação de relatórios saem do MVP ([D09](decisoes.md#d09)) e o funcionamento sem internet entra ([D10](decisoes.md#d10)) | Wireframes sem ata de validação e checklist estruturado: passaram ao Timebox 3 e seguem sem registro. Ata de revisão: não feita |
| Timebox 3 (21/10 a 29/10) | Corrigir a Unidade 2 e detalhar o MVP em casos de uso | Natan, Evellyn e Dante (casos de uso); Erick (requisitos); correções conforme a [participação registrada](#participacao-registrada-dos-integrantes) | UC01 a UC05 escritos; arquitetura definida como aplicativo móvel com base local ([D18](decisoes.md#d18)) | Issues da Unidade 2, incremento de software, testes e demonstração: passaram ao Timebox 4. Ata de revisão: não feita |
| Timebox 4 (30/10 a 12/11) | Base local, uso sem conta e cadastro de receitas e despesas (CP1, CP5) | Bruno (ambiente), Natan (UC01) e Evellyn (UC02) | UC01 implementado com testes e integrado à `develop`; arquitetura local-first com conta opcional ([D20](decisoes.md#d20)) e retirada da importação, dos comprovantes e do backup por arquivo ([D23](decisoes.md#d23)) | UC02 [#29](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/29): integrado posteriormente pelos PRs #55 e #73. Demonstração do UC01 à cliente e ata de revisão: pendentes, a fazer na Revisão e validação (13/11 a 19/11) |
| Timebox 5 (24/11 a 03/12) | Implementar e estabilizar o núcleo financeiro, os indicadores, as metas, as notificações e o tutorial; preparar a implantação (CP2, CP3, CP4, CP6 e CP8) | Dante (UC03), Leonardo (UC06); demais frentes conforme autoria dos PRs registrada em [Processo, timeboxes e versão entregue](processo_e_entrega.md) | 16 UCs integrados à `develop`; integração à `main` pelo PR #154 em 30/11/2026, 22:12 BRT; demonstrações R09/R10; release `v1.0.0` publicada em 01/12/2026, 09:43 BRT, com APK; CI verde no commit `396a840` | Homologação formal, UC14, alertas em aparelho, sincronização real, publicação das Rules, migração nativa e correspondência APK–EAS–commit. O fechamento é retrospectivo e está detalhado em [Processo, timeboxes e versão entregue](processo_e_entrega.md). |

As evidências de cada timebox (atas, issues, decisões e pull requests) estão na [tabela de situação](#situacao-das-etapas) acima e não são repetidas aqui.

O fechamento do Timebox 5 é retrospectivo e está detalhado em [Processo, timeboxes e versão entregue](processo_e_entrega.md). Não foi localizada uma ata contemporânea de planejamento ou de revisão desse timebox.

A partir do Timebox 6, a abertura e o fechamento devem ser registrados no momento em que ocorrem, numa ata de planejamento e numa ata de revisão, seguindo os três registros descritos em [Cadência adotada](#cadencia-adotada).

## Escopo por timebox

O escopo do Timebox 4 corresponde ao marco "Timebox 4" do Kanban. O dos timeboxes seguintes é uma proposta de replanejamento, a confirmar na repriorização de 13/11/2026 a 19/11/2026. Ela parte do recorte do [Escopo do MVP](mvp.md), das responsabilidades já atribuídas no [backlog de casos de uso](https://github.com/orgs/mdsreq-fga-unb/projects/130) e da [D20](decisoes.md#d20): a base local é pré-requisito de todas as funcionalidades e por isso vem primeiro, enquanto conta e sincronização dependem de estimativa ainda não feita.

| Timebox | CPs | RFs | Casos de uso e issues | Responsáveis | Situação do escopo |
| --- | --- | --- | --- | --- | --- |
| Timebox 4 | CP1, CP5 | Base local e uso sem conta (RF61, RNF34, RNF35, RN06); RF07 a RF10; RF15 a RF18; RF32 e RF33 | UC01 ([#28](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/28)), UC02 ([#29](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/29)); ambiente e CI ([#33](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/33) a [#36](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/36)) | Natan (UC01), Evellyn (UC02), Bruno (ambiente) | Avanco tecnico posterior: UC01 ([PR #48](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/48)) e UC02 ([PR #55](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/55), [PR #73](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/73)) integrados na develop; aceite deve ser comprovado separadamente |
| Timebox 5 | CP2, CP3, CP4, CP6, CP8 | RF11, RF40 (UC03); RF19 e RF65 a RF67, se validados (UC06); RF34 (UC04); RF37, RF38 (UC05); RF35 (UC08); RF39 (UC09); RF68 (UC07), após inclusão no catálogo; metas (RF12 a RF14, RF20, RF36); RF41, RF42, RF55; gamificação (RF44 a RF46) | UC03 ([#30](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/30)), UC06 ([#43](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/43)), UC04 ([#31](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/31)), UC05 ([#32](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/32)), UC07 ([#44](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/44)), UC08 ([#45](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/45)), UC09 ([#46](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/46)); UC12 (metas), UC13 (conquistas), UC14 (notificacoes) e UC15 (tutorial), documentados | Dante (UC03), Leonardo (UC06); demais a atribuir | Avancos tecnicos: UC04 ([PR #68](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/68)), UC05 ([PR #118](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/118)), UC08 ([PR #119](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/119)), UC03 ([PR #69](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/69)), UC06 ([PR #58](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/58), [PR #76](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/76)), UC12 ([PR #120](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/120)), UC13 ([PR #132](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/132)), UC14 ([PR #127](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/127)) e UC15 ([PR #117](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/117)) integrados na develop; [demonstrações, feedback e situação do aceite por caso de uso](engenharia_de_requisitos.md#situacao-da-validacao-por-caso-de-uso) |
| A decidir na repriorização | CP5, CP6 | Conta (RF01 a RF06, RF31) e sincronização (RF59, RF62) | UC10 ([PR #81](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/81)), UC11 ([PR #135](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/135), [PR #137](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/137)) e UC16 ([PR #121](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/121)) | Consultar backlog | A [D20](decisoes.md#d20) tornou a conta opcional. Com a retirada do backup por arquivo (RF63, RF64) pela [D23](decisoes.md#d23), a sincronização com conta é a única forma de recuperar os dados em outro aparelho (RNF40); quem usa o app sem conta não tem recuperação (risco R01 em [Riscos do projeto](riscos.md)) |
| Implantação (Timebox 6) | Recorte final do MVP | Sem novos RFs | Todos os casos de uso do recorte | Equipe | Verificação final com o checklist estruturado e correção de pendências |
| Após o MVP | CP1, CP2, CP6, CP7 | Grupos (CP7); importação de extratos e comprovantes (RF21, RF47 a RF50, RF60) e backup por arquivo (RF63, RF64), retirados do escopo atual; categorias próprias (RF65 a RF67), se não forem validadas | Não se aplica | Não se aplica | Fora do MVP ([D09](decisoes.md#d09), [D23](decisoes.md#d23)) |


### Replanejamento do Timebox 5 em 30/11/2026

Proposta elaborada em resposta a [#97](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/97).
O escopo original permanece como registro do planejamento,
mas a prioridade restante passa a ser a estabilizacao
dos incrementos ja integrados.

A capacidade efetiva em horas, a disponibilidade dos
integrantes e as atribuicoes atuais ainda precisam
ser confirmadas pela equipe.

#### Prioridades para o encerramento

| Prioridade proposta | Escopo | Resultado esperado |
| --- | --- | --- |
| P1 - Nucleo local | UC01, UC02, UC03, UC04, UC06 e UC08 | Persistencia, CRUD, saldo e resumo consistentes |
| P1 - Integracao financeira | UC05 e UC09 | Limites e consumo por categoria coerentes com as movimentacoes |
| P2 - Incrementos complementares | UC07, UC12, UC13, UC14 e UC15 | Corrigir defeitos e validar o que ja foi integrado, sem ampliar o escopo |
| P2 - Conta e sincronizacao | UC10, UC11 e UC16 | Tratar falhas de autenticacao e riscos de integridade e recuperacao |

As prioridades acima organizam a estabilizacao tecnica
e nao alteram a classificacao MoSCoW aprovada do MVP.

Falhas que ameacem integridade, privacidade ou perda
de dados devem ser tratadas como bloqueadoras,
independentemente do caso de uso.

#### Dependencias e trabalho transportado

| Dependencia | Evidencia | Verificacao necessaria |
| --- | --- | --- |
| UC02 e UC06 | [PR #55](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/55), [PR #58](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/58), [PR #73](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/73) e [PR #76](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/76) | CRUD, categorias em uso, historico e persistencia |
| UC03 e UC04 | [PR #69](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/69) e [PR #68](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/68) | Conciliar alteracoes sobrepostas no resumo e saldo; verificar totais e troca de mes |
| UC04 e UC08 | [PR #68](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/68) e [PR #119](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/119) | Saldo inicial, mes de referencia e continuidade mensal |
| UC05 e UC09 | [PR #118](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/118) e [PR #80](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/80) | Limites, percentuais, categorias e alertas |
| UC10 e UC16 | [PR #81](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/81) e [PR #121](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/121) | Autenticacao, pendencias, falhas e recuperacao dos dados sincronizados |
| UC12 e UC15 | [PR #120](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/120), [PR #117](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/117) e [R09](atas/posts/r09.md) | Tratar feedback das metas e preservar tutorial opcional |

A integracao do UC04 em 26/11 ocorreu depois
do UC03 em 24/11. A existencia dos merges nao
comprova a ausencia de regressoes na sobreposicao
entre os dois incrementos.

#### Distribuicao proposta da capacidade restante

| Data | Atividade prioritaria | Responsabilidade proposta | Entregavel |
| --- | --- | --- | --- |
| 30/11 | Triagem, estimativas e dependencias | Equipe | Backlog revisado e responsaveis confirmados |
| 01/12 | Integracao e estabilizacao do nucleo local | Responsaveis pelos UCs | Fluxos essenciais integrados |
| 02/12 | Testes de regressao e correcoes | Desenvolvedores e revisores | Resultados e defeitos registrados |
| 03/12 | Retestes e revisao do timebox | Equipe e cliente, conforme disponibilidade | Evidencias e decisao sobre implantacao |

Como proposta inicial, reservar pelo menos metade
da capacidade restante para integracao, testes,
correcoes e retestes. A reserva deve ser ajustada
apos a confirmacao das horas disponiveis.

Manter o limite de tres itens em In progress.
Nao iniciar novas funcionalidades enquanto houver
defeitos bloqueadores no nucleo local.

Se a capacidade for insuficiente, registrar os
itens transportados, seus riscos e o destino no
backlog e no Registro de decisoes.

#### Criterios de entrada na implantacao

Antes da implantacao prevista para 04/12/2026:

- Identificar a versao candidata e o commit correspondente.
- Executar testes automatizados e verificar o CI.
- Verificar os fluxos essenciais em dispositivo.
- Registrar e corrigir defeitos bloqueadores.
- Verificar integridade dos dados e isolamento entre contas.
- Registrar as limitacoes e os resultados da validacao.
- Confirmar o recorte de entrega com a cliente.

A situação verificada de cada critério, com evidência e pendência, está consolidada em [Processo, timeboxes e versão entregue](processo_e_entrega.md).

Caso algum criterio bloqueador nao seja atendido,
reavaliar a implantacao com a equipe e a cliente.
Nao considerar a data prevista como evidencia de entrega.

## Técnicas de ER previstas no processo

As técnicas abaixo constam da [seção 5.1](engenharia_de_requisitos.md) e não têm issue no Kanban. Os períodos são propostos e dependem do recrutamento pela cliente e pelas representantes; se não houver participantes suficientes, o corte deve ser registrado no Registro de decisões. A situação consolidada, com a distinção entre técnicas executadas, não executadas e sem evidência localizada, está na [seção 5.6](engenharia_de_requisitos.md#sintese-atividades-er). Cada técnica deve ganhar uma issue com responsável antes do início.

| Técnica | Período previsto | Participantes | Responsáveis | Situação |
| --- | --- | --- | --- | --- |
| Recrutamento dos participantes | 09/11/2026 a 12/11/2026 | Cliente e representantes dos segmentos | Leonardo | Prazo vencido; recrutamento sem comprovacao localizada |
| Diário financeiro | 13/11/2026 a 19/11/2026 | Cinco estudantes e três representantes de famílias, durante sete dias | Leonardo | Prazo vencido; execucao nao comprovada |
| Entrevista contextual | 24/11/2026 a 26/11/2026 | Dois estudantes e um representante de família, escolhidos entre os participantes do diário | Leonardo e Bruno | Prazo vencido; reprogramacao condicionada ao diario |
| Análise de tarefas | 26/11/2026 a 27/11/2026 | Equipe | Bruno | Prazo vencido; reprogramacao condicionada as evidencias |
| Teste de protótipo com tarefas | 30/11/2026 a 03/12/2026 (previsto) | Cinco estudantes e três representantes de famílias (previstos) | Natan (condução; ver divergência na [seção 5.6](engenharia_de_requisitos.md#tecnicas-nao-executadas-er)) e Leonardo (observação) | Teste externo não realizado por falta de recrutamento. Os protótipos foram validados somente com as clientes. |
| Questionário | A definir na repriorização de 13/11/2026 a 19/11/2026 | Estudantes e famílias recrutados pelas representantes dos segmentos | Leonardo | Nao aplicado; nova data a definir, se mantido |

**Divergência de responsável pelo teste de protótipo:** a [seção 5.1](engenharia_de_requisitos.md#desenvolvimento-evolutivo) registra Bruno na condução; esta tabela registra Natan. Não foi localizada ata, issue, comentário ou registro de planejamento que confirme um dos dois. A definição de papéis na [seção 7.1](interacao.md) não atribui a condução do teste a nenhum dos dois. A divergência permanece **pendente de confirmação** e não deve ser usada para atribuir a condução a nenhum dos dois.

**Validação dos protótipos:** esta tabela registra que os protótipos foram validados somente com as clientes; a seção 5.6 de ER registra que não há ata dessa validação. A afirmação da equipe não substitui o registro formal. A existência do protótipo e sua eventual apresentação não comprovam a validação; o detalhamento está na [seção 5.6](engenharia_de_requisitos.md#validacao-prototipos). A conclusão permanece no escopo da issue #164.

Até 13/11/2026, nenhuma das datas do diário financeiro, da entrevista contextual e da análise de tarefas foi reprogramada. O questionário não foi aplicado como instrumento estruturado: as dúvidas foram esclarecidas na reunião de diagnóstico (R01, 29/08/2026), com gravação no Teams (ver [seção 5.6](engenharia_de_requisitos.md#56-registro-das-decisoes-e-evidencias-de-execucao)).


### Reprogramacao das tecnicas de ER

Situacao revisada em 30/11/2026.

Os periodos originais da tabela anterior sao
preservados para comparacao entre previsao e execucao.
Nao foram localizadas evidencias suficientes de
recrutamento ou conclusao do diario financeiro.

| Atividade | Nova previsao proposta | Condicao |
| --- | --- | --- |
| Recrutamento | Confirmar ate 01/12 | Disponibilidade da cliente e representantes |
| Diario financeiro | Sete dias apos recrutamento | Participantes confirmados e instrumento preparado |
| Entrevista contextual | Apos conclusao do diario | Selecionar participantes e analisar registros |
| Analise de tarefas | Apos entrevistas | Evidencias de observacao disponiveis |
| Teste de prototipo | Data a confirmar | Participantes, tarefas e prototipo preparados |

O diario de sete dias nao cabe integralmente
no restante do Timebox 5 se iniciado agora.
A equipe deve decidir se transporta a atividade
ou adota uma tecnica reduzida, registrando
a justificativa e as limitacoes metodologicas.

A proposta de avaliação pós-disponibilização está na [seção 5.6](engenharia_de_requisitos.md#avaliacao-pos-disponibilizacao); ela aguarda manifestação da cliente, e sua execução permanece pendente, condicionada à confirmação da proposta, ao recrutamento dos participantes e à definição das condições de avaliação. A proposta não substitui as técnicas previstas. O comprovante da manifestação da cliente será incorporado à documentação quando estiver disponível.

A [R09](atas/posts/r09.md) registra demonstracao e feedback do aplicativo,
mas nao substitui o diario financeiro, as entrevistas
contextuais ou um teste estruturado de prototipo.

O risco R07 permanece relevante enquanto o
recrutamento e a representatividade nao forem comprovados.

## Participação registrada dos integrantes

A tabela reúne o que pode ser conferido (situação das issues em 17/11/2026): responsáveis pelas issues no Kanban, commits no repositório da documentação (sem contar merges) e participação nas atas. O número de commits mede apenas a documentação e não substitui a avaliação do conteúdo.

| Integrante | Issues sob responsabilidade | Commits na documentação | Atividades de ER com registro |
| --- | --- | --- | --- |
| **Bruno Bernardes Duarte** | Concluídas: [#5](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/5), [#33](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/33), [#34](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/34), [#35](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/35), [#36](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/36). Concluída depois: [#27](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/27) (17/11). Abertas: [#16](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/16), [#17](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/17) | 19, de 10/10/2026 a 03/11/2026 | Perguntas e transcrição da [R01](atas/posts/r01.md); formulário de conhecimentos ([R02](atas/posts/r02.md)); participação em [R08](atas/posts/r08.md); reestruturação do processo de ER; stack e sincronização ([D18](decisoes.md#d18), [D19](decisoes.md#d19)); Registro de decisões e colunas de origem e situação dos requisitos. |
| **Caio Pacheco Santos** | Concluída: [#4](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/4) | 5, de 28/09/2026 a 27/10/2026 | Comparativo de processos ([R02](atas/posts/r02.md)); participação em [R06](atas/posts/r06.md) e [R08](atas/posts/r08.md); correção dos requisitos; papéis do DSDM; correção do cálculo do MVP. |
| **Dante Fernandes Scarpati** | Concluída: [#2](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/2). Concluídas depois: [#21](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/21), [#26](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/26). Aberta: [#30](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/30) | 11, de 22/09/2026 a 13/10/2026 | Pesquisa de mercado ([R05](atas/posts/r05.md)); participação em [R02](atas/posts/r02.md), [R06](atas/posts/r06.md), [R07](atas/posts/r07.md) e [R08](atas/posts/r08.md); relação CP/RF e revisão da Visão do Produto; análise de soluções existentes; requisitos e regras de negócio da Unidade II. |
| **Erick Alves dos Santos** | Concluídas: [#3](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/3), [#7](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/7), [#8](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/8), [#9](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/9), [#11](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/11), [#13](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/13). Concluídas depois: [#18](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/18), [#19](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/19), [#24](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/24) | 19, de 24/09/2026 a 04/11/2026 | Levantamento dos requisitos e avaliação cruzada (com Natan); participação em [R02](atas/posts/r02.md), [R06](atas/posts/r06.md) e [R08](atas/posts/r08.md); intervenção social e lições aprendidas; ajuste dos requisitos pelo feedback; matriz de rastreabilidade e gráfico de priorização. |
| **Evellyn de Sousa Rocha** | Concluída: [#12](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/12). Concluída depois: [#27](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/27). Aberta: [#29](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/29) | 6, de 22/09/2026 a 12/10/2026 | Participação em [R05](atas/posts/r05.md); primeira versão dos requisitos funcionais e não funcionais; interação com a cliente; estratégia; repaginação do site. |
| **Leonardo Ramiro Alves de Oliveira** | Concluída: [#6](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/6). Concluída depois: [#20](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/20). Aberta: [#43](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/43) | 5, de 09/10/2026 a 12/10/2026 | Participação em [R05](atas/posts/r05.md), [R06](atas/posts/r06.md) e [R07](atas/posts/r07.md); atualização do cronograma; alinhamento das fases do DSDM na estratégia. |
| **Natan José França** | Concluídas: [#1](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/1), [#9](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/9), [#11](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/11). Concluídas depois: [#22](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/22), [#23](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/23), [#25](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/25), [#28](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/28) | 55, de 06/09/2026 a 05/11/2026 | Condução de [R01](atas/posts/r01.md), [R05](atas/posts/r05.md) e [R07](atas/posts/r07.md); participação em [R02](atas/posts/r02.md) e [R08](atas/posts/r08.md); documentação da Entrega 1; Escopo do MVP; DoR e DoD; regras de negócio; RF65 a RF67; UC01 a UC09; paleta de cores. |

A issue de priorização ([#10](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/10)) foi concluída sem responsável atribuído. Para que a execução das próximas atividades seja verificável, cada atividade de ER deve ter uma issue com responsável no Kanban, e a linha do histórico de versões deve citar essa issue.

## Controle do fluxo

O Kanban é utilizado para visualizar o fluxo de trabalho, identificar gargalos e acompanhar o trabalho em andamento durante os timeboxes. O limite de WIP é de 3 itens simultâneos na coluna *In progress*, com possibilidade de revisão nas retrospectivas caso sejam identificados gargalos recorrentes.

> **Acompanhe no GitHub Projects**
>
> - [Kanban do timebox](https://github.com/orgs/mdsreq-fga-unb/projects/123/views/6): fluxo de trabalho atual e limite de WIP.
> - [Backlog do Produto (MoSCoW)](https://github.com/orgs/mdsreq-fga-unb/projects/123/views/7): itens priorizados para o MVP e os próximos timeboxes, com prioridade, responsável, dependências, timebox, estado e DoR de cada item mantidos como campos do Project.
> - [Backlog de casos de uso](https://github.com/orgs/mdsreq-fga-unb/projects/130): casos de uso e checklists estruturados por CP.
>
> Os quadros ficam na organização `mdsreq-fga-unb` e só aparecem para quem é membro dela.

### Registro histórico do quadro em 14/11/2026

Como os quadros só aparecem para membros da organização, a situação do [Kanban do timebox](https://github.com/orgs/mdsreq-fga-unb/projects/123/views/6) é registrada aqui a cada fechamento. Os dados abaixo foram exportados do GitHub Project em 14/11/2026.

| Coluna | Itens | Issues |
| --- | --- | --- |
| Backlog | 2 | — |
| Ready | 3 | [#20](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/20) (Leonardo), [#24](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/24) (Erick), [#27](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/27) (Bruno e Evellyn) |
| In progress | **4** | [#16](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/16) e [#17](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/17) (Bruno), [#18](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/18) (Erick), [#23](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/23) (Natan) |
| In review | 2 | [#22](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/22) e [#25](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/25) (Natan) |
| Done | 20 | — |

**WIP observado:** a coluna *In progress* tem 4 itens, acima do limite de 3. Os quatro são issues de correção da Unidade 2, abertas em 21/10/2026 e ainda abertas três semanas depois.

**Gargalo identificado:** as correções da Unidade 2 ocupam o fluxo desde o Timebox 3 e competem com os casos de uso do MVP. Natan acumula um item em andamento e dois em revisão, e os itens em revisão não têm revisor atribuído.

**Decisão a tomar na Revisão e validação (13/11 a 19/11):** voltar a respeitar o limite de WIP, concluindo ou devolvendo a *Ready* um dos itens em andamento antes de puxar novos, e atribuir revisores aos itens em *In review*. A decisão tomada deve ser registrada no [Registro de decisões](decisoes.md).

Depois desta foto, as issues [#18](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/18), [#22](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/22), [#24](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/24) e [#25](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/25) foram fechadas em 15/11/2026 e a [#27](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/27) em 17/11/2026.

### Registro histórico do quadro em 15/11/2026

Nova exportação do GitHub Project, feita em 15/11/2026 para acompanhar a decisão acima:

| Coluna | Itens | Issues |
| --- | --- | --- |
| Backlog | 2 | [#45](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/45) e [#46](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/46) (sem responsável) |
| Ready | 2 | [#20](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/20) (Leonardo), [#27](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/27) (Bruno e Evellyn) |
| In progress | **1** | [#23](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/23) (Natan) |
| In review | **4** | [#16](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/16) e [#17](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/17) (Bruno), [#51](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/51) (Bruno), [#54](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/54) (Bruno) |
| Done | 27 | — |

**WIP observado:** a coluna *In progress* voltou a ficar dentro do limite de 3, com 1 item. As issues [#18](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/18), [#22](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/22), [#24](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/24) e [#25](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/25) foram concluídas.

**Gargalo identificado:** o acúmulo passou para *In review*, com 4 itens, todos de Bruno e sem revisor atribuído. A equipe não definiu limite de WIP para essa coluna; a proposta é adotar limite de 2 itens em *In review* e atribuir um revisor a cada item, decisão a confirmar na Revisão e validação e registrar no [Registro de decisões](decisoes.md).

Depois desta foto, em 17/11/2026, a [#45](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/45) foi atribuída a Evellyn e a [#46](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/46) a Erick, e as issues [#20](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/20) e [#23](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/23) foram fechadas.

As revisões de timebox e as validações serão realizadas com a cliente conforme os objetivos de cada ciclo. Os usuários finais considerados para validação são estudantes universitários e representantes de famílias, representados por Maria Vitória e Alana França. As práticas de testes automatizados, integração contínua e revisão por pull request serão mantidas durante os ciclos de desenvolvimento.

### Atualização do acompanhamento em 30/11/2026

As exportações de 14/11 e 15/11 são registros
históricos e não representam a situação atual
do Kanban. Seus valores de WIP foram preservados.

| Item | Evidência posterior | Situação |
| --- | --- | --- |
| UC02 | [Issue #29](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/29), [PR #55](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/55) e [PR #73](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/73) | Integrado em 19/11 pelo PR #55 e complementado em 20/11 pelo PR #73; demonstrado na [R09](atas/posts/r09.md), com feedback sobre classificações; aprovado conforme confirmação da equipe; evidências de testes conjuntos a consolidar |
| UC06 | [#43](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/43), [PR #58](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/58), [PR #73](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/73) e [PR #76](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/76) | Integrado em 20/11 e complementado em 22/11; validacao manual, migration nativa e sincronizacao real a comprovar |
| UC03 | [PR #69](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/69) | Integrado em 24/11; escolha lista/calendario e regressao com UC04 a comprovar |
| UC04 | [PR #68](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/68) | Integrado em 26/11; conciliacao e regressao conjunta com UC03 a comprovar |
| UC05 | [PR #118](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/118) | Incremento integrado |
| UC08 | [PR #119](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/119) | Incremento integrado |
| UC09 | [PR #80](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/80) | Incremento integrado |
| UC10 | [PR #81](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/81) e [R09](atas/posts/r09.md) | Incremento integrado; falhas de cadastro e entrada observadas na demonstração |
| UC12 | [PR #120](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/120) e [R09](atas/posts/r09.md) | Incremento integrado; feedback sobre metas de investimento |
| UC15 | [PR #117](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/117) e [R09](atas/posts/r09.md) | Incremento integrado; feedback positivo sobre tutorial opcional |

O estado aberto ou fechado de uma issue não equivale
ao estado de sua coluna no GitHub Project nem ao aceite
da funcionalidade.

Uma nova exportação do Kanban deve registrar as
colunas, os responsáveis, os revisores e o WIP atual.
Sem essa exportação, não se atribuem novos
valores de WIP nem se presume a eliminação dos gargalos.

## Evidências de construção

A [seção 4.1](estrategia.md#41-estrategia-priorizada) compromete a equipe com testes automatizados, integração contínua e revisão obrigatória por *pull request*. A publicação do site não comprova essas práticas; a tabela abaixo registra o que já tem evidência no repositório do aplicativo em 17/11/2026.

| Prática | Evidência | Situação |
| --- | --- | --- |
| Testes automatizados | O UC01 foi integrado com testes de unidade, serviço, telas e regras do Firestore, configurados com Jest em `mobile/` ([PR #48](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/48)) | **Parcial:** há testes do UC01. Faltam os testes das regras de saldo, orçamento e metas, que dependem do UC04, UC05 e UC08 (Timebox 5) |
| Integração contínua | O workflow `mobile-ci.yml` executa lint, verificação de tipos e `expo-doctor` a cada pull request ([PR #33](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/33)). O [PR #50](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/50), mesclado na `develop` em 14/11/2026, inclui os testes e as Security Rules no pipeline | **Parcial:** o pipeline da `develop` já executa os testes e as Security Rules, mas o PR #50 foi mesclado com a verificação de lint, tipos, testes e build falhando; só a verificação das Security Rules passou |
| Entrega contínua | O EAS Build gera o APK a cada versão publicada ([PR #33](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/33)) | **Histórico (17/11/2026):** configurada; ainda sem versão publicada. **Evolução:** a [release v1.0.0](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/releases/tag/v1.0.0) foi publicada em 01/12/2026, 09:43 BRT, com APK anexado; a tag `694a995f617743070934523aef69ca61cea1db82` aponta para o commit de 01/12/2026, 09:30 BRT. O [Mobile CI 46641043476](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/actions/runs/46641043476) passou 2/2 no commit `396a840`, não no commit exato da tag. O [Mobile Release 46646829792](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/actions/runs/46646829792) foi cancelado e não publicou o APK. A associação APK–EAS–commit ainda não está comprovada. |
| Revisão por pull request | Os PRs [#33](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/33), [#34](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/34) e [#35](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/35) tiveram revisão registrada. Os PRs [#47](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/47) e [#48](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/48), do aplicativo, e os PRs de documentação de 31/10 a 03/11 foram integrados sem revisão | **Não cumprida de forma consistente:** falta exigir revisão aprovada e CI verde na proteção das branches `develop` e `main` |

### Evolução das evidências de construção

A tabela anterior retrata 17/11/2026 e deve ser
interpretada como evidência histórica.

Posteriormente, foram integrados novos incrementos
com testes automatizados, incluindo UC02, UC03, UC04,
UC05, UC06, UC08 e UC12. Os respectivos PRs e as
evidências estão consolidados na
[matriz de ER](engenharia_de_requisitos.md) e no
[Escopo do MVP](mvp.md).

O PR #69 apresentou sucesso nas verificações
de lint, tipos, testes, build e Security Rules.
Isso não comprova que todos os demais PRs tenham
atendido aos mesmos critérios.

A [R09](atas/posts/r09.md) comprova a demonstração
e a coleta de feedback em 29/11/2026, mas não
o aceite integral do incremento.

Em 01/12/2026, a [release v1.0.0](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/releases/tag/v1.0.0)
foi publicada com um APK anexado. O [Mobile CI 46641043476](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/actions/runs/46641043476)
passou no commit `396a840`, anterior à tag; o [Mobile Release 46646829792](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/actions/runs/46646829792)
foi cancelado. O CI verde e o APK disponível não comprovam, isoladamente, a correspondência entre APK, build EAS e commit.

### Escopo efetivamente integrado e aceite

O [PR #69](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/69), integrado em 24/11/2026, implementou o resumo financeiro, os totais, o seletor mensal e a lista por dia. Naquela versão, metas e tutorial eram placeholders e a escolha entre lista e calendário aguardava a cliente. O PR relata 74 suítes e 1325 testes aprovados.

A [R09](atas/posts/r09.md) registra a demonstração do aplicativo em 29/11/2026, com a idealizadora e a representante dos estudantes. A versão exata apresentada na R09 não foi registrada. A [matriz de validação](engenharia_de_requisitos.md#situacao-da-validacao-por-caso-de-uso) registra a evidência e a situação de cada UC.

### Evidências de revisão em 29/11/2026

**Levantamento histórico de 29/11/2026:**

- PRs com aprovação registrada: #50, #55, #58, #68, #69, #76, #119 e #132.
- PRs sem revisão formal registrada: #48, #57 e #121.
- PRs com alterações solicitadas e sem aprovação registrada: #118 e #120.

**Verificação atualizada em 09/12/2026 (API do GitHub):**

- [#48](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/48), [#57](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/57), [#73](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/73), [#117](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/117), [#121](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/121), [#126](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/126), [#136](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/136), [#139](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/139), [#153](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/153) e [#154](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/154): nenhuma revisão formal registrada.
- [#118](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/118): alterações solicitadas por Erick em 25/11/2026; nenhuma aprovação posterior registrada.
- [#120](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/120): alterações solicitadas por Natan em 26/11/2026, em duas rodadas; nenhuma aprovação posterior registrada.
- [#177](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/177): o retorno do monitor é um comentário de revisão; não há revisão formal registrada na consulta.

**Como ler os estados:**

| Estado | Significado |
| --- | --- |
| Comentário informal | Observação no PR sem revisão formal submetida; não equivale a aprovação. |
| Revisão registrada | Revisão submetida no GitHub, com estado próprio. |
| Aprovação | Revisão com estado `APPROVED`; não substitui o aceite da cliente. |
| Alterações solicitadas | Revisão com estado `CHANGES_REQUESTED`; não é aprovação. |
| CI aprovado | Verificação automatizada concluída com sucesso; não substitui revisão humana. |
| Merge | Integração do código ou da documentação; não comprova revisão nem homologação. |
| Aceite da cliente | Registro de validação da cliente; distinto de revisão, CI e merge. |

A ausência de revisão formal registrada não prova que não tenha havido revisão informal. A integração também não comprova sucesso do CI nem aceite da cliente.

**Orientação atual do monitor ([#84](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/84)):** cada PR deverá ser revisado por outro integrante antes do merge; os PRs deverão entrar um por vez; a branch seguinte deverá ser atualizada após cada integração; os conflitos e testes deverão ser verificados novamente. Para esta rodada, o monitor sugeriu integrar o [#182](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/182) antes do [#177](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/177); a sugestão não foi executada nesta preparação. Não há evidência de proteção obrigatória de branches configurada, e nenhuma configuração administrativa foi alterada. A [#84](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/84) permanece aberta e tem outros encaminhamentos; este registro é complementar e não a declara integralmente resolvida.

## Histórico de versões

| Versão | Data | Descrição | Autor |
|---|---|---|---|
| 1.0 | 06/09/2026 | Adiciona documentação para entrega 1 | Natan França |
| 1.1 | 09/10/2026 | Cronograma atualizado da issue #6 | Leonardo Ramiro |
| 1.2 | 10/10/2026 | Explicita metodos de declaração de requisitos | Natan França |
| 1.3 | 12/10/2026 | Atualiza cronograma conforme feedback | Leonardo Ramiro |
| 1.4 | 12/10/2026 | Ajusta validações do cronograma | Leonardo Ramiro |
| 1.5 | 31/10/2026 | Adiciona consulta rápida de requisitos e plugins de navegação | Bruno Duarte |
| 1.6 | 31/10/2026 | Adiciona links para o Kanban e os backlogs no GitHub Projects | Bruno Duarte |
| 1.7 | 03/11/2026 | Inclui o histórico de versões | Bruno Duarte |
| 1.8 | 09/11/2026 | Separa previsão e evidência (issue #26): inclui a cadência adotada, a situação, o período realizado e as pendências de cada etapa com base nas atas, no Kanban e no histórico de commits, o escopo de RFs por timebox, os períodos das técnicas de ER e a participação registrada dos integrantes | Dante Scarpati |
| 1.9 | 13/11/2026 | Atualiza a situação do Pré-projeto, da Viabilidade e do Timebox 2 conforme as evidências da issue #18, registra as perguntas à cliente em reunião de 01/09/2026 e a situação do questionário e informa que as datas das técnicas de ER não foram reprogramadas | Erick Alves |
| 1.10 | 14/11/2026 | Corrige a data da reunião de diagnóstico (R01, 29/08/2026), remove a referência à reunião de 01/09/2026 e move a gravação do Teams para o Pré-projeto; troca o bloco de acompanhamento do GitHub Projects por markdown simples, para exibir corretamente na prévia do GitHub (issue #18) | Erick Alves |
| 1.11 | 14/11/2026 | Registra que prioridade, responsável, dependências, timebox, estado e DoR ficam como campos do Backlog do Produto no GitHub Project e remove as referências ao RF63 e RF64, retirados na D23 (issue #24) | Erick Alves |
| 1.12 | 14/11/2026 | Registra o planejamento e o fechamento dos Timeboxes 1 a 4, a situação do Kanban com o WIP observado, as evidências de construção e o vínculo com os riscos; alinha o escopo de backup e importação à D23 (issue #17) | Bruno Duarte |
| 1.13 | 15/11/2026 | Registra a situação do Kanban em 15/11/2026, com o WIP de *In progress* dentro do limite e o gargalo em *In review* (issue #17) | Bruno Duarte |
| 1.14 | 17/11/2026 | Reduz a tabela de timeboxes a objetivo, responsáveis, resultado e pendências, apontando para a tabela de situação; atualiza a situação das issues #18, #22, #24, #25, #27 e #28 e do PR #50 (issue #17) | Bruno Duarte |
| 1.15 | 20/11/2026 | Registra o fechamento das issues #20 e #23 na participação e a atribuição das issues #45 e #46 depois da foto do quadro de 15/11/2026 (issue #17) | Bruno Duarte |
| 1.16 | 29/11/2026 | Atualiza cronograma e evidencias de revisao (#84) | Evellyn Rocha |
| 1.17 | 30/11/2026 | Distingue registros historicos do Kanban, atualiza evidencias de construcao e registra a R09 (issue #91) | Evellyn Rocha |
| 1.18 | 30/11/2026 | Atualiza incrementos, dependencias, capacidade do Timebox 5 e previsoes de ER (issue #97) | Evellyn Rocha |
| 1.19 | 08/12/2026 | Registra o fechamento retrospectivo do Timebox 5 e a versao v1.0.0, distinguindo integracao, publicacao e homologacao (issue #160) | Leonardo Ramiro Alves de Oliveira |
| 1.20 | 09/12/2026 | Atualiza as evidências de entrega e a verificação de revisão dos PRs, incluindo o levantamento complementar de PRs sem revisão formal (#73, #117, #126, #136, #139 e #153), registra a orientação de revisão antes do merge e complementa a #84 sem encerrá-la (issues #84 e #160) | Leonardo Ramiro Alves de Oliveira |
| 1.21 | 08/12/2026 | Registra a síntese das técnicas de ER, a divergência de responsável pelo teste de protótipo, a proposta de avaliação pós-disponibilização ainda aguardando manifestação da cliente e a conciliação de evidências posteriores (issue #161) | Leonardo Ramiro Alves de Oliveira |
