# Escopo do MVP (Minimum Viable Product) — UniCash

Este documento apresenta a especificação atualizada do **Minimum Viable Product (MVP)** do aplicativo **UniCash**, contendo a relação detalhada dos **Requisitos Funcionais (RFs)** selecionados e seus respectivos **Requisitos Não-Funcionais (RNFs)** associados.

---

## 1. Priorização do backlog e definição do MVP

O MVP e organizado em tres niveis de escopo:

- **Nucleo local:** funcionalidades financeiras que devem funcionar no aparelho, sem conta, internet ou Firebase, conforme a [D20](decisoes.md#d20).
- **Fluxos condicionais:** funcionalidades que dependem de uma decisao de uso de conta, sincronizacao ou confirmacao de requisitos ainda propostos.
- **Fora do MVP:** funcionalidades adiadas para releases posteriores.

Essa distincao evita tratar como entrega confirmada um requisito que ainda depende de validacao, sem perder sua rastreabilidade na matriz RF-RNF.

A priorização original ([R05 — 25/09/2026](atas/posts/r05.md)) usou a [planilha de priorização do UniCash](https://docs.google.com/spreadsheets/d/1uoo81vAhU673u4y6JfPPllNKDKD-qf1iN6xD9fmMXCw/edit?usp=sharing). As abas **valor**, **esforço** e **resumo** contêm RF01 a RF56. O gráfico desta página cruza as médias em uma matriz 4 × 4 de valor de negócio × esforço técnico. As notas de valor têm a seguinte interpretação:

| Nota | Interpretação do valor de negócio |
| :--- | :--- |
| **4** | Must have: essencial para o funcionamento e para a validação da proposta do UniCash |
| **3** | Should have: importante, mas pode ser entregue após o núcleo do MVP |
| **2** | Could have: oportunidade de evolução, sem impacto no funcionamento básico |
| **1** | Won't have now: não priorizado para a versão atual |

As notas individuais de valor orientam a priorização MoSCoW. A média e a célula da matriz apoiam a seleção, mas não atribuem sozinhas uma decisão final de inclusão: dependências e decisões de escopo também precisam ser registradas.

O backlog priorizado, com prioridade, responsável, dependências, timebox, estado e DoR de cada item, é mantido como campos do [Backlog do Produto (MoSCoW)](https://github.com/orgs/mdsreq-fga-unb/projects/123/views/7), no GitHub Project da organização (acesso para membros). Esta página não repete essa tabela.

### 1.1 Cálculo das médias

As notas são calculadas em três passos:

1. **Valor de negócio:** somam-se as notas de Leinad, Alana e Maria e divide-se por três.
2. **Esforço de cada integrante:** somam-se as notas de esforço, complexidade e lacuna de capacidade e divide-se por três. Cada critério recebe uma nota de 1 a 4; quanto maior a nota, maior a dificuldade.
3. **Esforço técnico final:** é a média de todos os integrantes que preencheram os três critérios daquele requisito: 7 avaliadores em 23 requisitos e 6 nos outros 33 (Bruno preencheu apenas 23).

Por exemplo, RF01 recebeu notas de valor **4, 4 e 2**, resultando em uma média de **3,33**. Como tem 7 avaliadores, sua média de esforço é **1,857**, apresentada como **1,86**, e não **1,85**. Isso coloca o requisito na faixa de valor alto e esforço moderado.

As médias completas são usadas na classificação. Os números apresentados no gráfico são arredondados para duas casas decimais.

| Média | Faixa | Valor de negócio | Esforço técnico |
| :--- | :--- | :--- | :--- |
| De 1 até menos de 1,5 | 1 | Baixo | Baixo |
| De 1,5 até menos de 2,5 | 2 | Moderado | Moderado |
| De 2,5 até menos de 3,5 | 3 | Alto | Alto |
| De 3,5 a 4 | 4 | Muito alto | Muito alto |

A tabela acima, publicada no MkDocs, é a referência oficial para a classificação da priorização. Os limites são inclusivos na faixa superior: 1,5 pertence à faixa 2 e 2,5 pertence à faixa 3. A planilha permanece como fonte das notas, mas não substitui a regra de classificação documentada nesta página.

A planilha cobre apenas RF01 a RF56; RF57 a RF64 ainda não têm notas nessa priorização. A classificação desses requisitos na seção 1.4 decorre das decisões registradas, e não da matriz valor × esforço.

### 1.2 Critério de decisão

<div id="matriz-valor-esforco" style="width:100%;height:1050px;" role="region" aria-label="Matriz de valor de negócio e esforço técnico">O gráfico interativo é exibido no site publicado. As notas também podem ser consultadas na planilha de priorização indicada no início desta página.</div>


<p style="font-size:13px;line-height:2">
<span style="background:#8fdca3;color:#1c1c1e;padding:3px 10px;border-radius:4px;display:inline-block;margin:2px">Prioridade máxima</span>
<span style="background:#cdeed3;color:#1c1c1e;padding:3px 10px;border-radius:4px;display:inline-block;margin:2px">Candidato / forte candidato ao MVP</span>
<span style="background:#cfe0fb;color:#1c1c1e;padding:3px 10px;border-radius:4px;display:inline-block;margin:2px">Avaliar (viabilidade, contexto, oportunidade)</span>
<span style="background:#fbe9b0;color:#1c1c1e;padding:3px 10px;border-radius:4px;display:inline-block;margin:2px">Planejar, reduzir ou decompor</span>
<span style="background:#ececef;color:#1c1c1e;padding:3px 10px;border-radius:4px;display:inline-block;margin:2px">Entrega futura</span>
<span style="background:#f6c9c9;color:#1c1c1e;padding:3px 10px;border-radius:4px;display:inline-block;margin:2px">Baixa prioridade</span>
</p>

### 1.2.1 Decisão correspondente a cada célula

A célula é determinada pela interseção da faixa de **valor de negócio** (linha) com a faixa de **esforço técnico** (coluna). O gráfico usa exatamente a regra abaixo; a decisão é uma orientação de priorização e pode ser ajustada por dependências, riscos e decisões de escopo registradas no documento.

| Valor \ Esforço | 1 — baixo | 2 — moderado | 3 — alto | 4 — muito alto |
| :--- | :--- | :--- | :--- | :--- |
| **4 — muito alto** | **Prioridade máxima** | **Candidato / forte candidato ao MVP** | **Avaliar** viabilidade, contexto e oportunidade | **Planejar, reduzir ou decompor** |
| **3 — alto** | **Candidato / forte candidato ao MVP** | **Candidato / forte candidato ao MVP** | **Avaliar** viabilidade, contexto e oportunidade | **Entrega futura** |
| **2 — moderado** | **Avaliar** viabilidade, contexto e oportunidade | **Entrega futura** | **Entrega futura** | **Baixa prioridade** |
| **1 — baixo** | **Avaliar** viabilidade, contexto e oportunidade | **Baixa prioridade** | **Baixa prioridade** | **Baixa prioridade** |

Foram priorizados para o MVP os requisitos com valor medio igual ou aproximado a **4** e esforco baixo ou moderado, pois eles entregam alto valor com menor risco e permitem validar rapidamente a proposta central do aplicativo. A planilha classificou como prioridade principal os requisitos de receitas, metas, despesas, saldos, limites, relatorios, gamificacao e onboarding que se encontram nesses quadrantes. Pela [D20](decisoes.md#d20), o armazenamento e o processamento locais sao o caminho principal; cadastro, autenticacao e sincronizacao nao sao dependencias do uso financeiro individual e aparecem como fluxos condicionais.

### 1.3 Resultado da priorização

O recorte priorizado contempla:

| Frente do MVP | RFs relacionados | Escopo contemplado |
| :--- | :--- | :--- |
| **Núcleo financeiro** | RF07, RF08, RF09, RF10, RF11, RF15, RF16, RF17, RF18, RF34, RF35 | Registrar, consultar, editar e excluir receitas e despesas; calcular totais, o resultado do mês e o saldo acumulado; e apresentar o saldo anterior ([D30](decisoes.md#d30), validada na [R10](atas/posts/r10.md)). |
| **Metas e acompanhamento** | RF12, RF13, RF14, RF20, RF36 | Criar, editar, excluir e visualizar metas, além de acompanhar o progresso financeiro. |
| **Acesso e privacidade (condicional)** | RF01, RF02, RF03, RF04, RF05, RF06, RF31 | Cadastrar e autenticar uma conta para sincronizacao, visualizar e editar o perfil, encerrar a sessao, excluir a conta e recuperar a senha por canal verificado. O uso local individual nao depende desse fluxo. |
| **Categorias, limites e relatorios** | RF19, RF37, RF38, RF39, RF40, RF41, RF42, RF58 | Criar categorias de despesas, configurar preferencias de notificacao, notificar a aproximacao e a ultrapassagem de limites, exibir o indicador de consumo e gerar o resumo e os relatorios. |
| **Recorrencia e engajamento** | RF32, RF33, RF44, RF45, RF46 | Definir e editar lancamentos recorrentes, conceder conquistas, atribuir pontuacao e notificar conquistas obtidas. |
| **Orientação inicial** | RF55 | Apresentar o tutorial inicial para reduzir a curva de aprendizado e apoiar o uso correto do aplicativo. |

O RF59 integra o MVP e formaliza o registro sem conexao, com armazenamento local e envio posterior ao Cloud Firestore quando a sincronizacao estiver ativa. Conforme a [D20](decisoes.md#d20), o funcionamento local nao depende de conta, internet ou Firebase; a sincronizacao em nuvem e opcional. Funcionalidades com menor valor medio, esforco tecnico alto ou dependencias ainda nao resolvidas, como recursos de grupos e automacoes mais avancadas, permanecem fora do nucleo do MVP e podem ser reavaliadas em releases posteriores. Os fluxos de importacao e exportacao listados na tabela de limites foram classificados como Won't have now. A matriz e um apoio a decisao: dependencias, riscos de seguranca, privacidade e integridade financeira tambem foram considerados antes da composicao final do escopo.

### 1.3.1 Conjunto mínimo de RNFs da primeira versão

Para a primeira versão do núcleo local, o conjunto mínimo de RNFs é:

| RNFs mínimos | Motivo |
| :--- | :--- |
| **RNF04** | Impede gravar lançamentos e configurações incompletos. |
| **RNF05** | Evita estado parcial em operações financeiras compostas. |
| **RNF07** | Garante cálculos e apresentação monetária consistentes. |
| **RNF14** | Explica ao usuário por que uma operação foi rejeitada. |
| **RNF24** | Define a arquitetura e as tecnologias necessárias para a primeira versão. |
| **RNF25** | Protege os dados financeiros armazenados no dispositivo. |
| **RNF28** | Mantém os módulos evolutivos e com responsabilidades separadas. |
| **RNF29** | Exige testes automatizados das regras de saldo, metas e limites. |
| **RNF34** | Garante que o núcleo individual funcione sem conexão. |
| **RNF35** | Garante a persistência local durável e informa o estado de sincronização. |
| **RNF37** e **RNF38** | Atendem, respectivamente, à licença livre e à identidade visual definida. |

Quando a sincronização do **RF59** estiver habilitada, também são mínimos para esse fluxo o **RNF26** (preservação sem perda ou duplicidade) e o **RNF36** (convergência das réplicas); o **RNF19** e o **RNF30** aplicam-se à comunicação com o Firebase. RNFs de conta, grupos, backup do servidor e recuperação em aparelho novo não fazem parte do mínimo do núcleo local.

### 1.4 Limites do recorte

| Classificacao | Inclui | Condicao |
| :--- | :--- | :--- |
| **Nucleo confirmado** | RF07, RF08, RF09, RF10, RF11, RF12, RF13, RF14, RF15, RF16, RF17, RF18, RF19, RF20, RF32, RF33, RF34, RF35, RF36, RF37, RF38, RF39, RF40, RF41, RF42, RF44, RF45, RF46, RF55, RF58, RF59 e RF61 | Execucao e persistencia locais, respeitando os RNFs aplicaveis; o RF59 tambem contempla o envio posterior quando a sincronizacao estiver ativa; o RF61 formaliza o uso individual sem conta, conforme a D20. |
| **Condicional** | RF01, RF02, RF03, RF04, RF05, RF06, RF31 e RF62 | Depende de conta e recuperacao de acesso (RF01 a RF06 e RF31) ou de sincronizacao ativa (RF62); o uso financeiro local nao depende desses fluxos. |
| **Proposto ou posterior** | RF22, RF23, RF24, RF25, RF26, RF27, RF28, RF29, RF30, RF43, RF51, RF52, RF53, RF56, RF57, RF65, RF66 e RF67 | Requer priorizacao, validacao ou planejamento de release posterior. O RF57 pertence aos grupos (CP7), que ficaram fora do MVP pela D09. O RF43 recebeu valor medio 2 na priorizacao e fica como entrega futura. O RF65, o RF66 e o RF67 foram implementados no UC06, mas continuam Proposto ate a validacao da [D16](decisoes.md#d16) e da [D24](decisoes.md#d24). |
| **Fora do MVP (Won't have now)** | RF21, RF47, RF48, RF49, RF50, RF60, RF63 e RF64 | Importação, consolidação, extração, anexos de comprovantes e backup por arquivo foram retirados do escopo atual, conforme a [D23](decisoes.md#d23). |

O agrupamento acima e uma sintese de escopo, nao altera a situacao dos requisitos no catalogo. RF58 e RF59 estao confirmados no MVP. RF37, RF38 e RF46 utilizam as preferencias configuradas no RF58.

**Inclusao no recorte e validacao das regras:** estar no nucleo confirmado indica que o requisito pertence ao MVP, nao que todas as suas regras foram validadas pela cliente. Tem redacao ou regras pendentes de validacao: RF37, RF38 e RF39 ([D31](decisoes.md#d31)); RF12, RF13, RF14, RF20 e RF36 ([D33](decisoes.md#d33)); RF44, RF45 e RF46 ([D28](decisoes.md#d28)); RF58 ([D25](decisoes.md#d25) e [D27](decisoes.md#d27)); e, entre os condicionais, RF01 e RF31 ([D34](decisoes.md#d34)) e RF05 ([D29](decisoes.md#d29) e [D35](decisoes.md#d35)). A faixa percentual dos limites de categoria (RN14) depende da homologacao da [D24](decisoes.md#d24).

**Requisitos sem nota na priorização:** RF57, RF61 e RF62 não constam da planilha (seção 1.1), assim como RF58, RF59, RF63 e RF64. Sua classificação acima decorre de decisões registradas: RF61 e RF62 pelas [D10](decisoes.md#d10) e [D20](decisoes.md#d20) (uso local sem conta e sincronização opcional), RF57 pela [D09](decisoes.md#d09) (grupos fora do MVP) e RF63 e RF64 pela [D23](decisoes.md#d23). O RF54 foi fundido ao RF21 e não é classificado.

### 1.5 Recorte executável e dependências entre casos de uso { #recorte-executavel }

A ordem de execução segue as dependências de dados entre os casos de uso: a base local de lançamentos e de categorias é pré-requisito dos cálculos; o resumo e os saldos usam os lançamentos; o consumo e os alertas usam as categorias com limite; as metas usam as categorias e alimentam as conquistas; as notificações dependem das preferências; e a conta e a sincronização são condicionais ([D20](decisoes.md#d20)). A tabela registra a fatia de cada caso de uso já integrada na `develop` em 30/11/2026 e as pendências do comportamento completo. Integração não equivale a conclusão: o script do quadro movimenta os cartões das issues citadas no PR; ele não fecha as issues, e o fechamento é um evento distinto que precisa ser comprovado no histórico do item. A [matriz de validação](engenharia_de_requisitos.md#situacao-da-validacao-por-caso-de-uso) registra o resultado por caso de uso. Em 30/11/2026, a integração à branch principal e a entrega do APK com CI verde ainda estavam pendentes no [DoD](dor_dod.md). O PR #154, mesclado em 30/11/2026, 22:12 BRT, integrou os 16 UCs à `main`; a release `v1.0.0` foi publicada em 01/12/2026, 09:43 BRT, e disponibilizou um APK; a tag aponta para o commit de 01/12/2026, 09:30 BRT; a data de criação ou publicação da tag não está comprovada. A correspondência entre APK, build EAS e commit e a homologação formal não estão comprovadas. Ver [Processo, timeboxes e versão entregue](processo_e_entrega.md).

| Ordem | Caso de uso | Depende de | Fatia integrada | Pendências do comportamento completo | Acompanhamento |
| --- | --- | --- | --- | --- | --- |
| 1 | UC01 e UC02 | Base local (RN06) | Registro, consulta, edição, exclusão e recorrência de receitas e despesas ([PR #48](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/48), [PR #55](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/55), [PR #73](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/73)) | Identificação dos lançamentos previstos ([D32](decisoes.md#d32)); prova de persistência com encerramento forçado (RNF35) | [#140](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/140) e [#141](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/141) |
| 1 | UC06 | Base local | Categorias padrão e próprias, limites e sincronização [validada no Firebase real](requisitos_nao_funcionais.md#verificacao-da-sincronizacao-no-firebase-real), conforme relato da equipe ([PR #58](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/58), [PR #76](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/76)) | Faixa de 1% a 100% sem homologação da cliente ([D24](decisoes.md#d24)) | [Issue #71](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/71); sincronização real: [#142](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/142) |
| 2 | UC04 e UC08 | UC01 e UC02 | Resultado do mês, saldo anterior, alerta de saldo negativo e saldo inicial ([PR #68](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/68), [PR #119](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/119)) | Implementação do saldo acumulado e dos novos nomes, validados na R10 ([D30](decisoes.md#d30)) | [#143](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/143) |
| 2 | UC03 | UC01, UC02, UC04, UC12 e UC15 | Resumo, totais e lista por dia ([PR #69](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/69)); o progresso das metas e o atalho do tutorial, que eram provisórios no PR #69, foram integrados pelos [PR #120](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/120), [PR #117](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/117) | Implementação do calendário preferido pela cliente na R10 | [#144](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/144) |
| 3 | UC09 | UC06 | Indicador de consumo por categoria ([PR #80](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/80)) | Percentual com uma casa decimal (RN21, [D31](decisoes.md#d31)) | [#145](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/145) |
| 3 | UC05 | UC06 e UC09 (mesmas faixas, com cálculo próprio) e UC14 | Alertas de limite das categorias ([PR #118](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/118)) | Alertas das metas de gasto e repetição a cada nova travessia ([D31](decisoes.md#d31)); uso da preferência "limite" do UC14, no lugar da configuração própria | [#146](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/146) , [#147](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/147) e [#157](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/157) |
| 4 | UC07 | UC01, UC02 e UC03 | Gráfico de evolução mensal ([PR #122](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/122)) | Roteiros em aparelho e item de tamanhos de tela (RNF20) do checklist | [Issue #44](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/44), fechada com o item desmarcado; [#148](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/148) |
| 4 | UC12 | UC02 e UC05 | Metas de gasto e de investimento ([PR #120](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/120)) | Meta de gasto sobre o total de despesas, confirmada na R10 ([D33](decisoes.md#d33)); alertas das metas de gasto, compartilhados com o UC05 | [#146](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/146) e [#158](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/158) |
| 5 | UC14 | UC10, para sincronizar as preferências | Preferências de notificação no Perfil ([PR #127](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/127)) | Consumo da preferência "limite" pelo UC05 | [#147](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/147) |
| 5 | UC13 | UC04, UC12 e UC14 | Selos, pontos e notificação ([PR #132](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/132)) | Critérios dos níveis de bronze, prata e ouro. A [D28](decisoes.md#d28) e a ausência de conclusão nas metas de gasto ([D33](decisoes.md#d33)) ficaram sem aceite das clientes | [#149](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/149) |
| 5 | UC15 | UC01, UC02, UC03 e UC12 | Tutorial inicial ([PR #117](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/117)) | Validação dos textos e da política de dados do tutorial | [#150](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/150) |
| Condicional | UC10, [UC11](atas/posts/r10.md#perfil-uc11) e UC16 | Conta ([D20](decisoes.md#d20)) | Autenticação ([PR #81](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/81)), edição do perfil ([PR #135](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/135)), solicitação de exclusão, fila de remoção, limpeza local e bloqueio de entrada com exclusão em andamento (EX14 do UC10) ([PR #137](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/137)) e acompanhamento da sincronização [validada no Firebase real](requisitos_nao_funcionais.md#verificacao-da-sincronizacao-no-firebase-real), conforme relato da equipe ([PR #121](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/121)) A fila foi [executada no Firebase real](casos_de_uso.md#uc11-gerenciar-perfil). | Validação com a cliente das condições e mensagens restantes ([D29](decisoes.md#d29), [D35](decisoes.md#d35)); ajustar a tela do UC16 para exibir apenas a indicação de sincronização inativa no lugar de «Pendente» quando não há sessão, e atualizar o teste da tela ([D36](decisoes.md#d36)) | [#151](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/151), [#142](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/142) e [#152](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/152) |

**Capacidade:** o Timebox 5 termina em 03/12/2026, e as fatias da tabela já foram integradas. As pendências listadas não cabem no Timebox 5 e são candidatas ao Timebox 6, dedicado à verificação final e à correção de pendências, conforme o [cronograma](cronograma.md#escopo-por-timebox).

**Forma de declaração:** a equipe usa casos de uso no lugar de histórias de usuário ([D13](decisoes.md#d13)). A tabela acima e o [backlog de casos de uso](https://github.com/orgs/mdsreq-fga-unb/projects/130) expressam o fluxo de valor, as dependências e as fatias entregáveis, sem User Story Map.

---

### 1.6 Evolução do MVP e evidências da Unidade 3

Levantamento realizado em 30/11/2026 para a issue #95. O escopo planejado, a integração técnica, a verificação, a demonstração e o aceite são estados distintos.

#### 1.6.1 Primeiro incremento funcional

O primeiro incremento do Timebox 4 foi o UC01, integrado em 09/11/2026 pelo [PR #48](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/48), commit de merge `1bc4f741`.

A jornada disponível compreendia:

- Registrar receitas com título, valor e data.
- Consultar receitas por mês, dia ou período.
- Visualizar detalhes e totais.
- Editar e excluir receitas com confirmação.
- Gerenciar recorrências e o alcance das alterações.
- Persistir os registros localmente em SQLite, sem depender de conta ou conexão.

O PR #48 registra testes unitários, de serviço e de interface, além de teste relatado no Expo Go. Em 16/11, o [PR #57](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/57), commit `6fd59d41`, complementou os testes, corrigiu a configuração das Security Rules e implementou a restauração de receitas, ainda sem acionamento pela interface de autenticação.

O PR #57 relata cobertura de 100% no escopo de arquivos selecionado, com exclusões expressamente declaradas. Esse percentual não representa cobertura integral de todos os requisitos ou de todo o aplicativo.

O [checklist de DoD do UC01](evidencias_dod.md) registra a avaliação da equipe em 16/11/2026. Os roteiros manuais, a demonstração à cliente e o aceite devem ser comprovados separadamente.

Não foi localizada uma tag ou versão identificada como aquela efetivamente apresentada na Unidade 3. Os commits acima identificam os incrementos integrados, não comprovam a versão demonstrada.

#### 1.6.2 Incrementos posteriores

| Data de integração | Caso de uso | Parcela integrada e evidência | Limitações |
| --- | --- | --- | --- |
| 19/11/2026 | UC02 | [PR #55](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/55): cadastro, consulta, edição, exclusão e recorrência de despesas; 574 testes relatados na última rodada. | Evidências manuais e integrações dependentes ainda pendentes naquele momento. |
| 20/11/2026 | UC06 e UC02 | [PR #58](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/58) e [PR #73](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/73): categorias, limites, migrações e integração com despesas. PR #73 relata 1153 testes e 57 testes de Rules. | Validação manual da migração 005 e smoke test nativo pendentes no PR #73. |
| 22/11/2026 | UC06 | [PR #76](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/76): sincronização, restauração e proteção de categorias; 1242 testes em 68 suítes e 70 testes de Rules relatados. | Sincronização no Firestore real e homologação da faixa percentual pendentes. |
| 24/11/2026 | UC03 | [PR #69](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/69): resumo financeiro, totais e lista por dia; 1325 testes em 74 suítes relatados. | Metas e tutorial eram placeholders; escolha entre lista e calendário pendente. |
| 26/11/2026 | UC04 e UC05 | [PR #68](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/68) e [PR #118](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/118): saldo mensal e alertas de limites. | Adequação às propostas D30 e D31 e validação das regras completas. |
| 26 a 27/11/2026 | UC15 e UC12 | [PR #117](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/117) e [PR #120](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/120): tutorial e metas, complementando o resumo. | Validação das regras, textos e comportamento completo conforme a seção 1.5. |

As datas representam integrações na develop. Os resultados de testes são os relatados nos respectivos PRs e não devem ser somados como se fossem testes distintos. Esses incrementos não são atribuídos retroativamente à apresentação da Unidade 3.

#### 1.6.3 Indicadores de progresso

O PR #58 pertence ao UC06 e não constitui evidência de implementação do UC04 ou UC05. As referências corretas são os PRs #68 e #118, respectivamente.

A correção dos indicadores automáticos foi encaminhada na [issue #98](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/98), commit `f09e74f`. Os indicadores representam integração técnica e não substituem evidências de verificação, demonstração ou aceite.

#### 1.6.4 Limites da recuperação de dados

O núcleo local funciona sem conta, conforme a D20. Entretanto, persistência local não equivale a backup.

| Situação | Consequência |
| --- | --- |
| Uso exclusivamente local | Os registros permanecem no aparelho. |
| Perda, roubo ou dano ao aparelho | Os dados exclusivamente locais podem ser perdidos definitivamente. |
| Desinstalação ou limpeza dos dados do aplicativo | Não há mecanismo de recuperação previsto no núcleo local. |
| Conta com sincronização | A recuperação depende dos registros efetivamente enviados ao servidor. |
| Registros ainda pendentes de envio | Não há garantia de recuperação em outro aparelho. |

O backup por arquivo permanece fora do MVP pela D23. A conta e a sincronização continuam opcionais.

**Mensagem proposta para validação:** Seus dados ficam neste aparelho. Sem sincronização, eles podem ser perdidos se você desinstalar o aplicativo, limpar seus dados ou perder o aparelho.

A mensagem e a compreensão desse risco devem ser avaliadas com a cliente. Não há registro localizado de aceite específico dessa limitação.

#### 1.6.5 Situação da entrega

| Dimensão | Situação documentada |
| --- | --- |
| Escopo assumido | Recorte definido nas seções 1.3 e 1.4. |
| Implementação | Incrementos identificados pelos PRs e datas das seções 1.5 e 1.6. |
| Verificação | Testes relatados nos PRs, CI e checklist do UC01, com ressalvas. |
| Demonstração | [R09 — Feedback e encaminhamentos](atas/posts/r09.md#feedback-e-encaminhamentos) e [R10 — Guia da gravação](atas/posts/r10.md#guia-da-gravacao-por-caso-de-uso) registram as datas, as participantes e os recortes apresentados. As versões demonstradas seguem sem identificação. |
| Integração e publicação | PR #154 integrou os 16 UCs à `main` em 30/11/2026, 22:12 BRT. A release `v1.0.0` foi publicada em 01/12/2026, 09:43 BRT, com um asset de APK; a tag aponta para o commit de 01/12/2026, 09:30 BRT; a data de criação ou publicação da tag não está comprovada. O CI verde (`46641043476`) foi executado no commit `396a840`, não no commit exato da tag; o Mobile Release foi cancelado. Ver [Processo, timeboxes e versão entregue](processo_e_entrega.md). |
| Feedback e aprovação atribuída | As R09/R10 registram feedback positivo sobre 15 dos 16 UCs; a equipe atribuiu aprovação a esses 15. O UC14 segue sem avaliação em aparelho e sem aceite formal. A atribuição é uma leitura da equipe sobre as demonstrações. [Situação por caso de uso](engenharia_de_requisitos.md#situacao-da-validacao-por-caso-de-uso). |
| Homologação formal e aceite da versão final | Não há registro de homologação formal dos fluxos completos, de aceite da versão final por commit ou APK, ou de cumprimento comprovado dos níveis 2 e 3 do DoD. |
| Correspondência do APK | O asset do APK existe na release. O link do EAS no `README` não foi confirmado em 08/12/2026, e a correspondência entre APK, build e commit não está comprovada. |

As pendências técnicas permanecem vinculadas ao backlog da seção 1.5. O encerramento da avaliação depende da identificação das evidências de demonstração e aceite, sem exigir a implementação integral do MVP na Unidade 3.

**Encerramento administrativo:** o fechamento de uma issue — evento distinto da movimentação do cartão —, o estado **Done** no GitHub Projects e a presença de um PR na `main` são eventos administrativos ou de integração. Eles não substituem os critérios dos níveis 1, 2 e 3 da [Definition of Done](dor_dod.md).

---

## 2. Matriz de Rastreabilidade Resumida

Esta matriz relaciona os RFs selecionados na seção 1.3 aos RNFs do [catálogo de requisitos não funcionais](requisitos_nao_funcionais.md). Os nomes dos RFs seguem o [catálogo de requisitos funcionais](requisitos_funcionais.md). A matriz distingue os requisitos transversais das associações específicas, evitando atribuir a todas as funções de um grupo uma relação que só existe para algumas delas.

As associações específicas reproduzem a coluna **Aplica-se a** do catálogo, incluindo os intervalos de códigos. A ausência de associação específica significa que o catálogo não declara um vínculo individual; os requisitos transversais continuam aplicáveis conforme seu escopo. Esta síntese não cria requisitos nem altera a seleção do MVP.

**Legenda:** o asterisco (`*`) identifica RNF com situação **Proposto**, ainda pendente de confirmação. A presença na matriz não significa validação, implementação ou entrega. Os demais RNFs relacionados estão **Vigentes** no catálogo; suas ressalvas de aplicação continuam valendo.

### 2.1 Requisitos transversais

Estes RNFs têm aplicação declarada ao sistema e complementam a tabela por RF. As exceções e condições abaixo devem ser observadas; não se presume que toda operação local utiliza a rede.

| RNF | Propriedade ou restrição | Aplicação e ressalvas |
| :--- | :--- | :--- |
| RNF03 | Isolar dados privados | Sistema |
| RNF14 | Explicar operações rejeitadas | Sistema |
| RNF19 | Proteger dados em trânsito | Comunicação com o Firebase, quando utilizada; não exige conexão para as operações locais. |
| RNF20 (proposto) | Adaptar interface a telas | Sistema |
| RNF21 (proposto) | Assegurar compatibilidade de plataformas | Sistema |
| RNF24 | Adotar tecnologias definidas | Sistema |
| RNF25 | Criptografar dados armazenados | Sistema |
| RNF28 | Organizar módulos da aplicação | Sistema |
| RNF30 | Acessar o servidor pela biblioteca oficial | Comunicação com o Firebase, quando utilizada, e versionamento e testes das Security Rules. |
| RNF34 | Operar sem conexão | Funcionalidades individuais sem rede; o catálogo excetua RF01, RF22 a RF25, RF31 e RF51. No recorte atual, RF01 e RF31 sao fluxos condicionais de conta e recuperação, não operações do núcleo local. |
| RNF37 | Publicar sob licença livre | Sistema |
| RNF38 | Aplicar paleta de cores definida | Sistema |
| RNF39 (proposto) | Proteger acesso local | Sistema; bloqueio opcional pela autenticação do aparelho, sem exigir conta nem conexão. |

### 2.2 Associações específicas por requisito funcional

Cada linha contém somente os RNFs que citam aquele RF na coluna **Aplica-se a**, além dos transversais da seção anterior. RNFs específicos propostos são identificados por asterisco.

| Requisito funcional | Nome | RNFs específicos associados |
| :--- | :--- | :--- |
| **RF01** | Cadastrar usuário | RNF01, RNF04, RNF32\*, RNF33\* |
| **RF02** | Autenticar usuário | RNF33\* |
| **RF03** | Visualizar perfil de usuário | RNF02, RNF32\* |
| **RF04** | Editar perfil de usuário | RNF01, RNF02, RNF04, RNF32\* |
| **RF05** | Excluir perfil de usuário | RNF02, RNF16\*, RNF32\* |
| **RF06** | Encerrar sessão | RNF02 |
| **RF07** | Registrar receita | RNF04, RNF05, RNF08\*, RNF27\*, RNF33\*, RNF35 |
| **RF08** | Consultar receitas | RNF08\* |
| **RF09** | Editar receita | RNF05, RNF08\*, RNF35 |
| **RF10** | Excluir receita | RNF05, RNF08\*, RNF16\*, RNF35 |
| **RF11** | Calcular total de receitas | RNF07, RNF08\*, RNF29 |
| **RF12** | Criar meta financeira | RNF04 |
| **RF13** | Editar meta financeira | RNF04, RNF16\* |
| **RF14** | Excluir meta financeira | RNF16\* |
| **RF15** | Registrar despesa | RNF04, RNF05, RNF08\*, RNF27\*, RNF33\*, RNF35 |
| **RF16** | Consultar despesas | RNF08\* |
| **RF17** | Editar despesa | RNF05, RNF08\*, RNF35 |
| **RF18** | Excluir despesa | RNF05, RNF08\*, RNF16\*, RNF35 |
| **RF19** | Criar categoria de despesas | RNF04 |
| **RF20** | Visualizar metas financeiras | Sem associação específica declarada; aplicam-se os transversais. |
| **RF31** | Recuperar senha | RNF01 |
| **RF32** | Definir lançamento recorrente | RNF05, RNF35 |
| **RF33** | Editar ocorrência de lançamento recorrente | RNF05, RNF35 |
| **RF34** | Calcular resultado e saldo do mês | RNF07, RNF08\*, RNF29 |
| **RF35** | Exibir saldo anterior | RNF07 |
| **RF36** | Acompanhar progresso da meta | RNF07, RNF29 |
| **RF37** | Notificar aproximação do limite | RNF29 |
| **RF38** | Notificar ultrapassagem do limite | RNF29 |
| **RF39** | Exibir indicador de consumo do limite da categoria | RNF29 |
| **RF40** | Gerar resumo financeiro inicial | RNF33\* |
| **RF41** | Exibir gráfico de despesas | RNF07 |
| **RF42** | Exibir percentual por categoria | RNF07 |
| **RF44** | Conceder conquistas financeiras | Sem associação específica declarada; aplicam-se os transversais. |
| **RF45** | Atribuir pontuação por metas | RNF22\* |
| **RF46** | Notificar conquista obtida | Sem associação específica declarada; aplicam-se os transversais. |
| **RF55** | Apresentar tutorial inicial | Sem associação específica declarada; aplicam-se os transversais. |
| **RF58** | Configurar notificações | Sem associação específica declarada; aplicam-se os transversais. |
| **RF59** | Registrar lançamento sem conexão | RNF26, RNF35, RNF36 |

### 2.3 Ressalvas e dependências para revisão

- **Autenticação e uso local:** pela [D21](decisoes.md#d21), o RNF02 vale apenas na sincronização e no acesso aos dados compartilhados; no recorte do MVP, aplica-se aos RF03 a RF06. O acesso local é tratado pelos RNF25 e RNF39, e a RN06 deixou de ter regra de precedência.
- **Gamificação individual e classificação em grupo:** RNF22 cita RF45, mas seu prazo de atualização se refere à classificação do grupo (RF30), fora do MVP atual. A relação foi preservada por constar no catálogo; não implica incluir grupos no MVP nem aplicar esse prazo à pontuação exclusivamente local.
- **Alertas e tutorial:** não há RNF específico associado a RF55 na coluna **Aplica-se a**; valem os transversais. RF37 e RF38 têm vínculo específico com RNF29. As condições de disparo e o conteúdo dos alertas estão nos próprios RFs e na RN03, e não no RNF18, que trata da restauração do backup do servidor.
- **Preferencias de notificacao:** RF58 e um requisito vigente do MVP e configura as preferências utilizadas pelos RF37, RF38 e RF46.
- **Backup e recuperação:** RNF17 e RNF18 tratam apenas dos dados sincronizados no Cloud Firestore e não se aplicam aos RFs do recorte. O backup e a restauração por arquivo (RF63 e RF64) foram retirados do escopo pela [D23](decisoes.md#d23). Pelo RNF40, a recuperação dos dados em aparelho novo ou reinstalado depende de conta e do Cloud Firestore (RF61 e RF62); para quem usa o app sem conta, o escopo atual não prevê recuperação fora do aparelho. Esse ponto deve ser levado à validação com a cliente.
- **Códigos retirados:** RNF06, RNF13, RNF15 e RNF23 não são usados como requisitos ativos nesta matriz. Seus destinos constam no catálogo.

## Histórico de versões

| Versão | Data | Descrição | Autor |
|---|---|---|---|
| 1.0 | 29/09/2026 | Adiciona escopo do mvp | Natan França |
| 1.1 | 05/10/2026 | Adiciona matriz de priorização do mvp | Natan França |
| 1.2 | 05/10/2026 | Altera numeração e corrige requisito que estava em falta | Natan França |
| 1.3 | 05/10/2026 | Adiciona grafico de esforço x valor | Natan França |
| 1.4 | 08/10/2026 | Relaciona os topicos do mvp com os IDs dos requisitos priorizados | Natan França |
| 1.5 | 27/10/2026 | Corrige cálculo da priorização do MVP | Caio Pacheco |
| 1.6 | 31/10/2026 | Usa priorizacao.csv como fonte única das notas de priorização | Bruno Duarte |
| 1.7 | 31/10/2026 | Tema escuro, consulta flutuante, leitura contínua e atas em blog | Bruno Duarte |
| 1.8 | 03/11/2026 | Inclui o histórico de versões | Bruno Duarte |
| 1.9 | 04/11/2026 | Corrige a matriz RF–RNF conforme o catálogo atual, separa requisitos transversais e específicos e explicita propostas e pendências de aplicação (issue #19). | Erick Alves |
| 1.10 | 04/11/2026 | Move o código do gráfico de priorização para arquivo JavaScript carregado pelo MkDocs e inclui orientação para prévias sem suporte a scripts. | Erick Alves |
| 1.11 | 07/11/2026 | Atualiza a matriz RF–RNF conforme a revisão dos RNFs da D21 (issue #21) | Dante Scarpati |
| 1.12 | 10/11/2026 | Corrige a classificacao do RF31, alinha o recorte a arquitetura local-first da D20 e explicita fluxos condicionais e limites do MVP. | Equipe UniCash |
| 1.13 | 10/11/2026 | Inclui o RF59 no MVP como requisito confirmado de registro local e sincronização opcional. | Equipe UniCash |
| 1.14 | 10/11/2026 | Define o MkDocs como referencia da priorizacao e corrige o RF58 como requisito vigente do nucleo do MVP. | Equipe UniCash |
| 1.15 | 10/11/2026 | Classifica importacao e exportacao como Won't have now e alinha os limites do MVP. | Equipe UniCash |
| 1.16 | 14/11/2026 | Classifica RF57, RF61 e RF62 na tabela 1.4 e registra a base da classificação dos requisitos sem nota; corrige a recuperação de dados sem conta, que citava o RF63 retirado na D23; informa que o backlog priorizado fica nos campos do GitHub Project; ordena o histórico de versões (issue #24) | Erick Alves |
| 1.17 | 30/11/2026 | Atualiza os nomes do RF34 e do RF35 e a descrição do núcleo financeiro conforme a proposta D30 (issue #103) | Dante Scarpati |
| 1.18 | 30/11/2026 | Substitui os intervalos da tabela 1.4 pelos códigos explícitos, inclui o RF43 como entrega futura e indica os requisitos do recorte com regras pendentes de validação (issue #87) | Dante Scarpati |
| 1.19 | 30/11/2026 | Inclui a seção 1.5, com a ordem de execução, as dependências entre casos de uso, a fatia integrada de cada um e as pendências do comportamento completo (issue #94) | Dante Scarpati |
| 1.20 | 30/11/2026 | Vincula as pendências da seção 1.5 aos itens criados no backlog (issues #140 a #152) | Dante Scarpati |
| 1.21 | 30/11/2026 | Documenta a evolucao do MVP, os incrementos integrados, as evidencias e os limites da recuperacao local (issue #95) | Evellyn Rocha |
| 1.22 | 01/12/2026 | Registra na seção 1.5 a exclusão de conta integrada pelo PR #137 (issue #109) | Dante Scarpati |
| 1.23 | 01/12/2026 | Registra a validação da D30 na R10 no núcleo financeiro e nas seções 1.4 e 1.5 (issue #103) | Dante Scarpati |
| 1.24 | 01/12/2026 | Inclui na seção 1.5 a repetição dos alertas a cada nova travessia (issue #113) | Dante Scarpati |
| 1.25 | 01/12/2026 | Inclui na seção 1.5 a meta de gasto sobre o total de despesas (issue #106) | Dante Scarpati |
| 1.26 | 01/12/2026 | Atualiza a pendência do UC03 na seção 1.5 para o calendário preferido na R10 | Dante Scarpati |
| 1.27 | 08/12/2026 | Registra a validação da sincronização no Firebase real (#142). | Equipe UniCash |
| 1.28 | 08/12/2026 | Atualiza a situação na tabela de dependências da exclusão de conta (#151). | Equipe UniCash |
| 1.29 | 08/12/2026 | Atualiza a situação do processamento da fila de exclusão no ambiente real. | Equipe UniCash |
| 1.30 | 08/12/2026 | Especifica os ajustes pendentes na tela e no teste do UC16 (#152). | Equipe UniCash |
| 1.31 | 08/12/2026 | Reconcilia a situação da entrega com a integração do PR #154, a tag v1.0.0 e o APK, distinguindo publicação, homologação e correspondência do build (issue #160) | Leonardo Ramiro Alves de Oliveira |
| 1.32 | 10/12/2026 | Atualiza as pendências do UC06 e do UC13 depois do encerramento sem nova validação das clientes (issues #71 e #149) | Dante Scarpati |
