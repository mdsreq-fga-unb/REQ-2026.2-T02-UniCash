# Processo, timeboxes e versão entregue

Esta página consolida a leitura de processo da Unidade 4 e da versão `v1.0.0` do UniCash. Ela foi elaborada em **08/12/2026** a partir do cronograma, das atas R09 e R10, dos pull requests, do GitHub Actions, da tag e da release.

!!! warning "Registro retrospectivo"

    O fechamento do Timebox 5 apresentado aqui é um **registro documental retrospectivo**. Não foi localizada uma ata contemporânea de planejamento ou de revisão do Timebox 5. Este texto não substitui essa ata nem uma homologação da cliente.

## 1. Estados usados nesta documentação

Os termos abaixo não são sinônimos. A documentação usa cada um com o significado registrado nesta tabela.

| Estado | Significado | Evidência típica | Não significa |
| --- | --- | --- | --- |
| **Implementado** | O fluxo ou incremento existe em código e foi submetido em um PR. | PR, código, testes do PR. | Que o incremento foi integrado, demonstrado ou aceito. |
| **Integrado na develop** | O PR foi mesclado na branch de desenvolvimento. | Merge commit, data e branch de destino. | Que a versão foi publicada na `main` ou homologada. |
| **Testado** | Há resultado de teste automatizado, CI ou verificação manual para o incremento. | Relatório do PR, execução do GitHub Actions, roteiro manual. | Que o teste cobre todos os fluxos ou que a cliente aprovou o resultado. |
| **Demonstrado** | O incremento foi apresentado em uma sessão registrada. | R09 ou R10, com data, participantes e trecho localizado. | Que a versão apresentada corresponde ao commit da release ou que houve aceite formal. |
| **Feedback positivo** | Participantes manifestaram concordância ou avaliação favorável em uma demonstração. | Trecho da R09/R10. | Aprovação formal, homologação ou aceite da versão final. |
| **Aprovação atribuída pela equipe** | A equipe classificou o UC como apresentado e aprovado com base no feedback. | Matriz de validação e registro da equipe. | Homologação de negócio ou cumprimento dos níveis 2 e 3 do DoD. |
| **Aceite da versão final** | A cliente aceitou a versão efetivamente entregue, identificada por commit ou APK. | Registro de aceite vinculado à versão. | Aceite de uma demonstração genérica ou de um incremento anterior. |
| **Homologado** | A cliente validou o resultado conforme os critérios de negócio aplicáveis. | Registro de aceite e checklist do DoD, quando aplicável. | Que o código foi integrado ou que existe APK. |
| **Integrado à `main`** | O merge de um PR foi confirmado na `main` e o commit integrado é ancestral da versão. | Merge commit, branch de destino e ancestralidade. | Publicação em tag/release, disponibilização de APK ou entrega oficial. |
| **Publicado em tag/release** | Existe uma tag e/ou release publicada apontando para um commit. | Tag, release e data de publicação da release. | Que a data do commit é a data de criação da tag, que o APK corresponde ao commit ou que houve homologação. |
| **APK disponibilizado** | Há um asset de APK anexado à release. | Asset, tamanho e data de upload. | Correspondência com o build EAS e o commit, instalação, execução ou aceite. |
| **Entrega oficial conforme o DoD** | Os níveis aplicáveis do DoD foram cumpridos e a entrega foi registrada como aceita. | Checklist dos níveis 1–3 e registro de aceite. | Apenas a existência de tag, release ou APK. |
| **Encerramento administrativo** | O cartão do GitHub Projects foi movido; o fechamento de uma issue ou de um PR, quando ocorrer, é um evento separado. | Estado do cartão e histórico da issue/PR. | Conclusão técnica, teste completo ou homologação. |

### 1.1 Automação de status

O workflow [`status-casos-de-uso.yml`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/blob/main/.github/workflows/status-casos-de-uso.yml) e o script `status-casos-de-uso.sh` movem o cartão (item do quadro) das issues citadas no PR para:

- **In progress** quando o PR está em rascunho ou foi fechado sem merge;
- **Test** quando o PR está aberto para revisão;
- **Done** quando o PR é mesclado.

O script não fecha issues nem pull requests. O fechamento é um evento distinto, registrado no histórico do item, e não é executado por esse workflow. A opção **Done** recebe o cartão quando o PR é mesclado; ela não encerra a issue.

