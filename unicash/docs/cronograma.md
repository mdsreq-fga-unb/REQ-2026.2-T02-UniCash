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
| 24/11/2026 a 03/12/2026 | 24/11/2026 a 03/12/2026 (fechamento retrospectivo em 08/12/2026) | Timebox 5 | Concluída com pendências | Incrementos integrados na `develop`; demonstrações na [R09](atas/posts/r09.md) e na [R10](atas/posts/r10.md); integração à `main` pelo PR #154 em 30/11/2026, 22:12 BRT; release `v1.0.0` publicada em 01/12/2026, 09:43 BRT, com APK; tag apontando para o commit de 01/12/2026, 09:30 BRT; CI `46641043476` no commit `396a840`. Detalhes em [Processo, timeboxes e versão entregue](processo_e_entrega.md). | Ata contemporânea de planejamento/revisão; homologação formal; UC14; alertas em aparelho; correspondência APK–EAS–commit; itens ainda abertos. Após 08/12, as issues #141, #142, #144, #150, #151, #152 e #156 foram encerradas com evidências parciais, detalhadas na [seção de replanejamento](#atualizacao-replanejamento-0812). |
| 04/12/2026 a 10/12/2026 | 04/12/2026 a 10/12/2026 (em andamento) | Implantação (Timebox 6) | Em andamento; não concluída | PR #177 e PR #178 integrados à documentação; PRs #186 a #190 abertos; teste gravado no Galaxy A56 em 09/12; deploy do site em 10/12. | Revisão e integração dos PRs abertos; P0/P1 remanescentes; homologação formal; avaliação longitudinal não executada. |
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

