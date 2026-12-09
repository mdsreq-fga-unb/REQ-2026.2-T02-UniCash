# Entrega da Unidade 4 — UniCash

<div class="entrega-pagina" markdown="1">

<div class="entrega-hero" markdown="1">
<p class="entrega-sobretitulo">Entrega final • REQ-T2 2026.2 • UnB</p>
<p class="entrega-titulo">UniCash</p>
<p class="entrega-resumo">Organização financeira pessoal para estudantes, famílias e comunidade universitária, com núcleo local e conta opcional.</p>
<p class="entrega-selos">
<span class="estado estado--entregue">⬇ Versão disponibilizada</span>
<span class="estado estado--integrado">◉ 16 UCs integrados</span>
<span class="estado estado--parcial">◐ Homologação parcial</span>
<span class="estado estado--pendente">! Vídeo final pendente</span>
</p>
<p class="entrega-data">Última consolidação: 08/12/2026, horário de Brasília.</p>
</div>

## Visão geral da entrega { #visao-geral }

| Item | Registro |
| --- | --- |
| Produto | **UniCash** — gestão financeira pessoal |
| Equipe | **SevenSpecs** |
| Contexto | Projeto da disciplina REQ-T2 — 2026.2, Universidade de Brasília |
| Objetivo | Apoiar o registro, a organização e o acompanhamento das finanças pessoais, com uso individual local e conta opcional para sincronização |
| Escopo da primeira versão | 16 casos de uso; 67 requisitos funcionais catalogados; 32 requisitos no núcleo do MVP e 8 condicionais |
| Versão disponibilizada | `v1.0.0`, com APK anexado à release |
| Situação da entrega | Versão publicada e encaminhada às clientes; homologação formal por fluxo, vínculo APK–EAS–commit e vídeo final ainda não comprovados |

