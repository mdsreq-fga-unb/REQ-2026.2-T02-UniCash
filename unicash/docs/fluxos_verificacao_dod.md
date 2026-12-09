# Fluxos de verificação do DoD — UniCash v1.0.0

A [issue #168](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/168) acompanha a aplicação dos três níveis da [Definition of Done](dor_dod.md) à versão candidata. O [escopo do MVP](mvp.md) reúne os requisitos da entrega e suas condições de uso.

## Versão e evidências de entrega

| Item | Registro |
| --- | --- |
| Versão de referência | [Release Android v1.0.0](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/releases/tag/v1.0.0) · [APK publicado](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/releases/download/v1.0.0/application-fbf7aaf9-0654-488f-9f0a-172e5b54e920.apk) |
| Tag e integração à `main` | Tag associada a `694a995f617743070934523aef69ca61cea1db82`. A integração do código está registrada no [PR #154](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/154). |
| CI | [Mobile CI verde em `396a840`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/actions/runs/46641043476). O [job de APK disparado pela tag](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/actions/runs/46646829792/job/142640193321) foi cancelado. A execução EAS que gerou o APK publicado, seu perfil e o commit compilado precisam ser vinculados à entrega. |
| Demonstrações | [Vídeos dos fluxos do MVP na #169](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/169#issuecomment-7548951931) e índice de trechos da gravação de 09/12 abaixo. |
| Retorno das clientes | A equipe enviou o APK em **08/12/2026**. A [#171](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/171#issuecomment-7548556650) registra o retorno geral positivo de Leinad. O teste de aceitação por UC em aparelho segue a registrar. |

## Gravação em Android de 09/12/2026

Arquivo de referência da equipe: `Screenrecorder-2026-12-09-08-14-25-497.mp4` (3 min 02 s). Os tempos são aproximados. O modelo do aparelho, a versão do Android e a identificação da build durante a execução seguem a confirmar. Para anexar uma cópia pública, oculte os dados de login, a mensagem de verificação e as notificações pessoais visíveis na gravação.

| Trecho | Caso de uso | Resultado observado |
| --- | --- | --- |
| 00:00–00:05 | UC03, UC04, UC07 | O resumo exibe receitas, despesas, saldo mensal, gráfico de evolução e distribuição por categoria. |
| 00:11–00:14 | UC14, UC16 | O perfil mostra os interruptores de notificações e o estado de sincronização inativa enquanto o app está em uso sem conta. |
| 00:30–00:43 | UC10 | A tentativa de login com credenciais incorretas recebe uma mensagem de erro. |
| 00:45–01:24 | UC10 | Cadastro, solicitação de confirmação por e-mail, confirmação no navegador e retorno ao app. |
| 01:08–01:10 | UC05 | A central de notificações do Android mostra avisos de limite ultrapassado para categorias. O lançamento que disparou cada aviso e o efeito dos interruptores requerem verificação separada. |
| 01:23–01:28 | UC15 | O app oferece o tutorial. A gravação segue para o resumo sem percorrer as etapas. |
| 01:35–01:38 | UC11, UC16 | O perfil da conta mostra a sincronização pendente, sem sincronização anterior indicada nessa tela. |
| 02:05–02:24 | UC01, UC03, UC04 | O resumo parte de R$ 0,00. A equipe registra uma receita de **R$ 100,00** e o resumo passa a mostrar R$ 100,00 de receitas e saldo. |
| 02:26–03:00 | UC01, UC07, UC10, UC16 | Após fechar e reabrir o app e entrar novamente, o resumo e a evolução mensal voltam a mostrar a receita de R$ 100,00. A origem dos dados e a restauração em outra instalação com base vazia precisam de teste dedicado. |

### UC03 — Calendário em Android { #uc03-calendario-em-android }

Em **02:59–03:00** da gravação de 09/12/2026, o resumo exibe a seção **Receitas por dia** de dezembro de 2026. O dia **9** está marcado após o registro da receita de **R$ 100,00**. A captura registra a grade e o marcador. A seleção e o total diário foram conferidos no [teste de tela do resumo](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/blob/694a995f617743070934523aef69ca61cea1db82/mobile/tests/screens/Resumo.test.tsx).

![Resumo do UniCash em dezembro de 2026, com a grade Receitas por dia e o dia 9 marcado](images/evidencias/dod/uc03-calendario-receitas.jpg)

*Quadro extraído da gravação de 09/12/2026, em 03:00.*

## Matriz por caso de uso

**Nível 1:** a coluna técnica indica a evidência disponível e a verificação pendente. **Nível 2:** o teste de aceitação em aparelho com as clientes está pendente de evidência para os UCs da tabela. **Nível 3:** os PRs na tabela são referências de integração. Para cada UC, registre a aprovação técnica e vincule o CI e a execução EAS da build entregue.

| Caso de uso | RFs relacionados | PRs de referência | Evidência técnica e pendência |
| --- | --- | --- | --- |
| UC01 — Gerenciar receitas | RF07–RF10 | [#48][pr48], [#57][pr57] | Checklist histórico e cadastro de R$ 100,00 no vídeo. Conferir exceções, recorrência, previstos e persistência forçada na build identificada. |
| UC02 — Gerenciar despesas | RF15–RF18 | [#55][pr55], [#73][pr73] | Há checklist e matriz próprios no repositório. Registrar criação, edição, exclusão, classificação e efeito no resumo em aparelho. |
| UC03 — Consultar resumo financeiro | RF11, RF40 | [#69][pr69], [PR #139](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/139) | Totais, gráficos e [calendário](#uc03-calendario-em-android) visíveis no vídeo. O teste de tela cobre a seleção e o total diário. A identificação de previstos e o aceite do calendário seguem acompanhados. |
| UC04 — Gerenciar saldo mensal | RF34, RF35 | [#68][pr68] | Saldo de um mês exibido no vídeo. A adequação dos saldos à [D30](decisoes.md#d30) está pendente. |
| UC05 — Monitorar limites de gastos | RF37, RF38 | [#118][pr118] | Avisos visíveis no Android. Conferir limiares, reemissão e integração com UC12 e UC14. |
| UC06 — Gerenciar categorias | RF19, RF65–RF67 | [#73][pr73], [#76][pr76] | Há resultados de testes locais na matriz técnica. Conferir efeitos de edição e exclusão sobre indicadores, alertas e vínculos na versão candidata. |
| UC07 — Consultar evolução mensal | RF68 | [#122][pr122] | Gráfico visível no vídeo. Conferir janela de meses e atualização após edição ou exclusão. |
| UC08 — Gerenciar saldo inicial | RF35 | [#119][pr119] | Há PR e roteiro manual. Conferir cadastro, alteração do mês de referência e reflexo nos saldos conforme D30. |
| UC09 — Monitorar consumo por categoria | RF39 | [#80][pr80] | Há PR e roteiro manual. Registrar faixas, limite editado e estado sem limite. |
| UC10 — Autenticar usuário | RF01, RF02, RF06, RF31 | [#81][pr81] | Gravação mostra login inválido, confirmação de e-mail e novo login. Conferir recuperação de senha e as demais exceções no APK identificado. |
| UC11 — Gerenciar perfil | RF03–RF05 | [#135][pr135], [#137][pr137] | Tela de perfil com e sem conta visível. Registrar edição, saída e solicitação de exclusão com conta descartável. |
| UC12 — Gerenciar metas financeiras | RF12–RF14, RF20, RF36 | [#120][pr120], [#138][pr138] | A [D33](decisoes.md#d33) registra que o cálculo sobre todas as despesas do mês está pendente. Conferir aportes, recálculo e alertas da meta. |
| UC13 — Acompanhar conquistas e pontuação | RF44–RF46 | [#132][pr132], [#134][pr134] | Há roteiro e automação Maestro. Conferir a atribuição de selos e pontos e os efeitos da preferência de notificação em aparelho. |
| UC14 — Configurar notificações | RF58 | [#127][pr127] | Os interruptores aparecem no vídeo. Conferir permissão do Android, persistência e emissão ou supressão dos avisos. |
| UC15 — Consultar tutorial inicial | RF55 | [#117][pr117] | Oferta do tutorial visível na gravação. Conferir etapas, conclusão, reabertura, textos e orientação sobre os dados. |
| UC16 — Acompanhar sincronização | RF59, RF62 | [#121][pr121] | Estados inativo e pendente visíveis. A receita reaparece após novo login. Conferir fila, envio ao Firebase e restauração com base vazia. |

Os RFs seguem os [casos de uso](casos_de_uso.md). Os passos detalhados e cenários de erro estão no [roteiro manual do app](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/blob/694a995f617743070934523aef69ca61cea1db82/mobile/tests/MANUAL.md) e na [matriz técnica de rastreabilidade](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/blob/694a995f617743070934523aef69ca61cea1db82/mobile/tests/RASTREABILIDADE.md).

## Roteiros para completar as evidências

Use dados fictícios e uma conta descartável quando o cenário precisar de login. Em cada execução, registre **data, responsável, aparelho, Android, build, cenário, resultado observado e evidência**. Para o nível 2, acrescente quem participou e a decisão de aceite por fluxo.

| Fluxo | Passos | Resultado a conferir |
| --- | --- | --- |
| Núcleo financeiro sem conta — UC01 a UC06, UC08 e UC09 | Em modo avião, crie uma categoria, registre receita de R$ 500,00 e despesa de R$ 40,20. Consulte resumo, saldo e consumo. Edite e exclua o gasto e confira o recálculo. Para D30, use saldo inicial de R$ 100,00, resultado de R$ 50,00 no primeiro mês e resultado de −R$ 20,00 no segundo. | Totais exatos em centavos. No cenário D30, o segundo mês deve apresentar resultado de −R$ 20,00, saldo anterior de R$ 150,00 e saldo acumulado de R$ 130,00. Registre os valores que o APK efetivamente apresentar. |
| Recorrência e previstos — UC01, UC02 e UC03 | Crie uma série mensal iniciada no dia 31 e percorra dois meses consecutivos, um deles sem esse dia. Registre também um lançamento com data futura. | Ocorrência no último dia do mês curto e retorno ao dia 31 no mês seguinte que o comportar. O lançamento futuro entra nos totais da sua competência e recebe a indicação **Previsto**, conforme [D32](decisoes.md#d32). |
| Limites, preferências e metas — UC05, UC12 e UC14 | Com permissão do Android ativa, use uma categoria com limite de R$ 100,00. Passe de R$ 79,99 para R$ 80,00, R$ 100,00 e R$ 100,01. Volte abaixo de 80% e cruze de novo. Repita em outra categoria com a preferência do Perfil desligada e as demais condições iguais. Crie uma meta de gasto de R$ 200,00 e some despesas de R$ 80,00 e R$ 20,00 em categorias distintas no mesmo mês. | Confira aproximação em 80%, ausência de ultrapassagem em 100%, ultrapassagem acima de 100%, repetição por nova travessia e efeito da preferência. Pela [D33](decisoes.md#d33), o total para a meta deve ser R$ 100,00 e o progresso deve ser 50%. |
| Persistência local — RNF35 | Em modo avião, salve uma movimentação, espere a confirmação, force a parada nas configurações do Android e reabra. Execute também o cenário de interrupção durante a gravação em ambiente de teste controlado. | O lançamento confirmado permanece com os totais corretos. Se a gravação for interrompida, confira que nenhum estado parcial foi gravado e que o app só confirma sucesso após a persistência. |
| Envio e restauração — UC16 | Use uma conta confirmada e um ambiente Firebase identificado. Crie uma receita e uma despesa em modo avião, registre a fila, reconecte e confira o envio. Entre na mesma conta em uma segunda instalação com base vazia. | A fila esvazia, os registros aparecem no ambiente remoto e são restaurados uma vez na segunda instalação. Compare valores, categorias e totais. |
| Proteção da base — RNF25 | Confira no código e na build se a base local usa criptografia em repouso e se as chaves ficam separadas dos dados, conforme o [RNF25](requisitos_nao_funcionais.md). | A release tem limitação documentada de criptografia local. Registre correção validada em nova versão ou decisão formal de exceção com impacto, responsável e destino. |
| Homologação — nível 2 | Apresente os fluxos aplicáveis à cliente em Android real. Inclua UC14 com avisos permitidos e bloqueados e registre o resultado de cada cenário. | Ata com a versão, o resultado por UC e a decisão da cliente, com evidência de aparelho vinculada. |

### Registro de encerramento

Vincule à [issue #168](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/168) a matriz atualizada, as aprovações técnicas, o CI, a execução EAS e a ata. Para cada critério ainda aberto, registre o comportamento observado, o impacto, o responsável e a decisão de correção ou exceção. Quando a decisão mudar o escopo, vincule o aceite das clientes.

[pr48]: https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/48
[pr55]: https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/55
[pr57]: https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/57
[pr68]: https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/68
[pr69]: https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/69
[pr73]: https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/73
[pr76]: https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/76
[pr80]: https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/80
[pr81]: https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/81
[pr117]: https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/117
[pr118]: https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/118
[pr119]: https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/119
[pr120]: https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/120
[pr121]: https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/121
[pr122]: https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/122
[pr127]: https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/127
[pr132]: https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/132
[pr134]: https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/134
[pr135]: https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/135
[pr137]: https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/137
[pr138]: https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/138