O hook `github_status.py`, usado na geração deste site, deriva o estado técnico dos casos de uso a partir dos PRs: **Implementado na develop** ou **Publicado na main**. O card do site já informa que esse status não comprova implementação integral, testes completos, homologação ou aceite da cliente.

Em build local sem `GITHUB_TOKEN`, o hook reutiliza o JSON publicado em `consulta/dados/github.json`; nesse caso, os cards podem refletir a data da última coleta publicada. No workflow do GitHub Pages, o token é fornecido e a coleta é feita na API.

Portanto, **Done no GitHub Projects é um estado administrativo do cartão, e “Publicado na main” é um estado de integração técnica**. Nenhum deles substitui os níveis 1, 2 e 3 da [Definition of Done](dor_dod.md#nivel-1-done-tecnico-implementado-e-pronto-para-review-e-homologacao).

## 2. Versão efetivamente entregue

### 2.1 Integração e publicação

| Item | Registro verificado |
| --- | --- |
| PR de integração à `main` | [#154 — Primeira versão do UniCash à main](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/154), base `main`, head `develop` (`90dba6c`) |
| Merge do PR #154 | `33607d70441b440d9065a0bd19eece06a281e75b`, em **30/11/2026, 22:12 (BRT)** |
| Tag `v1.0.0` | `694a995f617743070934523aef69ca61cea1db82`. A tag é leve e aponta para o commit datado de **01/12/2026, 09:30 (BRT)**; a data de criação ou de publicação da tag não pode ser comprovada pela API consultada. |
| HEAD da `main` na verificação | `ea651c658495ae9b84f6af53fd7f3d1486f66b91`, em **01/12/2026, 09:48 (BRT)** |
| Release | [UniCash v1.0.0](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/releases/tag/v1.0.0), criada em **01/12/2026, 09:30 (BRT)** e publicada em **01/12/2026, 09:43 (BRT)** |
| APK | asset `application-fbf7aaf9-0654-488f-9f0a-172e5b54e920.apk`, 109.955.774 bytes, enviado à release em **01/12/2026, 09:52 (BRT)** |

A tag `v1.0.0` é ancestral da `main`, e o merge do PR #154 é ancestral da tag. A `main` tinha, na verificação, um commit posterior à tag (`ea651c65`) que altera apenas o `README.md`. A data de 01/12/2026, 09:30 (BRT) é a do commit apontado pela tag; não é uma data comprovada de criação ou de publicação da tag.

### 2.2 CI, release e correspondência do APK

| Evidência | Resultado |
| --- | --- |
| Mobile CI `46641043476` | **2/2 jobs com sucesso**, no commit `396a840` |
| Mobile Release `46646829792` | **Cancelada**; a etapa `eas build` foi cancelada e as etapas de download e publicação do APK não foram executadas |
| Check runs da tag `694a995` | Apenas o job cancelado do Mobile Release; não há Mobile CI com sucesso no commit exato da tag |
| Diferença `396a840..694a995` | Apenas `.github/workflows/mobile-release.yml`; não há alteração de código do aplicativo entre o commit testado e a tag |

O CI verde foi executado no commit `396a840`, um commit antes da tag, e não diretamente em `694a995`. A diferença entre os dois é restrita ao workflow de release, mas a documentação não deve afirmar que a tag foi testada pelo CI.

O APK disponível na release foi enviado depois do cancelamento do workflow. O `README.md` da `main` aponta para o build EAS `fbf7aaf9-0654-488f-9f0a-172e5b54e920`; a verificação desse endereço em 08/12/2026 retornou que **não existe build de distribuição interna nessa URL**. Assim:

- o asset do APK **existe e está disponibilizado** na release;
- o link do EAS **não foi confirmado**;
- a correspondência entre o APK, a tag `v1.0.0` e o commit `694a995` **não está comprovada** pelos registros acessíveis.

## 3. Cobertura de integração por caso de uso

Todos os PRs principais e complementares listados abaixo foram integrados à `develop`, e os respectivos merge commits são ancestrais da tag `v1.0.0`. A coluna **Na v1.0.0** foi verificada por ancestralidade de commits, não apenas pelo estado da issue.

**Leitura das colunas:** “Testes” significa resultados relatados no PR/CI ou testes automatizados do repositório. “Feedback positivo” é a manifestação registrada nas demonstrações; “aprovação atribuída” é a leitura da equipe sobre esse feedback; “homologação formal” exigiria o aceite dos fluxos completos e dos níveis 2–3 do DoD. Não há registro de aceite da versão final por commit ou APK. Os resultados não foram somados entre PRs.

**Fuso e origem dos horários:** todos os horários de integração desta tabela são os campos `merged_at` da API do GitHub convertidos para **BRT (UTC-3)**. A coluna **Integração (BRT)** registra o merge de cada PR; a data do commit apontado pela tag e a data de publicação da release são tratadas separadamente na seção 2.

| UC | PR principal | PRs complementares | Integração (BRT) | SHA principal | Na v1.0.0 | Testes, demonstração e homologação |
| --- | --- | --- | --- | --- | --- | --- |
| [UC01 — Receitas](casos_de_uso.md#uc01-gerenciar-receitas) | [#48](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/48) | [#57](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/57) | #48: 09/11/2026 11:47; #57: 16/11/2026 18:05 | `1bc4f74` | Sim | Testes nos PRs e DoD técnico de 16/11; feedback positivo registrado; homologação formal e níveis 2–3 não comprovados. |
| [UC02 — Despesas](casos_de_uso.md#uc02-gerenciar-despesas) | [#55](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/55) | [#73](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/73), [#77](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/77) | #55: 19/11/2026 20:38; #73: 20/11/2026 05:43; #77: 22/11/2026 15:57 | `9365fc2` | Sim | Testes nos PRs; feedback positivo registrado; aprovação atribuída; homologação formal não comprovada. |
| [UC03 — Resumo financeiro](casos_de_uso.md#uc03-consultar-resumo-financeiro) | [#69](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/69) | [#117](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/117), [#120](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/120), [#122](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/122) | #69: 24/11/2026 18:38; #117: 26/11/2026 11:16; #122: 27/11/2026 10:54; #120: 27/11/2026 12:29 | `e0ae6a2` | Sim | Testes nos PRs; feedback positivo registrado; aprovação atribuída; homologação formal não comprovada. |
| [UC04 — Saldo mensal](casos_de_uso.md#uc04-gerenciar-saldo-mensal) | [#68](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/68) | — | #68: 25/11/2026 21:50 | `272c0de` | Sim | Testes no PR; feedback positivo registrado; aprovação atribuída; pendências da D30; homologação formal não comprovada. |
| [UC05 — Limites de gastos](casos_de_uso.md#uc05-monitorar-limites-de-gastos) | [#118](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/118) | [#153](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/153) | #118: 26/11/2026 15:01; #153: 30/11/2026 21:42 | `1a7de90` | Sim | Testes no PR; feedback positivo registrado; aprovação atribuída; recebimento do alerta em aparelho pendente; homologação formal não comprovada. |
| [UC06 — Categorias](casos_de_uso.md#uc06-gerenciar-categorias) | [#58](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/58) | [#73](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/73), [#76](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/76) | #58/#73: 20/11/2026 05:43; #76: 22/11/2026 15:31 | `9e373e9` / `8d44d97` | Sim | Testes nos PRs; feedback positivo registrado; aprovação atribuída; homologação formal, Rules reais e sincronização real pendentes. |
| [UC07 — Evolução mensal](casos_de_uso.md#uc07-consultar-evolucao-mensal) | [#122](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/122) | — | #122: 27/11/2026 10:54 | `184cc0b` | Sim | Testes no PR; feedback positivo registrado; aprovação atribuída; homologação formal não comprovada. |
| [UC08 — Saldo inicial](casos_de_uso.md#uc08-gerenciar-saldo-inicial) | [#119](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/119) | — | #119: 26/11/2026 09:40 | `004d575` | Sim | Testes no PR; feedback positivo registrado; aprovação atribuída; homologação formal não comprovada. |
| [UC09 — Consumo por categoria](casos_de_uso.md#uc09-monitorar-consumo-por-categoria) | [#80](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/80) | — | #80: 26/11/2026 11:50 | `8994933` | Sim | Testes no PR; feedback positivo registrado; aprovação atribuída; homologação formal não comprovada. |
| [UC10 — Autenticação](casos_de_uso.md#uc10-autenticar-usuario) | [#81](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/81) | — | #81: 25/11/2026 20:25 | `504cfe0` | Sim | Testes no PR; falha na R09 e demonstração corrigida na R10; feedback positivo na R10; aprovação atribuída; homologação formal não comprovada. |
| [UC11 — Perfil](casos_de_uso.md#uc11-gerenciar-perfil) | [#135](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/135) | [#137](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/137) | #135: 27/11/2026 12:37; #137: 30/11/2026 18:04 | `29d635f` / `14e98b7` | Sim | Testes nos PRs; feedback positivo na R10; aprovação atribuída; evidência do prazo de remoção (RN04) pendente; homologação formal não comprovada. |
| [UC12 — Metas financeiras](casos_de_uso.md#uc12-gerenciar-metas-financeiras) | [#120](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/120) | [#139](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/139), [#153](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/153) | #120: 27/11/2026 12:29; #139: 30/11/2026 20:51; #153: 30/11/2026 21:42 | `11f917b` | Sim | Testes no PR; feedback positivo registrado; aprovação atribuída; homologação formal não comprovada. |
| [UC13 — Conquistas](casos_de_uso.md#uc13-acompanhar-conquistas-e-pontuacao) | [#132](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/132) | [#153](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/153) | #132: 27/11/2026 17:26; #153: 30/11/2026 21:42 | `6059256` | Sim | Testes no PR; feedback positivo registrado; aprovação atribuída; homologação formal não comprovada. |
| [UC14 — Notificações](casos_de_uso.md#uc14-configurar-notificacoes) | [#127](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/127) | [#153](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/153) | #127: 27/11/2026 11:28; #153: 30/11/2026 21:42 | `e555f85` | Sim | Testes no PR; demonstração parcial; avaliação em aparelho, aprovação formal e homologação pendentes. |
| [UC15 — Tutorial inicial](casos_de_uso.md#uc15-consultar-tutorial-inicial) | [#117](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/117) | — | #117: 26/11/2026 11:16 | `d22d3d3` | Sim | Testes no PR; feedback positivo registrado; aprovação atribuída; homologação formal não comprovada. |
| [UC16 — Sincronização](casos_de_uso.md#uc16-acompanhar-sincronizacao) | [#121](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/121) | — | #121: 26/11/2026 10:21 | `ed92b6b` | Sim | Testes no PR; feedback positivo registrado; aprovação atribuída; sincronização real e homologação formal pendentes. |

Para o UC06, o merge do PR #58 (`dc16d1e`) foi incorporado à `develop` pelo PR #73 (`9e373e9`) em 20/11/2026, 05:43 BRT; por isso a coluna de integração usa o merge efetivo na `develop`. O PR #76 complementa a sincronização e a proteção das categorias.

**PRs transversais:** [#138](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/138) (feedback e navegação, 30/11/2026 18:03 BRT) e [#153](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/153) (ajustes de Resumo, movimentações e perfil, 30/11/2026 21:42 BRT) também são ancestrais de `v1.0.0`.

## 4. Fechamento retrospectivo do Timebox 5

**Período previsto:** 24/11/2026 a 03/12/2026.

**Natureza do registro:** fechamento documental retrospectivo elaborado em 08/12/2026. Não foi localizada ata contemporânea de planejamento ou de revisão do Timebox 5. As fontes são o cronograma, os PRs, o GitHub Actions, as atas R09/R10 e a release.

### 4.1 Escopo originalmente previsto

O [cronograma](cronograma.md#escopo-por-timebox) registrou para o Timebox 5 os CPs 2, 3, 4, 6 e 8 e os casos de uso UC03 a UC09; UC12 a UC15 estavam previstos como documentação, com os RFs correspondentes. O mesmo período previa a estabilização dos incrementos já integrados e a preparação para a implantação.

### 4.2 Incrementos efetivamente entregues

- Integração dos 16 casos de uso na `develop` e, pelo PR #154, na `main`, em 30/11/2026, 22:12 BRT.
- UC01 a UC16 com incrementos técnicos listados na [tabela de cobertura](#3-cobertura-de-integracao-por-caso-de-uso).
- Demonstrações e coleta de feedback nas [R09](atas/posts/r09.md) (29/11/2026) e [R10](atas/posts/r10.md) (30/11/2026).
- Ajustes de feedback e navegação nos PRs #138 (30/11/2026, 18:03 BRT) e #153 (30/11/2026, 21:42 BRT).
- Publicação da release `v1.0.0` em 01/12/2026, 09:43 BRT, com um asset de APK; o commit apontado pela tag é de 01/12/2026, 09:30 BRT.

### 4.3 Atividades concluídas

- Implementação e integração dos incrementos listados.
- Execução de testes automatizados e Security Rules no CI, com resultado verde no commit `396a840`.
- Demonstração à cliente e à representante dos usuários nas R09/R10.
- Integração à `main` pelo PR #154 em 30/11/2026, 22:12 BRT.
- Publicação da release e upload do APK; o commit apontado pela tag é de 01/12/2026, 09:30 BRT, e a release foi publicada às 09:43 BRT.

### 4.4 Atividades não concluídas

- Ata contemporânea de planejamento e revisão do Timebox 5.
- Homologação formal da cliente para todos os UCs; a matriz de validação registra feedback positivo e aprovação atribuída pela equipe a 15 dos 16, com UC14 pendente. Não há aceite da versão final por commit ou APK.
- UAT do UC14 em aparelho.
- Confirmação do recebimento de alertas de limite em aparelho (UC05).
- Sincronização real no Firebase e publicação das Security Rules no projeto real.
- Evidência completa do processamento de exclusão de conta e do prazo da RN04.
- Verificação de migração nativa a partir de banco antigo.
- Correspondência comprovada entre APK, build EAS e commit.
- Encerramento dos itens pendentes do backlog, incluindo as issues #140 a #152, #157 e #158.

### 4.5 Responsáveis comprovados pelas fontes

A autoria dos PRs é a evidência disponível; ela não esgota a contribuição de revisão, coautoria ou apoio.

| Frente | Responsável ou autoria comprovada | Evidência |
| --- | --- | --- |
| UC01, UC05, UC10, UC15, UC16; ajustes finais; integração à `main` | Natan José França | PRs #48, #57, #118, #81, #117, #121, #138, #153 e #154; upload do APK |
| UC02 | Evellyn de Sousa Rocha | PR #55 |
| UC03 e UC07 | Dante Fernandes Scarpati | PRs #69 e #122; participação nas R09/R10 |
| UC04, UC08, UC09 e UC11 | Erick Alves dos Santos | PRs #68, #119, #80 e #135; autoria da release |
| UC06 e UC12 | Leonardo Ramiro Alves de Oliveira | PRs #58, #73, #76, #77, #120 e #139 |
| UC13 e UC14 | Bruno Bernardes Duarte | PRs #132 e #127; participação na R10 |
| Participação nas demonstrações | Leinad Santos França e Maria Vitória | R09 e R10 |

### 4.6 Desvios em relação ao planejamento

- O fechamento do Timebox 5 não teve ata contemporânea; foi reconstruído depois do período.
- O escopo inicial do Timebox 5 não incluía todos os UCs que acabaram integrados; UC10, UC11 e UC16 foram tratados na repriorização e na estabilização.
- A release foi publicada em 01/12/2026, 09:43 BRT, antes do fim formal do período, mas o workflow de release foi cancelado e o APK foi anexado após o cancelamento, fora do fluxo automático.
- O CI verde está no commit `396a840`, não no commit exato da tag; a diferença é restrita ao workflow de release.
- O feedback registrado e a aprovação atribuída pela equipe não equivalem à homologação formal de todos os níveis do DoD nem ao aceite da versão final.
- O fechamento de issues — que não é executado pela automação do quadro — e o estado **Done** no GitHub Projects não comprovam homologação.

## 5. Critérios de entrada na implantação

Os critérios abaixo são os registrados no [cronograma](cronograma.md#criterios-de-entrada-na-implantacao). A coluna de situação usa **Atendido**, **Parcial** e **Não comprovado**; ela não presume que a implantação tenha sido concluída.

| Critério | Situação | Evidência | Pendência ou dependência |
| --- | --- | --- | --- |
| Identificar a versão candidata e o commit | **Parcial** | PR #154 (`33607d70`), mesclado em 30/11/2026, 22:12 BRT; tag `694a995` (commit de 01/12/2026, 09:30 BRT); `main` (`ea651c65`, 09:48 BRT). | A correspondência do APK com um commit não está comprovada. |
| Executar testes automatizados e verificar o CI | **Parcial** | Mobile CI `46641043476`, 2/2 no commit `396a840`. | Não há CI verde no commit exato da tag; Mobile Release foi cancelada. |
| Verificar os fluxos essenciais em dispositivo | **Parcial** | A evidência manual em aparelho real localizada nesta documentação é a do UC04: dois vídeos gravados no iPhone com Expo Go, registrados no PR #68. O PR #76 registra smoke manual em Expo Go/Android do UC06, sem indicar aparelho físico. As atas R09/R10 não registram teste manual em aparelho real; a R10 declara que a demonstração ocorreu no computador. | Não há registro manual dos demais fluxos essenciais em aparelho real; UC14/notificações e UAT seguem pendentes. |
| Registrar e corrigir defeitos bloqueadores | **Parcial** | R09 registra falha de autenticação; R10 mostra o fluxo corrigido. | Não há um registro consolidado de todos os defeitos e correções; a oscilação do gráfico na R10 ficou para investigação. |
| Verificar integridade dos dados e isolamento entre contas | **Parcial** | Testes automatizados e Security Rules no emulador. | Sincronização no Firebase real, processamento de exclusão e evidências de isolamento real pendentes. |
| Registrar limitações e resultados da validação | **Parcial** | R09, R10, matriz de ER e DoD. | Checklists de DoD e evidências manuais não estão completos para todos os UCs. |
| Confirmar o recorte de entrega com a cliente | **Parcial** | A matriz de validação registra feedback positivo e aprovação atribuída pela equipe a 15 dos 16 UCs com base nas R09/R10. | UC14, o aceite da versão final e a homologação formal do recorte permanecem pendentes. |
| Reavaliar a implantação se um critério bloqueador não for atendido | **Não comprovado** | A release e o APK existem. | Não foi localizado registro de que todos os critérios tenham sido avaliados como atendidos antes da publicação. |

A existência da tag, da release e do APK **não demonstra**, por si só, que a implantação foi concluída ou homologada.

## 6. Encaminhamento para a automação da main

A automação atual do GitHub Projects move o cartão do item para **Done** quando o PR é mesclado; ela não fecha a issue. O hook do site usa **Publicado na main** para indicar ancestralidade técnica. Ambos são úteis para acompanhar integração, mas podem ser lidos como conclusão definitiva.

Proposta para uma alteração futura na `main`, não executada nesta branch:

1. Renomear a opção **Done** para **Integrado (técnico)**, preservando o identificador da opção, ou criar um campo separado **Homologação**, com valores como “Pendente”, “Nível 1”, “Nível 2” e “Nível 3”.
2. Manter o merge como **Integrado (técnico)** e mover o item para **Done** somente após evidência de homologação, se o quadro usar um estado separado para isso.
3. Exibir no card do caso de uso um link para o checklist do DoD e para a versão/tag em que o incremento foi publicado.
4. Manter a distinção entre “Publicado na main” e “Homologado” no texto do catálogo.

O script atual usa o identificador da opção Done (`98236657`), não o rótulo. Por isso, renomear a opção preservando esse identificador pode ser suficiente para distinguir a integração técnica, sem alterar o script; a necessidade de ajuste depende da configuração do quadro e do workflow. Criar um campo separado exigiria alterar o script e a configuração do Project, com permissão administrativa para criar o campo.

Enquanto essa alteração não for feita, a leitura correta é a desta página: **Done, merge, tag e APK são evidências diferentes e nenhuma delas, isoladamente, comprova homologação**.

**O que a execução integral exigiria, fora desta branch:**

- Um PR na `main` alterando `.github/workflows/status-casos-de-uso.yml` e `.github/scripts/status-casos-de-uso.sh`, com permissão de escrita no repositório e aprovação de mantenedor.
- Um token de projeto (`PROJECT_TOKEN`) com leitura e escrita no GitHub Projects, pois o script usa `updateProjectV2ItemFieldValue`; somente `contents: read` não atualiza o quadro.
- Permissão administrativa no Project para criar ou renomear o campo/opções de status e mover os itens já existentes.
- Opcionalmente, um PR na branch `docs` para alinhar o rótulo exibido pelo `github_status.py` e seus testes, caso a equipe decida trocar “Publicado na main” por “Integrado à main (técnico)”.

Nenhuma dessas ações foi executada nesta branch.

## 7. Fontes e data da verificação

- Pull requests e merge commits consultados na API do GitHub em 08/12/2026.
- Ancestralidade dos commits verificada com `git merge-base --is-ancestor` em relação a `v1.0.0`.
- Tag `v1.0.0`, release e asset do APK consultados na API do GitHub.
- GitHub Actions: Mobile CI `46641043476` e Mobile Release `46646829792`.
- [R09 — Demonstração do UniCash e feedback das clientes](atas/posts/r09.md) e [R10 — Apresentação do aplicativo (parte 2)](atas/posts/r10.md).
- [Cronograma](cronograma.md), [MVP](mvp.md), [Engenharia de Requisitos](engenharia_de_requisitos.md) e [DoR/DoD](dor_dod.md).

Este registro não cria atas, aprovações ou evidências inexistentes. Onde a fonte não permite concluir a correspondência entre versão, build e homologação, a pendência permanece explícita.