A equipe é formada por Natan França, Dante Scarpati, Erick Alves, Leonardo Alves, Evellyn Rocha, Bruno Duarte e Caio Pacheco. A identificação individual das contribuições está no [registro de processo do PR #177](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/blob/a57c1c3e97a952776522596b3c4ad468e67786d7/unicash/docs/processo_e_entrega.md), ainda não integrado.

### Indicadores da consolidação

<ul class="entrega-indicadores">
<li><strong>67</strong><span>requisitos funcionais catalogados</span><small>52 vigentes · 7 propostos · 8 retirados</small></li>
<li><strong>32</strong><span>RFs no núcleo do MVP</span><small>+ 8 condicionais</small></li>
<li><strong>16</strong><span>casos de uso integrados</span><small>PR #154 · merge 33607d7</small></li>
<li><strong>10</strong><span>reuniões em ata</span><small>R01 a R10</small></li>
<li><strong>109.955.774</strong><span>bytes no APK da release</span><small>v1.0.0</small></li>
</ul>

<p class="entrega-fonte">Os critérios e as fontes de cada número estão na seção <a href="#indicadores">Critérios e fontes dos indicadores</a>. A existência de um requisito no catálogo ou de um caso de uso integrado não comprova implementação, teste ou aceite. Em telas estreitas, tabelas com várias colunas podem ser roladas horizontalmente; a tabela de pendências é apresentada em cartões.</p>

## Como ler os estados { #estados }

Os estados abaixo representam **dimensões diferentes** da entrega. Não formam uma sequência automática: um UC pode estar integrado e ainda não homologado; um APK pode estar publicado sem vínculo comprovado com o build; uma demonstração pode receber feedback positivo sem aceite formal.

<div class="entrega-estados" markdown="1">
<span class="estado estado--planejado">○ Planejado</span>
<span class="estado estado--integrado">◉ Integrado</span>
<span class="estado estado--testado">✓ Testado</span>
<span class="estado estado--demonstrado">◐ Demonstrado</span>
<span class="estado estado--aceito">★ Aceito</span>
<span class="estado estado--entregue">⬇ Entregue</span>
<span class="estado estado--parcial">◒ Parcial</span>
<span class="estado estado--pendente">! Pendente</span>
<span class="estado estado--sem-evidencia">? Sem evidência suficiente</span>
</div>

| Estado | Significado | Não significa |
| --- | --- | --- |
| **Planejado** | Consta no escopo, backlog ou proposta. | Que exista implementação. |
| **Integrado** | Código ou documento foi incorporado a uma branch de integração ou à `main`. | Que tenha sido testado em aparelho ou aceito. |
| **Testado** | Há execução de teste automatizado, CI ou verificação registrada. | Que o teste cubra toda a suíte ou todos os fluxos. |
| **Demonstrado** | O fluxo foi apresentado em R09 ou R10, com registro em ata. | Que a versão avaliada esteja identificada ou que haja aceite. |
| **Aceito** | Há registro de aceite formal por critério ou por versão. | Que a integração ou a demonstração bastem. |
| **Entregue** | A versão foi disponibilizada em release, com asset publicado. | Que o APK tenha sido enviado às clientes, que o vínculo com o build EAS esteja comprovado ou que a entrega definitiva conforme a DoD tenha sido cumprida. |
| **Parcial** | Há evidência de parte do resultado, com limitação declarada. | Que a pendência esteja resolvida. |
| **Pendente** | A evidência necessária não foi localizada ou a atividade não foi executada. | Que a issue esteja aberta ou fechada; o estado da issue não substitui a evidência. |
| **Sem evidência suficiente** | Os registros existentes não permitem afirmar nem negar o resultado. | Que o resultado seja falso; significa que falta comprovação. |

## Identificação da versão disponibilizada { #versao }

| Item | Registro |
| --- | --- |
| Release | [`v1.0.0`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/releases/tag/v1.0.0) |
| Publicação | 01/12/2026, às 09h43, horário de Brasília |
| Tag | [`694a995f617743070934523aef69ca61cea1db82`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/694a995f617743070934523aef69ca61cea1db82) |
| APK | [`application-fbf7aaf9-0654-488f-9f0a-172e5b54e920.apk`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/releases/download/v1.0.0/application-fbf7aaf9-0654-488f-9f0a-172e5b54e920.apk) |
| Tamanho | 109.955.774 bytes |
| SHA-256 informado pelo GitHub | `1b76542b1c8b4eb241586f2672afcada563ddbfc5b121ce2cfa5d3087b630f01` |
| Commit da tag | `694a995`, de 01/12/2026, ancestral da `main` |
| `main` atual | [`8a26cb26`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/8a26cb26b5a2132dac3b9dd529a5d6e0cfc1a8c5) |

### O que está comprovado e o que não está

- O **asset do APK existe** e está disponível na release.
- O **CI `Mobile CI` 46641043476** passou no commit `396a840`, com os jobs de Security Rules e de lint, typecheck, testes e build.
- O workflow **Mobile Release 46646829792**, no commit da tag `694a995`, foi **cancelado** na etapa do APK.
- A diferença entre `396a840` e `694a995` é restrita ao workflow `mobile-release.yml`.
- A **correspondência entre o APK, o build do EAS e o commit da tag não está comprovada** nos registros disponíveis. O link do EAS não foi confirmado.

O detalhamento está no [registro de processo do PR #177](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/blob/a57c1c3e97a952776522596b3c4ad468e67786d7/unicash/docs/processo_e_entrega.md) e na [issue #170](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/170). Esses registros são evidências do processo, não uma prova de que o APK tenha sido gerado exatamente a partir da tag.

### Instalação e uso

1. Baixe o APK pela release e abra o arquivo no aparelho Android. Se o sistema solicitar permissão para instalar aplicativos de origem desconhecida, conceda apenas para a instalação e revogue depois.
2. Abra o UniCash e escolha continuar sem conta para avaliar o núcleo local.
3. Use **dados fictícios** na avaliação. A versão atual não possui criptografia própria da base SQLite nem bloqueio de acesso no aplicativo.
4. Se uma atualização falhar, procure a equipe antes de desinstalar ou limpar os dados: essas ações podem remover registros locais não sincronizados.

As instruções completas e as limitações estão em [Evidências da Definition of Done](evidencias_dod.md#instalacao-e-uso-no-android).

## Desenvolvimento e integração { #desenvolvimento }

| Marco | Registro |
| --- | --- |
| PR de integração à `main` | [PR #154](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/154) |
| Merge | `33607d70441b440d9065a0bd19eece06a281e75b`, em 30/11/2026, 22h12 BRT |
| Casos de uso | 16 UCs integrados; a matriz por UC está em [Engenharia de Requisitos](engenharia_de_requisitos.md#situacao-da-validacao-por-caso-de-uso) |
| Tag e release | `v1.0.0`, commit `694a995`, publicada em 01/12/2026 |
| `main` atual | `8a26cb2`; inclui alterações operacionais posteriores, que não devem ser atribuídas ao APK |

A integração dos 16 UCs à `main` é uma evidência de **integração técnica**. Ela não comprova que todos os fluxos foram testados no aparelho, que o APK corresponde ao merge ou que a cliente homologou a versão.

O [PR #183](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/183) propõe o diagrama UML revisado da #176. Enquanto ele não estiver integrado, o site continua publicando o diagrama Mermaid anterior; a proposta não deve ser apresentada como diagrama oficial da versão disponibilizada.

## Testes e integração contínua { #testes }

| Evidência | Execução e escopo | O que comprova | Limite |
| --- | --- | --- | --- |
| Mobile CI `46641043476` | Commit `396a840`; 2/2 jobs com sucesso: Security Rules no Emulator e lint, typecheck, testes e build | Que o commit passou pelo pipeline configurado | Não foi executado no commit da tag; não é execução do APK publicado |
| Mobile Release `46646829792` | Commit `694a995`; job "APK v1.0.0" cancelado | Que a tentativa de release existe e foi cancelada | Não comprova geração do APK pelo workflow |
| Testes documentais | 56 testes dos hooks, registrados no PR #180 | Validação dos documentos e da geração do catálogo | Não são testes do aplicativo móvel |
| Testes focalizados do aplicativo | 98 testes registrados no PR #180 | Cobertura de recortes específicos do aplicativo | Não são a suíte móvel integral |
| Testes do script do diagrama UML | 9 testes registrados no PR #183 | Validação do pós-processamento do SVG | Dependem da integração do PR #183 |

Os números pertencem a **execuções diferentes** e não devem ser somados como uma única suíte. A aprovação do CI em `396a840` não comprova automaticamente a versão instalável; o teste em aparelho e a homologação são evidências separadas.

## Evidências em aparelho e entrega às clientes { #clientes }

| Etapa | Situação registrada | Evidência | Limite |
| --- | --- | --- | --- |
| Teste em aparelho | A equipe informou teste do APK v1.0.0 em um Samsung Galaxy S25, com Android atualizado na ocasião | Relato da equipe e [Evidências da DoD](evidencias_dod.md#verificacao-em-aparelho-e-envio-do-apk-v100) | Sem vídeo, prints, data, versão exata do Android ou resultados por fluxo |
| Notificações | Recebimento no aparelho ainda sem confirmação específica | Relato no #170 e nas evidências do DoD | Não comprova UC05/UC14 em aparelho |
| Envio às clientes | APK enviado em 08/12/2026, segundo a equipe | [Issue #170](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/170) e [Evidências da DoD](evidencias_dod.md#resultado-disponivel) | Canal, horário, mensagem e comprovante não registrados |
| Feedback | A equipe relata que as clientes consideraram o aplicativo ótimo e aderente às expectativas | Relato da equipe | Não há registro direto por UC nem aceite formal |

**Enviado, recebido, instalado, usado, avaliado e aceito são estados diferentes.** O envio do APK e o feedback positivo informado não substituem a homologação por fluxo.

## Feedback e homologação { #homologacao }

| Sessão | Data | Registro | Alcance |
| --- | --- | --- | --- |
| R09 | 29/11/2026, 11h BRT | [Ata R09](atas/posts/r09.md#feedback-e-encaminhamentos) · [gravação](https://unbbr.sharepoint.com/:v:/s/SevenSpecs/IQA9mZcDdfsjS7-YYXL7sI_sAe3tdb4XISJdVyAVvgIgP1s) | Demonstração no modo sem conta, feedback sobre recorrência, resumo, categorias, metas, tutorial e sincronização; falhas de cadastro e entrada |
| R10 | 30/11/2026 | [Ata R10](atas/posts/r10.md#guia-da-gravacao-por-caso-de-uso) · [gravação](https://unbbr.sharepoint.com/:v:/s/SevenSpecs/IQCv91d6tpJwT4p59fzy2a7sAUQLCeeBcsJnPSl9jgr3DJM) | Continuação dos ajustes, autenticação, saldo inicial, metas, conquistas e preferências de notificações |

A equipe classifica **15 dos 16 UCs como apresentados e aprovados** na matriz de validação. Essa classificação se baseia em feedback positivo e concordâncias registradas; **não equivale a 15 homologações formais**. O UC14 (notificações) permanece pendente de avaliação em aparelho. As atas não identificam a versão ou o commit exibido em cada sessão.

A proposta de avaliação longitudinal de quatro semanas foi registrada no [PR #178](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/178), com aprovação da cliente conforme confirmação da equipe. Ela ainda **não foi executada** e não há resultados. O PR #178 não está integrado.

A correção da leitura de aceite na seção 1.6.5 do [MVP](mvp.md) está no [PR #182](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/182), ainda não integrado. Até a integração, esta página registra a leitura consolidada: **não há homologação formal da versão por todos os UCs**.

## Segurança, sincronização e exclusão { #seguranca }

### Controle sobre os dados e proteção local

O núcleo financeiro foi **projetado para uso sem conta** ([D20](decisoes.md#d20)). Os dados locais permanecem no dispositivo enquanto não forem adotados por uma conta e sincronizados. A conta e a sincronização são opcionais; a recuperação em outro aparelho depende dos dados efetivamente sincronizados ([RNF40](requisitos_nao_funcionais.md#atendimento-dos-rnfs)).

- A versão atual usa SQLite **sem SQLCipher**; não há criptografia própria da base local comprovada. Isso não significa ausência absoluta de proteções do sistema operacional, como sandbox e criptografia do dispositivo; a afirmação é sobre proteções próprias do aplicativo.
- Não há bloqueio de acesso próprio do aplicativo comprovado; o RNF39 permanece proposto.
- A criptografia em repouso do Cloud Firestore, nos termos do RNF25, **não foi verificada integralmente** pela equipe.
- Desinstalação, limpeza de dados ou perda do aparelho pode causar perda definitiva dos registros locais.
- O backup por arquivo está fora do MVP ([D23](decisoes.md#d23)).
- A avaliação controlada deve usar **dados fictícios** enquanto esses riscos permanecerem.

O RNF25 não está atendido na base local; é necessário implementar a criptografia ou revisar o requisito com a cliente. Consulte [Requisitos Não Funcionais](requisitos_nao_funcionais.md#atendimento-dos-rnfs). Esta página não constitui política de privacidade nem garantia legal.

### Sincronização no Firebase real

Conforme relato da equipe, as Security Rules foram publicadas e foram verificados envio e restauração em aparelho com conta nos UC01, UC02, UC06, UC08, UC12 e UC16, além da convergência entre dois aparelhos. O registro consolidado está em [Requisitos Não Funcionais](requisitos_nao_funcionais.md#verificacao-da-sincronizacao-no-firebase-real) e na [issue #142](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/142), fechada pela equipe no commit `72766a7`.

O alcance não inclui automaticamente:

- a sincronização das preferências de notificações;
- todos os cenários de isolamento entre contas;
- todos os comportamentos de exclusão de conta;
- a verificação independente da criptografia em repouso do Firestore.

### Exclusão de conta e limpeza local

A implementação foi entregue pelo [PR #137](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/137) e integrada à `main` pelo [PR #154](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/154). A suíte oficial do serviço de exclusão passou **8/8** conforme o PR #180.

A execução real da fila de remoção está registrada na [issue #151](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/151):

- [run 48196828464](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/actions/runs/48196828464), commit `8a26cb26`;
- job `147938707574`, concluído com sucesso;
- **2 pedidos encontrados, 2 removidos, 0 vencidos na execução e 0 falhas**.

A issue #151 foi fechada, mas o fechamento não comprova integralmente a D29, a D35, o prazo de 30 dias da RN04 ou a política de backups. Permanecem a validação das mensagens com a cliente, a comprovação do prazo e da retenção, a definição do responsável operacional e a decisão sobre a guarda de UID nos registros de pedidos e comprovantes. Nenhum identificador pessoal, e-mail, UID ou dado financeiro é exposto nesta página.

## MVP e casos de uso { #mvp }

| Dimensão | Situação | Evidência |
| --- | --- | --- |
| Recorte do MVP | 32 RFs no núcleo confirmado e 8 condicionais | [MVP](mvp.md), seção 1.4 |
| Catálogo de requisitos | 67 RFs catalogados: 52 vigentes, 7 propostos e 8 retirados | [Requisitos Funcionais](requisitos_funcionais.md) |
| Casos de uso | 16 UCs definidos e integrados à `main` | [Casos de Uso](casos_de_uso.md) e PR #154 |
| Demonstração | 15 dos 16 UCs com feedback positivo atribuído pela equipe; UC14 pendente em aparelho | [Matriz de validação](engenharia_de_requisitos.md#situacao-da-validacao-por-caso-de-uso), R09 e R10 |
| Aceite formal | Não há homologação formal por UC e versão | [Issue #171](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/171) |
| Diagrama UML | Proposta revisada no PR #183; diagrama publicado ainda é o anterior | [PR #183](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/183) |

O núcleo local inclui receitas, despesas, categorias, resumo, saldos, limites, metas, conquistas, tutorial e sincronização condicional. Importação de extratos, comprovantes, backup por arquivo e grupos estão fora do MVP atual, conforme o [MVP](mvp.md) e a [D23](decisoes.md#d23). A presença no catálogo ou no MVP não comprova homologação.

A revisão dos objetivos e fluxos dos 16 UCs está no [PR #182](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/182), commit `f72c659`. Os vínculos de rastreabilidade da #166 estão no [PR #181](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/181). Esses PRs não estão integrados; a integração futura deve preservar a revisão da #175 e os vínculos da #166.

## Pendências e próximos passos { #pendencias }

A tabela reúne pendências que ainda têm impacto na leitura da entrega. Ela não substitui o backlog nem transforma toda issue aberta em pendência: o estado da issue é administrativo; a coluna de evidência indica o que falta para afirmar o resultado.

<div class="entrega-pendencias" markdown="1">

| Pendência | Impacto e vínculo | Responsável | Estado | Evidência necessária e destino |
| --- | --- | --- | --- | --- |
| Saldo acumulado, novo cálculo do saldo anterior e rótulos | UC04/UC08 e D30 ([#143](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/143)) | Não atribuído | <span class="estado estado--pendente">! Pendente</span> | Implementação, testes dos seis cenários e registro da correção. Destino: próxima release / revisão de escopo. |
| Meta de gasto ampla e alertas de metas | UC05/UC12, D31/D33 ([#146](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/146), [#149](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/149)) | Não atribuído | <span class="estado estado--pendente">! Pendente</span> | Regra validada, mensagens e testes dos alertas. Destino: revisão de escopo / próxima release. |
| Repetição de alertas por nova travessia | UC05/UC14, D31 ([PR #118](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/118), RN03) | Equipe | <span class="estado estado--parcial">◒ Parcial</span> | Recebimento e comportamento em aparelho; a implementação e os testes automatizados existem, mas o alerta no aparelho não foi confirmado. Destino: verificação final. |
| Preferência "limite" do UC14 usada pelo UC05 | UC05/UC14 ([#147](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/147)) | Não atribuído | <span class="estado estado--pendente">! Pendente</span> | Integração da preferência, testes e destino da tela antiga. Destino: próxima release. |
| Identificação de lançamentos previstos | UC01/UC02/UC03, D32 ([#140](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/140)) | Não atribuído | <span class="estado estado--pendente">! Pendente</span> | Marcação "Previsto" nas listas e no resumo, com testes. Destino: próxima release. |
| Persistência com encerramento forçado | RNF35 ([#141](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/141)) | Equipe | <span class="estado estado--sem-evidencia">? Sem evidência suficiente</span> | Teste em aparelho, vídeo ou prints durante a gravação; o fechamento administrativo da issue não comprova o teste. Destino: verificação final. |
| Proteção da base local | RNF25/RNF39 ([#163](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/163), [RNFs](requisitos_nao_funcionais.md#atendimento-dos-rnfs)) | Equipe | <span class="estado estado--pendente">! Pendente</span> | Decisão entre implementar criptografia/bloqueio ou revisar o requisito; evidência de teste. Destino: revisão de escopo / próxima release. |
| Migração 005 e smoke test nativo | Base local / UC06 ([MVP](mvp.md), PR #73) | Equipe | <span class="estado estado--parcial">◒ Parcial</span> | Validação manual da migração e smoke test nativo registrados. Destino: verificação final. |
| Validação do calendário com as duas participantes | UC03 ([#144](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/144)) | Não atribuído | <span class="estado estado--parcial">◒ Parcial</span> | Calendário implementado e testado; registrar a posição de Maria Vitória e o aceite vinculado à versão. Destino: homologação. |
| Homologação do UC14 e aceite por fluxo | UC14 e versão v1.0.0 ([#171](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/171)) | Não atribuído | <span class="estado estado--pendente">! Pendente</span> | Teste em aparelho, notificações e registro de aceite por UC/versão. Destino: homologação. |
| Vínculo APK–EAS–commit | Rastreabilidade da versão ([#170](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/170)) | Natan França | <span class="estado estado--sem-evidencia">? Sem evidência suficiente</span> | Link do build EAS, log ou artefato que associe APK, commit e tag. Destino: verificação final. |
| Avaliação longitudinal de quatro semanas | Homologação e uso real ([PR #178](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/178), [#171](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/171)) | Não atribuído | <span class="estado estado--pendente">! Pendente</span> | Execução, participantes, resultados e registro do aceite. Destino: pós-entrega. |
| Vídeo final da Unidade 4 | Evidência de apresentação (issue #173) | Leonardo Alves | <span class="estado estado--pendente">! Pendente</span> | Link da gravação final; o vídeo atual não está confirmado como apresentação final. Destino: publicação no site. |

</div>

O prazo acadêmico de 10/12/2026 não equivale a uma garantia de implantação segura. O replanejamento do [PR #179](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/179) organiza as prioridades P0/P1/P2 como registro histórico; essa classificação deve ser revista conforme novas evidências.

## Apresentação e gravação final { #video }

| Vídeo | Identificador ou arquivo | Situação |
| --- | --- | --- |
| Vídeo promocional de 20 segundos | `videos/unicash-lancamento.mp4` | Publicado na página inicial; não é a apresentação final da Unidade 4 |
| Apresentação da visão do produto | YouTube `3qLZkL-_ePc` | Registro da visão do produto |
| Apresentação dos requisitos | YouTube `kA_u--syxi8` | Registro de requisitos |
| Evolução do projeto — Unidade 3 | YouTube `4JrYucZv5MA` | Registro da Unidade 3 |
| "Implementação do projeto" | YouTube `jH_jlU9Jnew` | Incorporado em 01/12/2026 como registro de implementação; **não há confirmação de que seja a apresentação final da Unidade 4** |
| Demonstrações R09 e R10 | Gravações nas atas | Demonstrações com as clientes, não apresentação final |

<div class="entrega-video-pendente" markdown="1">
**Vídeo final da Unidade 4: aguardando disponibilização do link.**

O espaço será atualizado quando a equipe confirmar a gravação final. Nenhum iframe quebrado ou URL inventada é apresentado nesta página.
</div>

## Critérios e fontes dos indicadores { #indicadores }

| Indicador | Valor | Critério | Fonte |
| --- | --- | --- | --- |
| Requisitos funcionais catalogados | 67 | Linhas da tabela principal: 52 vigentes + 7 propostos + 8 retirados | [Requisitos Funcionais](requisitos_funcionais.md) |
| Requisitos no núcleo do MVP | 32 | Lista explícita do núcleo confirmado | [MVP](mvp.md), seção 1.4 |
| Requisitos condicionais | 8 | RF01–RF06, RF31 e RF62 | [MVP](mvp.md), seção 1.4 |
| Casos de uso | 16 | UC01 a UC16 definidos e integrados | [Casos de Uso](casos_de_uso.md) e [PR #154](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/154) |
| Reuniões em ata | 10 | Atas versionadas R01 a R10 | [Atas](atas/index.md) |
| Versão | 1 | Release `v1.0.0` com um APK | [Release](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/releases/tag/v1.0.0) |

O código RF54 é um requisito retirado, fundido ao RF21, e aparece em tabela separada; ele não entra nos 67 registros da tabela principal. O total de 67 corresponde às entradas dessa tabela principal, e não à totalidade histórica de identificadores já utilizados no projeto. O número 67 não representa funcionalidades implementadas, e o número 32 não representa funcionalidades homologadas.

Os indicadores são mantidos manualmente com os critérios acima; não há geração dinâmica para essas quatro contagens. A página inicial usa os mesmos valores e remete a esta seção.

## Histórico de versões

| Versão | Data | Descrição | Autor |
| --- | --- | --- | --- |
| 1.0 | 08/12/2026 | Cria a página de entrega da Unidade 4, consolida indicadores, versão, CI, evidências, homologação, segurança e pendências (issue #173) | Leonardo Ramiro Alves de Oliveira |

</div>