A atualização de 08/12/2026, com os grupos de teste integrado e os responsáveis, está na [seção de dependências e testes integrados](#dependencias-testes-0812).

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
- [#177](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/177): integrado em `ebc376b`; o retorno do monitor é um comentário de revisão, sem revisão formal registrada.

**Verificação atualizada em 10/12/2026 (API do GitHub):**

- [#178](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/178): integrado em `dbda4b4`, com `merged_at` às 13:27:30 BRT, com autorização do monitor; sem revisão formal registrada no GitHub.
- [#179](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/179): aberto, sem revisão formal registrada; este PR.
- [#186](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/186) a [#190](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/190): abertos, destinados à `main`, com jobs principais verdes e Maestro parcial; sem revisão formal; não integrados.
- [#182](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/182) e [#185](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/185): não incorporados a esta branch.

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

## Atualização do replanejamento em 08/12/2026, revisada em 10/12/2026 { #atualizacao-replanejamento-0812 }

Esta seção registra a situação observada em **08/12/2026**, preservada como fotografia histórica, e a revisão feita em **10/12/2026**, data da entrega acadêmica. O plano original, o replanejamento de 30/11 e as datas históricas permanecem preservados; esta atualização não substitui os registros anteriores nem comprova atividades realizadas. A linha do Timebox 5 na tabela de situação e o diagrama do topo permanecem como registros históricos; a leitura atualizada é a desta seção.

!!! warning "Registro de replanejamento"
    A capacidade em horas não está confirmada e as estimativas não estão registradas. As datas de 08/12 e 09/12 já passaram; 10/12 é o prazo acadêmico para correções, documentação e encaminhamento de PRs, não o prazo de homologação formal ou de implantação segura. O que foi efetivamente comprovado até 10/12 está separado do que permanece pendente.

| Apontamento | Situação em 10/12/2026 |
| --- | --- |
| 1. Fechamento efetivo do Timebox 5 | **Atendido**: fechamento retrospectivo documentado, com pendências preservadas. |
| 2. Capacidade e responsabilidades | **Parcialmente atendido**: distribuição documentada e atribuições do GitHub atualizadas; horas, estimativas e revisores ainda não confirmados. |
| 3. Priorização das pendências | **Atendido**: proposta de priorização técnica elaborada em 08/12/2026, com 7 P0, 14 P1 e 20 P2; distribuição original preservada e situação atual detalhada abaixo. |
| 4. Dependências e testes integrados | **Parcialmente atendido**: matriz revisada; parte das evidências foi registrada, mas não há homologação por fluxo. |
| 5. Destino das técnicas de ER | **Atendido**: técnicas preservadas; proposta de avaliação aguardando manifestação da cliente e não executada. |
| 6. Critérios de entrada na implantação | **Atendido**: sete critérios reavaliados em 10/12; nenhum foi declarado integralmente comprovado sem ressalva. |
| 7. Cronograma atualizado | **Atendido**: plano original, replanejamento e resultado observado até 10/12 separados. |

### Fechamento efetivo do Timebox 5 { #fechamento-timebox-5-0812 }

O período original foi **24/11/2026 a 03/12/2026**. O fechamento retrospectivo foi elaborado no âmbito da #160 e está consolidado em [Processo, timeboxes e versão entregue](processo_e_entrega.md), integrado pelo [PR #177](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/177). Esta tabela resume as categorias de fechamento e **não repete** a tabela dos 16 UCs, disponível no documento integrado. Não foi localizada ata contemporânea de planejamento ou revisão do Timebox 5; o registro é retrospectivo.

| Categoria | Atividades | Responsáveis conforme distribuição ou autoria comprovada | Evidência | Limite ou pendência |
| --- | --- | --- | --- | --- |
| **Concluídas** | Implementação e integração dos 16 UCs; integração à `main` pelo PR #154; release e tag `v1.0.0`; demonstrações R09 e R10; CI verde no commit `396a840`; consolidação documental | Equipe; Natan (integração, PR #154 e APK); Erick (autoria da release) | [PR #177](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/177), [PR #154](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/154), release `v1.0.0`, [R09](atas/posts/r09.md) e [R10](atas/posts/r10.md) | A integração não comprova homologação; a correspondência APK–EAS–commit não está comprovada. |
| **Parcialmente concluídas** | Teste em aparelho; sincronização real; exclusão de conta; migração nativa; regras de saldo, metas e alertas; evidências de DoD | Natan (#141, #142, #151, #152, #156 e #170); Dante (#146, #147, #149, #155, #157, #158); Bruno (#140, #143, #145, #148, #163); Erick (#168, #169 e #171) | [Evidências da DoD](evidencias_dod.md), PRs #137, #68, #118, #120, #80, #81 e #121; issues abertas | Teste no Galaxy S25 sem vídeo ou resultado por fluxo; notificações, Firebase real, migração e cálculos ainda pendentes. |
| **Não concluídas** | Homologação formal; UAT do UC14; alertas no aparelho; Firebase real e Rules publicadas; migração nativa; vínculo APK–EAS–commit; técnicas externas de ER | Erick (#171); Natan (#142); Dante (#146, #147, #157, #158); Leonardo (#160, #161) | [PR #177](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/177), [PR #178](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/178) e issues abertas | O envio do APK e o feedback positivo não substituem a homologação por fluxo. |
| **Transportadas para a implantação** | Correções P0/P1, testes integrados, retestes, consolidação de evidências e encaminhamento de PRs | Equipe, conforme distribuição da seção de capacidade | Issues #71, #133, #140 a #152, #155 a #158, #163, #165 e #168 a #171 | Dependem de capacidade confirmada e da conclusão das dependências externas. |
| **Encaminhadas ao pós-projeto** | Avaliação longitudinal de quatro semanas; técnicas de ER não executadas; melhorias P2 cujo transporte for decidido; homologação final | Leonardo e Evellyn (ER); Erick (#171); equipe | [PR #178](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/178) e issues de documentação | A avaliação não cabe até 10/12; não há data de início confirmada; o transporte de P2 depende de decisão. |

**Atualização em 10/12/2026.** O fechamento acima é a fotografia de 08/12. Depois dessa data, sete issues relacionadas foram encerradas. O encerramento administrativo não equivale, por si só, à comprovação integral do requisito.

| Issue | Encerramento | Alcance registrado | Limite que permanece |
| --- | --- | --- | --- |
| [#141](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/141) | Encerrada em 08/12/2026, 20:43 BRT | Persistência com encerramento forçado | A página de RNFs ainda não detalha a execução do caso exigido pelo RNF35; o encerramento não cobre todos os UCs. |
| [#142](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/142) | Encerrada em 08/12/2026, 20:54 BRT | Publicação das Security Rules e validação de envio, restauração e convergência no Firebase real, conforme relato da equipe, em UC01, UC02, UC06, UC08, UC12 e UC16 | Não cobre a fila de exclusão, a sincronização de preferências, o isolamento entre contas nem a homologação formal. |
| [#144](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/144) | Encerrada em 09/12/2026, 08:57 BRT | Calendário de receitas implementado no commit `c5174ef`, do PR #153, e coberto por teste do Resumo | A posição de Maria Vitória e o aceite do calendário pelas duas participantes não estão comprovados. |
| [#150](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/150) | Encerrada em 09/12/2026, 08:55 BRT | Textos e política de dados do tutorial | A validação com as clientes e representantes não está detalhada nesta página. |
| [#151](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/151) | Encerrada em 08/12/2026, 21:37 BRT | Execução 11 da fila processou dois pedidos, com dois removidos e nenhuma falha | Prazo da RN04, política de backups, validação da D35, responsável operacional e homologação formal permanecem pendentes. |
| [#152](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/152) | Encerrada em 08/12/2026, 21:40 BRT | Registro documental da pendência de estado de sincronização sem sessão no UC16 | O commit de encerramento é documental; a verificação de que “Pendente” desaparece e “Sincronização inativa” aparece não está comprovada. |
| [#156](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/156) | Encerrada em 08/12/2026, 21:45 BRT | Migração nativa do SQLite a partir de base antiga | A evidência de preservação de dados e vínculos não está detalhada nesta página; a correspondência com o APK publicado não foi refeita. |

### Capacidade e responsabilidades { #capacidade-responsabilidades-0812 }

A distribuição abaixo foi **comunicada por Leonardo** e considera a troca de issues com Evellyn. Ela não comprova disponibilidade em horas nem está refletida integralmente no GitHub. A coluna “GitHub em 08/12” preserva a fotografia histórica; a coluna “GitHub em 10/12” registra a consulta atual.

| Integrante | Issues na distribuição comunicada | GitHub em 08/12/2026 | GitHub em 10/12/2026 | Leitura atual |
| --- | --- | --- | --- | --- |
| **Leonardo** | #160, #161, #162, #166, #172, #173 e #176 | #160, #161, #166, #172 e #173 sem responsável; #162 e #176 em Evellyn | As sete issues estão em Leonardo | Divergência resolvida. #160 e #161 têm PRs integrados (#177 e #178), mas as issues seguem abertas aguardando validação do monitor; #172 está neste PR. |
| **Evellyn** | #85, #86, #91, #116, #164, #167 e #175 | #85, #86, #91, #116, #167 e #175 em Evellyn; #164 sem responsável; #162, #165 e #176 também nela | #85, #86, #91, #116, #164, #167 e #175 em Evellyn | #164 passou a estar atribuída; #162 e #176 foram para Leonardo; #165 ficou sem responsável. |
| **Natan** | #141, #142, #151, #152, #156 e #170 | As seis issues em Natan | #170 aberta em Natan; #141, #142, #151, #152 e #156 encerradas | Atribuição preservada. O encerramento dessas cinco issues não equivale à cobertura integral dos requisitos. |
| **Dante** | #71, #146, #147, #149, #155, #157 e #158 | Todas sem responsável no GitHub | Todas sem responsável no GitHub | A distribuição continua não refletida no GitHub. |
| **Erick** | #84, #144, #150, #159, #168, #169 e #171 | #84 em Evellyn; as demais sem responsável | #84 em Evellyn; #144 e #150 encerradas; #159, #168, #169 e #171 sem responsável | Atribuição de #84 não corresponde à distribuição; #144 e #150 foram encerradas. |
| **Bruno** | #133, #140, #143, #145, #148, #163 e #165 | #133 em Bruno; #165 em Evellyn; as demais sem responsável | #133 em Bruno; #165, #140, #143, #145, #148 e #163 sem responsável | Bruno é autor dos PRs #186 a #190; autoria de PR não equivale a assignee. #163 segue sem correção em PR. |
| **Caio** | Não incluído na distribuição | Nenhuma issue aberta atribuída | Nenhuma issue aberta atribuída | Não foram atribuídas tarefas; não há evidência de disponibilidade ou acordo. |

A tabela seguinte separa **capacidade confirmada** de **estimativa preliminar**. Não há horas confirmadas, estimativas registradas ou histórico de horas efetivamente utilizadas para nenhum integrante.

| Integrante | Trabalho previsto em 10/12/2026 | Estado em 10/12/2026 | Disponibilidade em horas | Revisão necessária |
| --- | --- | --- | --- | --- |
| **Leonardo** | Consolidar #160, #161, #172 e #173; conciliar #162 e #176 com Evellyn; apoiar revisão e fechamento | #177 e #178 integrados; #172 em revisão no PR #179; #173 em PR próprio; #160 e #161 aguardam validação do monitor | **Não confirmada** | Monitor Enzo (issues do professor); revisor interno a designar (internas) |
| **Evellyn** | #85, #86, #91, #116, #164, #167 e #175 | Todas abertas e atribuídas; #164 trata da validação dos protótipos | **Não confirmada** | Monitor Enzo (issues do professor); revisor interno a designar (internas) |
| **Natan** | #170 e acompanhamento das evidências de #141, #142, #151, #152 e #156 | #170 aberta; as demais encerradas, com limites registrados na tabela de encerramentos | **Não confirmada** | Monitor Enzo (issues do professor); revisor interno a designar (internas) |
| **Dante** | #71, #146, #147, #149, #155, #157 e #158 | Issues abertas, sem responsável no GitHub; pendências de cálculo, alertas e metas | **Não confirmada** | Monitor Enzo (issues do professor); revisor interno a designar (internas) |
| **Erick** | #84, #144, #150, #159, #168, #169 e #171 | #84 em Evellyn; #144 e #150 encerradas; #159, #168, #169 e #171 abertas sem responsável | **Não confirmada** | Monitor Enzo (issues do professor); revisor interno a designar (internas) |
| **Bruno** | #133, #140, #143, #145, #148, #163 e #165; PRs #186 a #190 | #133 atribuída; #186 a #190 abertos, sem revisão formal; #163 sem PR | **Não confirmada** | Monitor Enzo (issues do professor); revisor interno a designar (internas) |
| **Caio** | Nenhum trabalho atribuído | Sem issue aberta atribuída | **Não confirmada** | Não se aplica |

**Leitura da capacidade.** A quantidade de issues não é estimativa de horas. Não há **capacidade confirmada**, **estimativa preliminar registrada** nem **horas efetivamente utilizadas**. A distribuição é uma alocação nominal; a confirmação de horas, revisores e dependências continua necessária. Caio não foi incluído porque não há evidência de disponibilidade ou acordo. Os revisores internos também não estão designados.

**Situação do segundo apontamento:** parcialmente atendido. A distribuição e as atribuições do GitHub foram atualizadas, mas a disponibilidade em horas, as estimativas de trabalho restante, as dependências e impedimentos e os responsáveis pelas revisões ainda não foram confirmados.

**Mensagem proposta em 08/12/2026.** O texto abaixo é um registro histórico; não foi enviado e não substitui a confirmação de capacidade.

> Olá, Leonardo! Para fechar o replanejamento da #172, preciso que cada integrante confirme até 10/12 a disponibilidade em horas nos dias 08, 09 e 10/12, as dependências externas (cliente, Firebase, aparelho) e quem fará a revisão de cada PR. A distribuição de issues não equivale a capacidade; sem essas confirmações, o cronograma não pode afirmar que o escopo cabe no prazo. Pode consolidar as respostas e indicar quais P0/P1 devem ser preservados?

### Priorização das pendências { #prioridades-0812 }

**Origem da classificação.** A classificação P0/P1/P2 foi elaborada por Leonardo Ramiro Alves de Oliveira em 08/12/2026, no atendimento ao apontamento da [issue #172](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/172) referente à priorização de falhas que afetem a integridade dos cálculos, a proteção e a perda de dados.

Trata-se de uma proposta de priorização técnica construída a partir da análise das 41 issues relacionadas ao replanejamento, considerando suas descrições, os requisitos e decisões associados, as dependências entre casos de uso e os riscos para a implantação segura.

Essa classificação foi registrada originalmente no [commit 4b4694a](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/4b4694adf7cca4b186c90db2d7becefb75a7b371) do [PR #179](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/179). Ela não foi extraída de labels do GitHub, não substitui a priorização MoSCoW e não constitui uma classificação formalmente aprovada pela equipe ou pela cliente.

Os quantitativos de 7 P0, 14 P1 e 20 P2 correspondem à contagem das issues individualmente classificadas nas tabelas desta seção.

**Critérios adotados.**

| Prioridade | Critério |
| --- | --- |
| **P0** | Risco de perda de dados, exposição de informações, corrupção ou cálculo financeiro materialmente incorreto. |
| **P1** | Falha funcional relevante no núcleo do MVP ou dependência necessária para validação. |
| **P2** | Apresentação, experiência, documentação e melhorias que não bloqueiam a operação essencial. |

A classificação representa **criticidade técnica para a implantação** e não necessariamente prioridade acadêmica ou ordem definitiva de execução.

A coluna **Dados reais** indica se a pendência impede uma avaliação segura com dados reais. “Parcial” significa que a avaliação controlada com dados fictícios pode ocorrer, mas o fluxo afetado não deve ser considerado validado para uso real.

**Situação em 10/12/2026.** O conjunto relacionado ao replanejamento tem **41 issues** na classificação técnica proposta: 7 P0, 14 P1 e 20 P2. A consulta recuperou todas as 41 issues. A distribuição original da proposta é preservada sem reclassificação.

| Prioridade proposta | Total | Encerradas | Correção em PR aberto | Demais issues abertas | Leitura |
| --- | --- | --- | --- | --- | --- |
| **P0** | 7 | 4: #141, #142, #151 e #156 | 1: #143 no PR #188 | 2: #158 e #163 | Quatro P0 encerradas com alcance parcial; a correção de saldo está em PR, não integrada; duas P0 seguem abertas sem correção localizada. |
| **P1** | 14 | 0 | 2: #140 no PR #187 e #148 no PR #189 | 12 | Nenhuma P1 encerrada; duas têm correção em branch e as demais seguem abertas. |
| **P2** | 20 | 3: #144, #150 e #152 | 1: #145 no PR #186 | 16 | Três P2 encerradas; uma correção em PR e dezesseis demais issues abertas. |
| **Total** | **41** | **7** | **4** | **30** | **34 abertas; 4 delas associadas aos PRs corretivos #186 a #189.** |

As 34 issues abertas incluem documentos com PRs próprios, inclusive já integrados: #160 (#177), #161 (#178) e #172 (#179). O recorte de quatro correções de código é formado por #186 (#145), #187 (#140), #188 (#143) e #189 (#148). O #190 é uma proposta separada de melhorias de usabilidade e não integra esse recorte.

Os PRs #186 a #190 estão abertos, destinados à `main`, sem revisão formal registrada. Os jobs de lint, typecheck, testes, build e Security Rules concluíram com sucesso; o Maestro foi ignorado em parte dos PRs. No #189, os três fluxos do UC07 passaram no tamanho padrão e novamente em 360 dp, conforme o log do job; prints públicos foram localizados apenas do tamanho padrão. Nenhum dos PRs está integrado à `main` nem ao APK v1.0.0. As issues #160 e #161 têm PRs documentais integrados (#177 e #178), mas permanecem abertas aguardando validação do monitor. A #172 é o objeto deste PR.

| Issue | Tema | Tipo | Dados reais | Observação |
| --- | --- | --- | --- | --- |
| [#141](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/141) | Persistência com encerramento forçado | Evidência de teste | **Bloqueia** | Encerrada em 08/12/2026; a cobertura do RNF35 por todos os UCs não está detalhada nesta página. |
| [#142](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/142) | Sincronização real e isolamento | Evidência de teste e risco conhecido | **Bloqueia uso com conta** | Encerrada em 08/12/2026; Rules publicadas e envio, restauração e convergência validados em seis UCs conforme relato da equipe. Não cobre fila de exclusão, preferências, isolamento entre contas ou homologação. |
| [#143](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/143) | Saldo acumulado e novos nomes | Divergência de cálculo (D30) | **Bloqueia leitura correta** | Correção proposta no PR #188, aberto e sem revisão formal; não integrada à `main` nem ao APK v1.0.0. |
| [#151](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/151) | Exclusão de conta e limpeza local | Implementação e validação | **Bloqueia contas reais** | Encerrada em 08/12/2026; a execução 11 processou dois pedidos. Prazo da RN04, backups, D35, responsável operacional e homologação permanecem pendentes. |
| [#156](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/156) | Migração nativa do SQLite | Evidência de teste | **Bloqueia atualização de base existente** | Encerrada em 08/12/2026; a evidência não foi revalidada no APK v1.0.0 nem detalhada nesta página. |
| [#158](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/158) | Meta de gasto sobre o total de despesas | Divergência de cálculo (D33) | **Bloqueia metas corretas** | Aberta, sem PR localizado. O cálculo atual soma uma categoria; distorce a meta. |
| [#163](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/163) | RNF25, RNF35, RNF26 e RNF36 | Condição mínima não demonstrada | **Bloqueia dados reais** | Aberta, sem PR localizado. Sem criptografia local; persistência forçada, sincronização e isolamento ainda exigem ressalvas. |

| Issue | Tema | Tipo | Dados reais | Observação |
| --- | --- | --- | --- | --- |
| [#71](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/71) | Homologar faixa percentual de 1% a 100% | Validação pendente | Parcial | D24 implementada e normalizada; aceite da cliente pendente. |
| [#133](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/133) | Testes E2E com Maestro | Evidência de teste ausente | Parcial | Prints e vídeos dos fluxos; começa pelo UC13. |
| [#140](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/140) | Identificação de lançamentos previstos | Falha de compreensão (D32) | Parcial | Correção proposta no PR #187, aberto e sem revisão formal; não integrada à `main` nem ao APK v1.0.0. |
| [#146](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/146) | Alertas de limite das metas de gasto | Falha funcional | Parcial | RN03, RF37 e RF38; hoje os alertas são apenas de categoria. |
| [#147](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/147) | Preferência “limite” do UC14 nos alertas | Falha funcional | Parcial | Desligar o alerta no Perfil não afeta o UC05. |
| [#148](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/148) | Roteiros em aparelho e tamanhos de tela | Evidência de teste | Parcial | Testes Maestro do UC07 em dois tamanhos de tela propostos no PR #189, aberto e sem revisão formal; não integrados à `main`. |
| [#149](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/149) | Validação da D28 e do critério das metas de gasto | Validação pendente | Parcial | Selos e metas; aceite das clientes. |
| [#155](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/155) | Recálculo de indicadores e alertas após categorias | Verificação de risco | Parcial | Pode afetar UC05 e UC09 após criar, editar ou excluir categorias. |
| [#157](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/157) | Nova travessia da faixa de limite | Falha funcional | Parcial | D31; hoje o alerta é emitido no máximo uma vez por mês. |
| [#165](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/165) | Cobertura das regras e critérios de aceitação | Evidência de teste ausente | Parcial | Complementa a verificação e validação do MVP. |
| [#168](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/168) | DoD nos três níveis | Evidência e processo | Parcial | Bloqueia o fechamento formal, não a operação local. |
| [#169](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/169) | Fluxos completos do MVP | Validação integrada | Parcial | Jornada completa; revalidar as decisões da R10. |
| [#170](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/170) | Versão instalável e verificável | Identificação e evidência | Parcial | APK da release existe; vínculo com EAS e commit não comprovado. |
| [#171](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/171) | Homologação final | Validação e aceite | Parcial | APK enviado em 08/12; feedback positivo relatado; homologação por fluxo não registrada. |

| Issue | Tema | Tipo | Dados reais | Observação |
| --- | --- | --- | --- | --- |
| [#84](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/84) | Processo de ESW | Documentação e processo | Não | Relacionada ao PR #177. |
| [#85](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/85) | Processo de ER | Documentação e processo | Não | Relacionada ao PR #178. |
| [#86](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/86) | Rastreabilidade detalhada | Documentação | Não | Matriz detalhada e vínculos. |
| [#91](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/91) | Organização e atualização | Documentação | Não | Propagar mudanças entre catálogo, cronograma e issues. |
| [#116](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/116) | Rastreabilidade após revisão | Documentação | Não | Atualizar após a revisão dos casos de uso. |
| [#144](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/144) | Lista ou calendário no Resumo | Apresentação e decisão | Não | Encerrada em 09/12/2026; calendário implementado no commit `c5174ef`, do PR #153. A posição de Maria Vitória e o aceite das duas participantes permanecem pendentes. |
| [#145](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/145) | Percentual com uma casa decimal | Apresentação | Não | Correção proposta no PR #186, aberto e sem revisão formal; não integrada à `main` nem ao APK v1.0.0. |
| [#150](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/150) | Textos e política de dados do tutorial | Documentação e validação | Não | Encerrada em 09/12/2026; a validação com as clientes e representantes não está detalhada nesta página. |
| [#152](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/152) | Indicação de sincronização inativa | Apresentação e compreensão | Não | Encerrada em 08/12/2026 com registro documental; a ausência de “Pendente” e a presença de “Sincronização inativa” não estão comprovadas nesta página. |
| [#159](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/159) | Visão de produto e limites da versão | Documentação | Não | Reconciliar valor prometido e alcance real. |
| [#160](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/160) | Processo de ESW | Documentação e processo | Não | PR #177 integrado; issue aberta aguardando validação do monitor. |
| [#161](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/161) | Processo de ER | Documentação e processo | Não | PR #178 integrado em 10/12/2026; issue aberta aguardando validação do monitor. |
| [#162](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/162) | Requisitos funcionais | Documentação e consistência | Não | RF34/RF35, RF12 a RF14/RF20/RF36, RF37/RF38, RF58 e RF05. |
| [#164](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/164) | Validação dos protótipos | Representação e validação | Não | Sem ata de validação localizada; não antecipar a #164. |
| [#166](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/166) | Organização entre GitPages e GitHub | Documentação | Não | Conciliar estados e datas. |
| [#167](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/167) | DoR após mudanças de regras | Documentação e validação | Não | Reavaliar casos de uso. |
| [#172](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/172) | Cronograma | Planejamento | Não | Esta issue; correções neste PR #179. |
| [#173](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/173) | Site e indicadores da entrega | Documentação | Não | Reconciliar indicadores e evidências. |
| [#175](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/175) | Casos de uso | Documentação | Não | Revisar objetivos, fluxos e regras. |
| [#176](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/176) | Diagrama de casos de uso | Documentação e representação | Não | Revisar notação e semântica UML. |

**Leitura das prioridades.** As pendências P0 impedem a avaliação segura com dados reais no fluxo afetado. As P1 não impedem a operação local, mas bloqueiam a validação ou a homologação do fluxo afetado. As P2 não bloqueiam a operação essencial. A avaliação controlada com dados fictícios pode ocorrer sem conta e sem sincronização real, desde que os fluxos de #143 e #158 sejam corrigidos ou tenham seus resultados interpretados com essa limitação. Nenhuma issue aberta é automaticamente um defeito bloqueador: a tabela diferencia defeito, risco, evidência ausente, validação, limitação de escopo e documentação. As limitações de escopo já decididas — grupos, importação de extratos e backup por arquivo — permanecem fora do MVP por D09 e D23 e não foram reabertas nesta atualização.

**Prioridade técnica e prioridade acadêmica.** A proposta P0/P1/P2 mede a **criticidade técnica para a implantação segura**. A **prioridade acadêmica da Unidade 4** é outra dimensão: uma issue documental classificada como P2 pode continuar obrigatória para o prazo de 10/12/2026. Não transportar automaticamente todas as P2 para o pós-projeto; o transporte de qualquer item depende da capacidade confirmada, do impacto, da priorização acordada e do registro da decisão correspondente.

### Dependências e testes integrados { #dependencias-testes-0812 }

A matriz de dependências de 30/11 é preservada. Esta atualização acrescenta os grupos de teste integrado e os responsáveis conforme a distribuição comunicada. **A matriz não declara homologação**: a coluna de evidência separa o que foi registrado do que permanece pendente.

| Grupo de UCs | Issues e responsáveis | Decisão ou regra | Dependência | Teste integrado necessário | Resultado esperado | Evidência disponível | Situação atual |
| --- | --- | --- | --- | --- | --- | --- | --- |
| UC01 e UC02 | #140 (Bruno); #141 (Natan) | D32, RN12, RNF35 e RN06 | Movimentações, recorrências, previstos e persistência | Criar, editar e excluir receita e despesa; recorrência; lançamento previsto; encerramento forçado; reabrir offline | Dados preservados; totais e previstos corretos | PRs #48, #55 e #73; R09 e R10; PR #177; #141 encerrada | Parcial; #140 tem correção no PR #187, não integrada. |
| UC02 e UC06 | #155 (Dante); #156 (Natan); #43 fechada | D24, RN13, RN14 e RF67 | Categorias, despesas, séries e exclusão | Criar, editar e excluir categoria e limite; usar em despesa; excluir com despesa e série; recalcular indicadores | Despesas preservadas; vínculos e indicadores corretos | PRs #58, #73 e #76; #156 encerrada; #155 aberta | Parcial; migração encerrada com evidência não revalidada no APK; recálculo pendente. |
| UC03, UC04 e UC08 | #143 (Bruno); #144 (Erick) | D30, RF34, RF35, RN15 e RN16; preferência da R10 pelo calendário | Resumo, saldo anterior, saldo acumulado, saldo inicial e troca de mês | Registrar movimentações; navegar entre meses; conferir saldos; lista e calendário | Continuidade e totais consistentes | PRs #68, #69 e #119; R10; #144 encerrada; calendário no PR #153 | Parcial; #143 tem correção no PR #188, não integrada; aceite do calendário pendente. |
| UC05, UC06, UC09 e UC12 | #71, #145, #146, #147, #155, #157 e #158 (Dante e Bruno) | D31, RN03, RF37 a RF39; D33, RF12 a RF14, RF20 e RF36; D24 | Limites, consumo, metas, alertas e categorias | Limite em 80% e 100%; nova travessia; percentual; meta sobre total de despesas; recálculo após categoria; preferência | Indicadores corretos; sem alerta perdido ou duplicado; meta total | PRs #80, #118 e #120; R10; #145 no PR #186 | Parcial; #158 é P0 sem PR; #186 não integrado; #146, #147 e #157 abertas. |
| UC05, UC13 e UC14 | #133, #146, #147, #149, #157 e #171 (Dante, Bruno e Erick) | D28, D31, D27, RF44 a RF46 e RF58 | Alertas, conquistas, preferências e permissões | Alerta de limite; conquista; permissão permitida e negada; preferência desligada; aparelho | Notificação somente com preferência e permissão; conquista correta | R10; PRs #127 e #132; UAT do UC14 pendente | Parcial; comportamento no aparelho e homologação do UC14 pendentes. |
| UC10, UC11 e UC16 | #142, #151 e #152 (Natan); #163 (Bruno); #171 (Erick) | D29, D35, D36, RN04, RN06, RN07, RNF26 e RNF36 | Autenticação, exclusão de conta, sincronização, restauração e isolamento | Cadastro e login; exclusão e limpeza; sincronização e restauração em dois aparelhos; sincronização inativa; contas diferentes | Sem acesso cruzado; exclusão completa; convergência das réplicas | PRs #81, #137 e #121; #142, #151 e #152 encerradas; Rules publicadas conforme relato | Parcial; #142 e #151 têm evidência real com alcance limitado; #152 é documental; #163 e #171 abertas. |

### Destino das técnicas de ER e funcionalidades pendentes { #destino-er-0812 }

A [seção de Engenharia de Requisitos](engenharia_de_requisitos.md#avaliacao-pos-disponibilizacao) registra a situação das técnicas de ER. A proposta de avaliação longitudinal foi elaborada pela equipe e **aguarda manifestação da cliente**; não há comprovante de aprovação. A proposta **não foi executada** e não autoriza retirar, substituir ou encerrar automaticamente as demais técnicas.

| Item | Situação | Destino proposto | Condição ou decisão necessária |
| --- | --- | --- | --- |
| Recrutamento externo, diário financeiro, entrevista contextual e análise de tarefas | Sem evidência localizada | Avaliação controlada no pós-projeto, com dados fictícios; registro das limitações | Recrutamento, consentimento, disponibilidade e decisão formal sobre manter, substituir ou retirar. |
| Questionário estruturado e teste de protótipo com tarefas | Não executados | Avaliação controlada no pós-projeto, com dados fictícios; registro das limitações | Recrutamento, consentimento, disponibilidade e decisão formal sobre manter, substituir ou retirar. |
| Avaliação longitudinal de quatro semanas | Aguardando manifestação da cliente; não executada | Pós-projeto, após a implantação e o recrutamento | Não cabe até 10/12; não há data de início confirmada; depende de confirmação da proposta, recrutamento, segurança e disponibilidade. |
| Correções P0/P1 | Pendentes | Antes da implantação ou da avaliação com dados reais | Capacidade confirmada, dependências externas e retestes. |
| Melhorias P2 | Pendentes | A definir: correção no prazo acadêmico ou pós-projeto, conforme capacidade, impacto e decisão | Não bloqueiam a operação essencial; não há transporte automático para o pós-projeto. |
| Grupos, importação e backup por arquivo | Fora do MVP | Pós-projeto | Já retirados pela D09 e pela D23; não reabrir sem decisão. |
| Homologação formal | Pendente | Após correções, evidências e aceite por fluxo | #171 e confirmação da cliente; distinta do envio do APK. |

**Diferença entre as técnicas.**

| Técnica | O que mede | Situação |
| --- | --- | --- |
| Teste de tarefas com dados fictícios | Compreensão e execução em uma sessão; não mede hábitos reais | Não executado conforme a amostra prevista |
| Diário financeiro | Hábitos de registro ao longo de vários dias | Sem evidência localizada |
| Entrevista contextual | Contexto real de registro e consulta das finanças | Sem evidência localizada |
| Análise de tarefas | Decomposição das tarefas baseada em observações | Sem evidência localizada |
| Acompanhamento longitudinal | Uso continuado por quatro semanas | Aguardando manifestação da cliente; não executado |

A avaliação exclusivamente com dados fictícios não equivale à observação dos hábitos financeiros reais. Não há exigência de compartilhamento de informações financeiras pessoais. Nenhuma técnica foi formalmente retirada; qualquer retirada, substituição ou encerramento depende de decisão registrada e não é autorizada apenas pela proposta de avaliação longitudinal. O período original de pós-projeto (11/12/2026 a 17/12/2026) tem sete dias e não comporta sozinho uma avaliação de quatro semanas; ela poderá ultrapassar esse período, conforme disponibilidade, recrutamento e condições de segurança da versão. O envio do APK, o relato do Galaxy S25, a gravação de 09/12/2026 no Galaxy A56 com Android 16 e o feedback positivo das clientes não comprovam a execução da avaliação nem a homologação formal.

### Critérios de entrada na implantação { #criterios-entrada-0812 }

Os critérios são os já definidos pela equipe e consolidados no [PR #177](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/177). A avaliação abaixo incorpora as evidências de [Evidências da DoD](evidencias_dod.md), a [gravação em Android de 09/12/2026](fluxos_verificacao_dod.md#gravacao-em-android-de-09122026), os encerramentos de 08/12 e 09/12 e os PRs abertos em 10/12/2026.

| Critério | Situação | Fonte e data | Pendência ou dependência | Ação necessária |
| --- | --- | --- | --- | --- |
| Identificação da versão candidata e do commit | **Parcialmente atendido** | PR #154 (`33607d7`), tag `694a995`, `main` (`ea651c65`) e APK da release; PR #177 | APK–EAS–commit não comprovado | Registrar a correspondência ou formalizar a limitação. |
| Testes automatizados e CI | **Parcialmente atendido** | Mobile CI `46641043476`, 2/2 no commit `396a840`; jobs de lint, typecheck, testes, build e Security Rules com sucesso nos PRs #186 a #190; Maestro ignorado em parte; tag sem CI; Mobile Release cancelada; PR #177 | CI não executado no commit exato da tag; PRs ainda sem revisão formal; execução Android não integral | Registrar a relação entre commit, tag e CI e revisar os PRs abertos. |
| Verificação dos fluxos essenciais em dispositivo | **Parcialmente atendido** | Relato do Galaxy S25, sem vídeo ou resultados por fluxo; gravação de 09/12/2026 no Galaxy A56, Android 16, APK v1.0.0, com ações e resultados por fluxo; vídeos do UC04 no iPhone; smoke do UC06; Evidências da DoD | A gravação cobre apenas os fluxos registrados; notificações, data do S25, versão do Android e resultados por fluxo do S25 ausentes | Executar e registrar os fluxos restantes e as notificações; não generalizar a gravação para todos os UCs. |
| Registro e correção de defeitos bloqueadores | **Parcialmente atendido** | R09 registra falha de autenticação; R10 mostra a correção; #143 tem correção no PR #188; #140 no PR #187; #145 no PR #186; #158 e #163 abertas; PR #177 | Correções em PR não integradas; #158 e #163 sem correção localizada; falta registro consolidado de defeitos e correções | Revisar e integrar os PRs; corrigir ou aceitar formalmente cada P0 antes de dados reais. |
| Integridade dos dados e isolamento entre contas | **Parcialmente atendido** | #142 e #151 encerradas com evidência real; #156 encerrada; #163 aberta; Rules publicadas conforme relato da equipe; testes automatizados e Emulator Suite | #142 não cobre fila de exclusão, preferências nem isolamento entre contas; #151 não comprova prazo da RN04, backups ou D35; criptografia local e migração revalidada no APK pendentes | Registrar o alcance e as limitações; testar isolamento, prazos e backups; manter #163 aberta. |
| Registro das limitações e resultados de validação | **Parcialmente atendido** | R09, R10, matriz de ER, Evidências da DoD, fluxos de verificação e gravação do A56; PR #177 e PR #178 | Checklists e evidências manuais incompletos; avaliação longitudinal não executada; proposta aguardando manifestação da cliente | Consolidar limitações e evidências por fluxo; não tratar a gravação como homologação. |
| Confirmação do recorte de entrega com a cliente | **Parcialmente atendido** | 15 dos 16 UCs com feedback positivo; UC14 pendente; APK enviado em 08/12 com retorno positivo relatado | Homologação formal por fluxo e aceite da versão final ausentes | Registrar o aceite por fluxo ou manter a pendência. |

**Estados distintos da avaliação.** A disponibilização do APK, o envio às clientes, o feedback positivo relatado, o teste controlado com dados fictícios, o uso com dados financeiros reais, a implantação segura e a homologação formal são estados distintos. A gravação do Galaxy A56 registra apenas os fluxos e trechos listados; não comprova todos os 16 UCs nem o aceite formal. O teste controlado com dados fictícios não elimina os riscos dos defeitos de saldo (#143) e de metas (#158); esses defeitos devem ser registrados como limitações dos fluxos avaliados. A ausência de risco imediato aos dados reais não significa que os cálculos estejam corretos.

**PRs abertos em 10/12/2026.** Os PRs #186 (percentual com uma casa), #187 (lançamentos previstos), #188 (saldo acumulado), #189 (Maestro do UC07 em dois tamanhos de tela) e #190 (proposta de melhorias de usabilidade) estão abertos, sem revisão formal. Os jobs de lint, typecheck, testes, build e Security Rules concluíram com sucesso nos cinco PRs; o Maestro foi ignorado em parte deles. No #189, os três fluxos do UC07 passaram no tamanho padrão e novamente em 360 dp, conforme o log do job; prints públicos foram localizados apenas do tamanho padrão. Eles não estão integrados à `main` nem ao APK v1.0.0; portanto, não alteram os critérios até a integração e a revalidação.

**Conclusão dos critérios.** A implantação não está integralmente concluída. O APK foi disponibilizado e enviado, há relato de teste no S25 e gravação no A56, e foram encerradas issues com evidências parciais. Ainda não há homologação formal por fluxo, correspondência comprovada entre APK, EAS e commit, isolamento entre contas comprovado, criptografia local ou avaliação longitudinal. A data de 10/12 é o prazo acadêmico para correções e PRs, não uma data de implantação segura.

Além dos sete critérios, permanece a condição já prevista no cronograma: quando um critério bloqueador não for atendido, a implantação deve ser reavaliada com a equipe e a cliente. Não há evidência de que essa reavaliação tenha ocorrido; ela permanece pendente.

### Cronograma operacional proposto { #cronograma-operacional-0812 }

A tabela separa o plano, o resultado efetivamente observado até **10/12/2026** e o que permanece pendente. As datas de 08/12 e 09/12 já passaram e não são apresentadas como planejamento futuro.

| Data | Plano original ou replanejado | Resultado observado até 10/12/2026 | Pendências e encaminhamento |
| --- | --- | --- | --- |
| **08/12/2026** | Triagem, confirmação de disponibilidade, revisores e prioridades; iniciar P0 possíveis | APK enviado às clientes; PR #178 aberto; #141, #142, #151, #152 e #156 encerradas entre 20:43 e 21:45 BRT; capacidade e revisores não confirmados | A confirmação de capacidade nunca foi registrada; #160 e #161 seguem abertas. |
| **09/12/2026** | Correções P0/P1 e testes, respeitando o WIP | PR #177 integrado às 17:03 BRT; #144 e #150 encerradas pela manhã; gravação no Galaxy A56 e atualização das evidências; #178 corrigido e publicado | As correções P0/P1 não foram concluídas; #143, #158 e #163 permanecem. |
| **10/12/2026** | Retestes, consolidação de evidências e encaminhamento dos PRs para revisão | PR #178 integrado em `dbda4b4`, com `merged_at` às 13:27:30 BRT; Pages com build e deploy success; PR #179 em atualização; PRs #186 a #190 abertos, com jobs principais verdes e Maestro parcial, sem revisão formal | Revisão e integração dos PRs abertos; P0/P1 remanescentes; aceite da cliente; homologação formal não concluída. |
| **Pós-projeto** | Avaliação longitudinal de quatro semanas, técnicas de ER e melhorias P2 | Não iniciado; proposta aguardando manifestação da cliente | Confirmação da proposta, recrutamento, consentimento, segurança e disponibilidade. |

O diagrama da linha do tempo no início desta página é **histórico** e foi preservado; a proposta operacional está na tabela acima.

**Limite de WIP e reserva de capacidade.** O projeto registra limite de **3 itens em `In progress`**. Esse limite se aplica à coluna do Kanban, não à equipe como um todo; o limite de 2 itens em `In review` foi proposto em 15/11, mas não há decisão registrada. Não há exportação atual do quadro; portanto, não é possível confirmar o WIP real. A proposta é manter o limite de 3 em `In progress`, não iniciar novas funcionalidades enquanto houver P0 aberto e reservar capacidade para integração, revisão, testes e retestes. Nenhuma hora é presumida.

### Limitações e bloqueios { #limitacoes-0812 }

- A capacidade em horas, as estimativas e o histórico de horas não estão registrados; não é possível comprovar que o escopo cabe até 10/12.
- Os PRs #177 e #178 foram integrados; os históricos 1.19 a 1.22 estão nesta branch. As issues #160 e #161 seguem abertas aguardando validação do monitor.
- O encerramento de #142, #151 e #152 não comprova, isoladamente, isolamento entre contas, prazos da RN04, política de backups, validação da D35 ou homologação formal.
- Os PRs #186 a #190 estão abertos, sem revisão formal e sem integração à `main`; não devem ser atribuídos ao APK v1.0.0.
- A gravação do Galaxy A56 cobre apenas os fluxos registrados e não equivale à homologação de todos os UCs.
- Dependem de validação da cliente ou de conciliação do registro: #71, #143, #149 e #171; #144 e #150 estão encerradas, mas a validação correspondente não está comprovada.
- Dependem de Firebase real e Rules: #163; #142 e #151 foram encerradas com evidência real de alcance parcial.
- Dependem de aparelho e notificações: #148 e #171; #141 foi encerrada, mas a cobertura do RNF35 por todos os UCs não está detalhada.
- Depende de migração nativa: #156 foi encerrada; a revalidação no APK v1.0.0 permanece pendente.
- Depende de identificação da versão: #170.
- Não há exportação atual do Kanban; o WIP real e os revisores não estão confirmados.
- Caio não foi incluído na distribuição; não há evidência de disponibilidade ou acordo.
- A avaliação longitudinal de quatro semanas aguarda manifestação da cliente, não foi executada e não tem data de início confirmada.
- A proposta P0/P1/P2 é técnica e não altera a classificação MoSCoW aprovada.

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
| 1.22 | 10/12/2026 | Revisa o replanejamento em 10/12/2026: fechamento do Timebox 5, atribuições e capacidade, prioridades P0/P1/P2, dependências, critérios de entrada, situação dos PRs #186 a #190, evidências do Galaxy A56, proposta de avaliação aguardando manifestação da cliente e situação da entrega acadêmica (issue #172) | Leonardo Ramiro Alves de Oliveira |
