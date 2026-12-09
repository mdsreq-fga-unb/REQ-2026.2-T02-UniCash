# Registro de decisões

Esta página reúne as decisões que mudaram o escopo, os requisitos, o processo ou a arquitetura do UniCash. Cada decisão registra a origem (ata, pull request ou commit), o motivo, as alternativas descartadas, os requisitos afetados e como a mudança foi comunicada. As atas continuam sendo o registro detalhado das reuniões; esta página permite recuperar a decisão sem percorrer todas elas.

**Como registrar:** cada nova decisão recebe o próximo identificador (D20, D21...). Os identificadores não são renumerados nem reutilizados. Quando uma decisão é substituída, o registro antigo permanece, com a situação **Substituída** e o identificador da decisão que a substituiu. Os requisitos afetados citam a decisão na coluna **Origem** das páginas de [Requisitos Funcionais](requisitos_funcionais.md) e [Requisitos Não Funcionais](requisitos_nao_funcionais.md).

## Resumo

| ID | Data | Decisão | Origem | Situação |
|---|---|---|---|---|
| [D01](#d01) | 29/08/2026 | Recomendação de investimentos fora do escopo | [R01](atas/posts/r01.md) | Vigente |
| [D02](#d02) | 29/08/2026 | Registro manual de receitas e despesas | [R01](atas/posts/r01.md) | Vigente |
| [D03](#d03) | 29/08/2026 | Indicador em semáforo do consumo do limite | [R01](atas/posts/r01.md) | Vigente, com limiares alterados pela [D15](#d15) |
| [D04](#d04) | 04/09/2026 | Processo DSDM com quadro Kanban | [R02](atas/posts/r02.md) | Vigente |
| [D05](#d05) | 17/09/2026 | Diferenciais: importação de extratos, grupos e gamificação | [R03](atas/posts/r03.md) | Vigente |
| [D06](#d06) | 24/09/2026 | Reorganização das características de produto | [R04](atas/posts/r04.md) | Vigente |
| [D07](#d07) | 28/09/2026 | Revisão dos requisitos após a avaliação cruzada | Avaliação cruzada e monitoria | Vigente |
| [D08](#d08) | 28/09/2026 | Priorização por valor × esforço e MoSCoW | [R05](atas/posts/r05.md) | Vigente |
| [D09](#d09) | 02/10/2026 | Validação do MVP, com grupos e automação de relatórios fora dele | [R07](atas/posts/r07.md) | Vigente |
| [D10](#d10) | 02/10/2026 | Funcionamento sem internet, com dados no aparelho | [R07](atas/posts/r07.md) | Vigente |
| [D11](#d11) | 02/10/2026 | Código aberto | [R07](atas/posts/r07.md) | Vigente |
| [D12](#d12) | 02/10/2026 | Cadastro com dados mínimos | [R07](atas/posts/r07.md) | Vigente, com substituição parcial proposta na [D34](#d34) |
| [D13](#d13) | 05/10/2026 | Casos de uso no lugar de histórias de usuário | [R08](atas/posts/r08.md) | Vigente |
| [D14](#d14) | 05/10/2026 | Backlog de requisitos separado do Kanban | [R08](atas/posts/r08.md) | Vigente |
| [D15](#d15) | 26/10/2026 | Faixas do indicador e dos alertas de limite | Equipe | Vigente, validada pela [D22](#d22) |
| [D16](#d16) | 27/10/2026 | Requisitos latentes de categoria | Equipe | Proposta |
| [D17](#d17) | 28/10/2026 | Paleta de cores da interface | Equipe | Vigente |
| [D18](#d18) | 29/10/2026 | Aplicativo móvel em React Native com Expo e SQLite local | [PR #34](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/34) | Vigente |
| [D19](#d19) | 30/10/2026 | Firebase para sincronização e grupos | [PR #34](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/34) | Vigente |
| [D20](#d20) | 05/11/2026 | Arquitetura local-first com suporte offline-first e sincronização opcional | Equipe | Vigente |
| [D21](#d21) | 07/11/2026 | Ajuste dos RNFs ao modelo local-first | [Issue #21](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/21) | Proposta |
| <span id="d22"></span>[D22](#d22) | 10/11/2026 | Validado com a cliente das regras de limites, retenção, uso offline e gamificação | Documento validado com Leinad e Maria | Vigente, com RF57 pendente |
| <span id="d23"></span>[D23](#d23) | 10/11/2026 | Retirada dos fluxos de importação, extração de comprovantes, anexos e backup por arquivo do escopo atual | Atualização do catálogo de requisitos pela equipe | Vigente |
| [D24](#d24) | 20/11/2026 | Faixa percentual de 1% a 100% e proteção das categorias padrão | Issues #71 e #72 | Proposta: aplicada na implementação, com homologação da cliente pendente na [issue #71](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/71) |
| [D25](#d25) | 26/11/2026 | Preferências de notificação alinhadas ao protótipo do Perfil | Decisão da equipe | Proposta |
| [D26](#d26) | 27/11/2026 | Independência das operações de edição de e-mail e senha | [Issue #110](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/110) | Proposta |
| [D27](#d27) | 27/11/2026 | Abrangência e sincronização das preferências de notificações | [Issue #114](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/114) | Proposta |
| [D29](#d29) | 27/11/2026 | Limpeza local e exclusão de conta no plano Spark | Revisão da implementação do UC11 | Proposta |
| [D30](#d30) | 30/11/2026 | Resultado do mês, saldo anterior, saldo acumulado e saldo inicial | [Issue #103](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/103) | Vigente: validada na [R10](atas/posts/r10.md), com implementação pendente |
| [D31](#d31) | 30/11/2026 | Limites, indicadores de consumo e alertas de limite | [Issue #113](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/113) | Proposta, com a repetição dos avisos e os alertas das metas de gasto confirmados na [R10](atas/posts/r10.md) |
| [D32](#d32) | 30/11/2026 | Datas das recorrências, edição de séries e lançamentos previstos | [Issue #104](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/104) | Proposta, com as datas mensais e os lançamentos previstos confirmados na [R10](atas/posts/r10.md) |
| [D33](#d33) | 30/11/2026 | Cálculo, situações e conclusão das metas financeiras | [Issue #106](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/106) | Proposta, com a meta de gasto ampla e o registro do valor guardado confirmados na [R10](atas/posts/r10.md) |
| [D34](#d34) | 30/11/2026 | E-mail na conta opcional, política de senha e validade das ligações | [Issue #108](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/108) | Proposta |
| [D35](#d35) | 30/11/2026 | Estados, mensagens e comunicação da exclusão de conta | [Issue #109](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/109) | Proposta |
| [D36](#d36) | 30/11/2026 | Estados, resultados e mensagens da sincronização | [Issue #112](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/112) | Proposta |

A situação **Proposta** indica uma decisão da equipe que ainda depende de confirmação da cliente.

## Decisões

### D01 — Recomendação de investimentos fora do escopo { #d01 }

| Campo | Registro |
| :--- | :--- |
| **Data** | 29/08/2026 |
| **Origem** | [R01](atas/posts/r01.md), reunião de diagnóstico com a cliente |
| **Decisão** | O UniCash não fará recomendação de investimentos. |
| **Motivo** | O foco do produto é quem administra um recurso limitado; quem tem recurso para investir já tem acesso a outras formas de orientação. |
| **Alternativas descartadas** | Recomendação de investimentos, proposta pela equipe. |
| **Requisitos afetados** | Nenhum; o tema ficou fora do escopo. |
| **Comunicação** | Decidida pela cliente na própria reunião. |

### D02 — Registro manual de receitas e despesas { #d02 }

| Campo | Registro |
| :--- | :--- |
| **Data** | 29/08/2026 |
| **Origem** | [R01](atas/posts/r01.md) |
| **Decisão** | Receitas e despesas são lançadas manualmente pelo usuário, inclusive os pequenos gastos à vista. |
| **Motivo** | A cliente relatou que o controle atual é feito em papel, planilhas ou pela fatura do cartão, e que quem usa esses meios se perde e gasta além do planejado. |
| **Requisitos afetados** | RF07, RF15 |
| **Comunicação** | Acordada com a cliente na reunião. Na [R05](atas/posts/r05.md), a equipe confirmou que o registro manual continua disponível mesmo com a importação de extratos ([D05](#d05)). |

### D03 — Indicador em semáforo do consumo do limite { #d03 }

| Campo | Registro |
| :--- | :--- |
| **Data** | 29/08/2026 |
| **Origem** | [R01](atas/posts/r01.md) |
| **Decisão** | Um indicador em verde, amarelo e vermelho mostra a proximidade do limite de gasto. |
| **Motivo** | Ver o limite disponível no cartão incentiva gastos por impulso e prejudica a reserva. No exemplo da cliente, o amarelo acenderia em 50% da renda e o vermelho em 70%, preservando 30% para reserva. |
| **Requisitos afetados** | RF37, RF38, RF39, RN02, RN03, RN14 |
| **Comunicação** | Proposta da cliente na reunião. Os limiares foram alterados depois pela [D15](#d15). |

### D04 — Processo DSDM com quadro Kanban { #d04 }

| Campo | Registro |
| :--- | :--- |
| **Data** | 04/09/2026 |
| **Origem** | [R02](atas/posts/r02.md), reunião da equipe com o monitor |
| **Decisão** | A equipe adota o DSDM como processo e o Kanban para acompanhar o desenvolvimento. |
| **Motivo** | Uso de timeboxes, da priorização MoSCoW e da gestão de requisitos sob incerteza quanto ao MVP. |
| **Alternativas descartadas** | Scrum/XP adaptado; OpenUP, usado como quadro comparativo. |
| **Requisitos afetados** | Nenhum requisito; afeta as [Estratégias de engenharia de software](estrategia.md). |
| **Comunicação** | Apresentada ao monitor, que alertou que adaptações de metodologia devem ser validadas com o professor. |

### D05 — Diferenciais: importação de extratos, grupos e gamificação { #d05 }

| Campo | Registro |
| :--- | :--- |
| **Data** | 17/09/2026 |
| **Origem** | [R03](atas/posts/r03.md), workshop de refinamento com a cliente |
| **Decisão** | O produto passa a ter como diferenciais a importação de extratos, os grupos para dividir despesas e metas e a gamificação com alertas. |
| **Motivo** | Retorno do professor: os recursos básicos propostos já existem em várias ferramentas do mercado. |
| **Requisitos afetados** | RF21, RF47 a RF50, RF60 e RN05 (importação); CP7, com RF22 a RF29, RF51 a RF53 e RF57 (grupos); CP8, com RF30 e RF44 a RF46 (gamificação) |
| **Comunicação** | Discutida e acordada com a cliente no workshop. |

### D06 — Reorganização das características de produto { #d06 }

| Campo | Registro |
| :--- | :--- |
| **Data** | 24/09/2026 |
| **Origem** | [R04](atas/posts/r04.md), primeira versão consolidada dos requisitos |
| **Decisão** | As seis características de produto passam a oito, com a criação de CP7 (colaboração em grupo) e CP8 (engajamento), e as regras de negócio passam a ser registradas separadamente. |
| **Motivo** | Agrupar os requisitos de grupo e de gamificação que surgiram na [D05](#d05). |
| **Requisitos afetados** | CP1 a CP8; RN01 a RN05 |
| **Comunicação** | Registrada na [R04](atas/posts/r04.md). |

### D07 — Revisão dos requisitos após a avaliação cruzada { #d07 }

| Campo | Registro |
| :--- | :--- |
| **Data** | 28/09/2026 e 29/09/2026 |
| **Origem** | Feedback da equipe revisora (planilha do grupo Cybersetor na página de [Requisitos Funcionais](requisitos_funcionais.md#feedback-do-grupo-cybersetor)) e da monitoria; commits [2ae7c9e](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/2ae7c9e), [2d78183](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/2d78183) e [8403381](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/8403381) |
| **Decisão** | Refinar os requisitos apontados pela revisão; incluir RF57 a RF60, RNF32 e RNF33; fundir o RF54 ao RF21, com os formatos aceitos na RN05; fundir RNF13 e RNF23 ao RNF05; retirar o RNF15. |
| **Motivo** | A revisão apontou ambiguidades e dependências inexistentes (por exemplo, o cadastro de contas exigido pelo RF49). A equipe também levou aos requisitos as mitigações dos riscos da seção 3.4: ansiedade e culpa (RF30, RF37, RF38, RF46, RF53, RF57, RF58), falsa percepção de que organizar resolve a falta de renda (RF55) e exclusão por menor letramento (RF55). |
| **Requisitos afetados** | RF21, RF30, RF37, RF38, RF40, RF46, RF48, RF49, RF51 a RF60, RNF05, RNF32, RNF33, RN01, RN05 |
| **Comunicação** | A [R06](atas/posts/r06.md) registrou que essas mudanças não tinham sido rastreadas. Os requisitos novos ainda não foram confirmados com a cliente e constam em Pontos para validação. |

### D08 — Priorização por valor × esforço e MoSCoW { #d08 }

| Campo | Registro |
| :--- | :--- |
| **Data** | 25/09/2026 a 28/09/2026 |
| **Origem** | [R05](atas/posts/r05.md), priorização com a cliente e a representante |
| **Decisão** | Cada avaliadora dá a cada requisito uma nota de valor de 1 a 4 (MoSCoW), a equipe estima o esforço técnico, e a matriz valor × esforço orienta o MVP. |
| **Motivo** | Selecionar o núcleo do produto com a participação das usuárias e considerando o esforço da equipe. |
| **Requisitos afetados** | RF01 a RF56; [Escopo do MVP](mvp.md) |
| **Comunicação** | Planilha preenchida pela cliente e pelas representantes até 28/09/2026. |

### D09 — Validação do MVP, com grupos e automação de relatórios fora dele { #d09 }

| Campo | Registro |
| :--- | :--- |
| **Data** | 02/10/2026 |
| **Origem** | [R07](atas/posts/r07.md), validação do MVP |
| **Decisão** | O MVP definido na [D08](#d08) é aceito. Os grupos e a automação de relatórios ficam para depois do MVP. |
| **Motivo** | A automação de relatórios tem esforço técnico alto. |
| **Requisitos afetados** | CP7; [Escopo do MVP](mvp.md) |
| **Comunicação** | Validada pela cliente e pelas duas representantes. |

### D10 — Funcionamento sem internet, com dados no aparelho { #d10 }

| Campo | Registro |
| :--- | :--- |
| **Data** | 02/10/2026 |
| **Origem** | [R07](atas/posts/r07.md) |
| **Decisão** | O aplicativo funciona sem internet e guarda os dados no próprio aparelho (local-first). A sincronização serve apenas para usar vários dispositivos e os grupos. |
| **Motivo** | Privacidade: Alana França preferiu que os dados ficassem apenas no aparelho, e as demais participantes concordaram. |
| **Requisitos afetados** | RF59, RF61 a RF64, RNF26, RNF34 a RNF36, RN06, RN07 |
| **Comunicação** | Acordada na reunião. Desdobrada na escolha da tecnologia ([D18](#d18)). |

### D11 — Código aberto { #d11 }

| Campo | Registro |
| :--- | :--- |
| **Data** | 02/10/2026 |
| **Origem** | [R07](atas/posts/r07.md) |
| **Decisão** | O aplicativo será publicado como código aberto. |
| **Requisitos afetados** | RNF37 |
| **Comunicação** | Acordada na reunião, com a concordância de Maria Vitória. |

### D12 — Cadastro com dados mínimos { #d12 }

| Campo | Registro |
| :--- | :--- |
| **Data** | 02/10/2026 |
| **Origem** | [R07](atas/posts/r07.md) |
| **Decisão** | O cadastro não pede CPF nem e-mail. Em questões de dados pessoais, a objeção de uma participante prevalece sobre a maioria. |
| **Motivo** | Recomendação de Maria Vitória sobre proteção de dados pessoais. |
| **Requisitos afetados** | RF01, RF61, RNF32 |
| **Comunicação** | Definida pela cliente na reunião. Os dados do cadastro seriam detalhados na escrita dos casos de uso. |

### D13 — Casos de uso no lugar de histórias de usuário { #d13 }

| Campo | Registro |
| :--- | :--- |
| **Data** | 05/10/2026 |
| **Origem** | [R08](atas/posts/r08.md), reunião da equipe com o monitor |
| **Decisão** | Os requisitos passam a ser declarados como casos de uso. |
| **Motivo** | Orientação do professor. |
| **Alternativas descartadas** | Temas, épicos e histórias de usuário. |
| **Requisitos afetados** | [Casos de uso](casos_de_uso.md); [Engenharia de requisitos](engenharia_de_requisitos.md) |
| **Comunicação** | Aceita pelos presentes na reunião. |

### D14 — Backlog de requisitos separado do Kanban { #d14 }

| Campo | Registro |
| :--- | :--- |
| **Data** | 05/10/2026 |
| **Origem** | [R08](atas/posts/r08.md) |
| **Decisão** | O backlog de requisitos, com a lista priorizada e a breve descrição dos casos de uso, fica em um GitHub Project separado do quadro Kanban de atividades. |
| **Motivo** | Separar o que será construído do acompanhamento das tarefas da equipe. |
| **Requisitos afetados** | Nenhum requisito; afeta o acompanhamento do projeto. |
| **Comunicação** | Combinada com o monitor. |

### D15 — Faixas do indicador e dos alertas de limite { #d15 }

| Campo | Registro |
| :--- | :--- |
| **Data** | 26/10/2026 |
| **Origem** | Equipe, na escrita das regras de negócio (commit [553f87c](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/553f87c)) |
| **Decisão** | Os percentuais citados na entrevista (50%, 70% e 90%) não são aplicados. Valem as faixas da RN02 (50%, 80% e 90%) e os disparos da RN03 (80% e 100%). |
| **Motivo** | Não registrado. |
| **Requisitos afetados** | RF37, RF38, RF39, RN02, RN03, RN14 |
| **Comunicação** | Sem registro de comunicação à cliente. Consta em Pontos para validação. |

### D16 — Requisitos latentes de categoria { #d16 }

| Campo | Registro |
| :--- | :--- |
| **Data** | 27/10/2026 |
| **Origem** | Equipe, na escrita dos casos de uso (commit [8cc33bb](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/8cc33bb)) |
| **Decisão** | Incluir a consulta, a edição e a exclusão de categorias. |
| **Motivo** | A gestão de categorias só previa a criação (RF19), embora a RN13 já tratasse da edição e da exclusão de categorias próprias. |
| **Requisitos afetados** | RF65, RF66, RF67, RN13 |
| **Comunicação** | Sem registro de comunicação à cliente. Consta em Pontos para validação. |

### D17 — Paleta de cores da interface { #d17 }

| Campo | Registro |
| :--- | :--- |
| **Data** | 28/10/2026 |
| **Origem** | Equipe (commit [7e42737](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/7e42737)) |
| **Decisão** | A interface usa a paleta “Tesouraria Teal”, definida em um único conjunto de variáveis de tema. |
| **Motivo** | Padronizar as cores da interface. A escolha da paleta não tem justificativa registrada. |
| **Requisitos afetados** | RNF38 |
| **Comunicação** | Sem registro de comunicação à cliente. |

### D18 — Aplicativo móvel em React Native com Expo e SQLite local { #d18 }

| Campo | Registro |
| :--- | :--- |
| **Data** | 29/10/2026 |
| **Origem** | [PR #33](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/33) (configuração do Expo) e [PR #34](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/34) (commit [e6b7b36](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/e6b7b36)) |
| **Decisão** | O aplicativo é desenvolvido em React Native com Expo e TypeScript, com os dados em SQLite no próprio dispositivo. O Expo Go é usado no desenvolvimento, o EAS Build gera os instaláveis e o GitHub Actions faz a integração contínua. |
| **Motivo** | Atender à [D10](#d10): funcionar sem internet exige um aplicativo instalado com base local como cópia principal dos dados. Uma única base de código atende Android e iOS, e o Expo Go e o EAS Build dispensam Android Studio e Xcode nas máquinas da equipe. |
| **Alternativas descartadas** | Aplicação web em React com backend em Django, PostgreSQL e API REST (stack anterior, descrita na seção 2.4 da Solução até 29/10/2026). |
| **Requisitos afetados** | RNF24; seção 2.4 da [Solução proposta](solucao.md) |
| **Comunicação** | Revisada pela equipe no PR #34. Sem registro de comunicação à cliente. |

### D19 — Firebase para sincronização e grupos { #d19 }

| Campo | Registro |
| :--- | :--- |
| **Data** | 30/10/2026 |
| **Origem** | [PR #34](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/34) (commits [d13fba5](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/d13fba5), [0643129](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/0643129) e [28b4449](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/28b4449)) |
| **Decisão** | A sincronização entre dispositivos e os grupos usam o Firebase: o aplicativo acessa o Cloud Firestore pelo SDK JavaScript oficial, o login usa o Firebase Authentication e o acesso é controlado pelas Firebase Security Rules, sem backend próprio. |
| **Motivo** | O SDK JavaScript do Firestore funciona no Expo Go ([D18](#d18)), e o Firebase dispensa desenvolver e hospedar um backend próprio. As Security Rules cobrem a autorização exigida pelos RNF03 e RNF10, e o Firebase Emulator Suite permite testar localmente. |
| **Alternativas descartadas** | Supabase (PostgreSQL gerenciado com Supabase Auth e Row Level Security), adotado em 29/10/2026 e substituído no dia seguinte; backend próprio em Django com API REST ([D18](#d18)). |
| **Requisitos afetados** | RNF03, RNF04, RNF10, RNF19, RNF20, RNF21, RNF24, RNF26, RNF30 (reescrito de “Expor API RESTful” para “Acessar o Firebase pelo SDK oficial”); RN08; casos de uso que citavam servidor ou API |
| **Comunicação** | Revisada pela equipe no PR #34; os RNFs foram ajustados em 31/10/2026. Sem registro de comunicação à cliente. |

### D20 — Arquitetura local-first com suporte offline-first e sincronização opcional { #d20 }

| Campo | Registro |
| :--- | :--- |
| **Data** | 05/11/2026 |
| **Origem** | Equipe, revisão da documentação da solução |
| **Decisão** | O UniCash adota uma arquitetura local-first com suporte aos princípios offline-first. O SQLite é o armazenamento principal e sustenta o cadastro, a edição, a exclusão, as consultas, os cálculos e os relatórios localmente. O Firebase é utilizado apenas de forma opcional, quando o usuário opta por uma conta e pela sincronização em nuvem. |
| **Motivo** | Essa definição representa melhor o funcionamento do produto: as funcionalidades principais não dependem de conta, internet ou Firebase, enquanto a sincronização em nuvem permanece como recurso adicional para uso em vários dispositivos e em grupos. |
| **Alternativas descartadas** | Tratar o Firebase como dependência obrigatória da aplicação; classificar o produto como exclusivamente offline-first ou exclusivamente local-only. |
| **Requisitos afetados** | RF59, RF61 a RF64, RNF26, RNF34 a RNF36, RN06, RN07; seção 2.4 da [Solução proposta](solucao.md) |
| **Comunicação** | Registrada na documentação pela equipe. Sem registro de comunicação à cliente. |

### D21 — Ajuste dos RNFs ao modelo local-first { #d21 }

| Campo | Registro |
| :--- | :--- |
| **Data** | 07/11/2026 |
| **Origem** | Revisão da lista de requisitos não funcionais ([issue #21](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/21)) |
| **Decisão** | Atualizar diretamente os requisitos afetados pela [D20](#d20), retirando a regra de precedência da RN06. A autenticação passa a valer na sincronização (RNF02), a proteção local fica no RNF39 e a criptografia, no RNF25. O RNF06 é fundido ao RNF35, que define a única condição para informar sucesso na gravação. Os backups do servidor passam a ter retenção de 30 dias, a recuperação dos dados no aparelho fica no RNF40 e o arredondamento, na RN21. Os títulos dos requisitos não citam tecnologias; quando necessárias, elas ficam na descrição. |
| **Motivo** | A regra de precedência mantinha declarações conflitantes no catálogo. Faltavam também as regras de arredondamento do RNF07, a distinção entre as cópias dos dados e a caracterização da carga dos ensaios. |
| **Alternativas descartadas** | Manter a regra de precedência da RN06. |
| **Requisitos afetados** | RF11, RF34, RF35, RF40 a RF43, RF59, RF63; RNF02, RNF04, RNF06, RNF07, RNF08, RNF09, RNF17, RNF18, RNF25, RNF30, RNF31, RNF35, RNF39, RNF40; RN04, RN06, RN09, RN21 |
| **Comunicação** | Proposta da equipe. Pendente de validação em pares e com a cliente; consta em Pontos para validação. |
### D23 — Retirada dos fluxos de importação e backup por arquivo do escopo { #d23 }

| Campo | Registro |
| :--- | :--- |
| **Data** | 10/11/2026 |
| **Origem** | Revisão do escopo e atualização do catálogo de requisitos pela equipe. |
| **Decisão** | Retirar do escopo atual os fluxos de importação de extratos, extração automática de comprovantes, anexação de comprovantes e backup e restauração por arquivo (Won't have now). |
| **Motivo** | O histórico da alteração registra a retirada dessas funcionalidades do escopo, mas não apresenta uma justificativa específica para a decisão. |
| **Alternativas descartadas** | Não há registro de alternativas descartadas no histórico consultado. |
| **Requisitos afetados** | RF21, RF47, RF48, RF49, RF50, RF60, RF63 e RF64; RN04, RN05 e RN06. |
| **Comunicação** | Registrada na documentação pela equipe. Não há registro, no histórico consultado, de validação ou comunicação à cliente. |

### D24 — Faixa percentual de 1% a 100% e proteção das categorias padrão { #d24 }

| Campo | Registro |
| :--- | :--- |
| **Data** | 20/11/2026 |
| **Origem** | Issues #71 e #72 (decisões da equipe). |
| **Decisão** | Limites percentuais de categorias padrão e próprias passam a usar a faixa de 1% a 100%, com até duas casas decimais. Dados legados são normalizados de forma idempotente: abaixo de 1% viram 1%, acima de 100% viram 100% e casas excedentes são arredondadas. Nas categorias padrão, o nome é imutável, os limites podem ser definidos, alterados ou removidos e a exclusão é proibida. Categorias próprias podem ter nome e limites alterados e podem ser excluídas, mantendo os lançamentos como “Sem categoria”. |
| **Motivo** | Remover a contradição entre RF66 e RN13 e substituir a faixa percentual provisória de 0,01%–100% pela faixa definitiva definida nas issues. |
| **Alternativas descartadas** | Manter a faixa provisória e permitir edição do nome de categorias padrão; ambas foram rejeitadas pelas decisões #71 e #72. |
| **Requisitos afetados** | RF66, RF67, RN13, RN14 |
| **Comunicação** | Decisões registradas nas issues #71 e #72. Não há novo registro de comunicação ou validação da cliente nesta etapa. |

### D25 — Preferências de notificação alinhadas ao protótipo do Perfil { #d25 }

| Campo | Registro |
| :--- | :--- |
| **Data** | 26/11/2026 |
| **Origem** | Comparação entre o UC14 e o protótipo de navegação "06 · Grupos de amigos e família · Perfil e configurações" (decisão da equipe). |
| **Decisão** | O protótipo passa a orientar a interface das preferências do RF58, com ajustes que preservam decisões anteriores. As preferências ficam em uma seção "Notificações" na tela de Perfil, sem tela própria. Aproximação (RF37) e ultrapassagem (RF38) passam a ser um único tipo, "limite", com os disparos de 80% e 100% da RN03; o rótulo do protótipo com 50%, 70%, 80% e 90% é corrigido. O tipo "conquistas" (RF46) é mantido, embora o protótipo não o mostre. Os dois tipos começam desativados, e a permissão de notificações do aparelho é solicitada na primeira vez que o usuário liga um tipo. "Lembrete diário de registro", "Aviso de mês sem movimentação" e "Prazos de metas" ficam fora do escopo por não terem requisito. "Atividade dos grupos" fica oculto enquanto o CP7 estiver fora do MVP. |
| **Motivo** | Eliminar as divergências entre o UC14 e o protótipo sem revogar os percentuais da RN03, sem criar requisitos sem validação e sem expor funções fora do MVP. Começar desativado evita pedir a permissão do aparelho antes de o usuário escolher um alerta. |
| **Alternativas descartadas** | Seguir o protótipo integralmente, o que revogaria os percentuais da RN03, removeria o controle do RF46 e exigiria novos requisitos; manter tela própria com três tipos, contrariando o protótipo. |
| **Requisitos afetados** | RF37, RF38, RF46, RF58; RN03 (sem alteração de conteúdo); UC05, UC13 e UC14. |
| **Comunicação** | Registrada na documentação pela equipe. Pendente de validação com a cliente. |
| **Validação (R10)** | A decisão original permanece registrada: os dois tipos começam desativados, e a permissão do aparelho é solicitada na primeira vez que o usuário liga um tipo. Na [R10](atas/posts/r10.md), Maria Vitória propôs ativar os avisos ao criar a primeira meta, com opção de desativação, e Leinad concordou. A ata registra a concordância conceitual, mas não define quais tipos seriam ativados, o comportamento quando o usuário já tiver desativado notificações, a relação com a permissão do sistema operacional, a persistência da escolha nem a sincronização das preferências. A implementação não foi localizada na versão analisada; a revisão permanece pendente de detalhamento e de declaração normativa. |

### D26 — Independência das operações de edição de e-mail e senha { #d26 }

| Campo | Registro |
| :--- | :--- |
| **Data** | 27/11/2026 |
| **Origem** | [Issue #110](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/110). |
| **Decisão** | Propõe-se tratar a alteração de e-mail e a alteração de senha como operações independentes. A falha de uma operação não deve reverter outra operação concluída anteriormente. O e-mail atual permanece válido até a confirmação do novo endereço. |
| **Motivo** | Eliminar a inconsistência entre o fluxo de edição do UC11 e a garantia de preservação dos dados em caso de falhas parciais. |
| **Alternativas consideradas** | Manter uma operação conjunta de edição, exigindo mecanismos adicionais de consistência e tratamento de falhas parciais. |
| **Requisitos afetados** | RF04 e RNF14; UC11. |
| **Comunicação** | Proposta registrada na documentação. Pendente de alinhamento com a equipe responsável pelo UC11 e de validação com a cliente. |
### D27 — Abrangência e sincronização das preferências de notificações { #d27 }

| Campo | Registro |
| :--- | :--- |
| **Data** | 27/11/2026 |
| **Origem** | [Issue #114](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/114). |
| **Decisão** | Propõe-se distinguir as preferências do aplicativo das permissões do sistema operacional. Os tipos limite e conquistas permanecem inicialmente desativados, conforme a D25. As notificações desses tipos dependem da preferência ativada e da permissão do aparelho. O alerta interno de saldo negativo permanece ativo, conforme a RN18, até validação da possibilidade de desativá-lo. As preferências do aplicativo integram os dados sincronizados e restaurados da conta, enquanto as permissões do sistema operacional permanecem específicas de cada aparelho. |
| **Motivo** | Eliminar ambiguidades sobre o comportamento inicial, a emissão de alertas, as permissões do aparelho e a recuperação das preferências em caso de restauração dos dados. |
| **Alternativas consideradas** | Manter as preferências exclusivamente no aparelho; permitir a desativação do alerta de saldo negativo; utilizar avisos internos também para os tipos limite e conquistas. |
| **Requisitos afetados** | RF37, RF38, RF46, RF58, RF62; RN18; UC04, UC05, UC13, UC14 e UC16. |
| **Comunicação** | Proposta registrada na documentação. Pendente de alinhamento com a equipe responsável pelos casos de uso afetados e de validação com a cliente. |
| **Validação (R10)** | Na [R10](atas/posts/r10.md), as participantes confirmaram que o alerta de saldo negativo fica sempre ligado, sem opção de desativação. A mesma reunião registrou a proposta de ativar avisos na criação da primeira meta (D25), sem definir a relação com o estado inicial desativado, a permissão do aparelho, a persistência ou a sincronização. Os demais pontos desta proposta continuam pendentes. |

### D28 — Selos e pontuação do UC13 { #d28 }

| Campo | Registro |
| --- | --- |
| **Status** | Proposta da equipe. O aceite das clientes sobre os dois critérios de selo e os 100 pontos por meta está pendente de confirmação na R07 ou em registro complementar. |
| **Selo “No verde em \<mês>”** | Conceder um selo por mês encerrado em que as receitas superem as despesas, usando os mesmos totais do Resumo. Saldo zero fica fora do critério. A data da conquista é o último dia do mês. |
| **Selo “Primeira meta concluída”** | Conceder um único selo enquanto houver pelo menos uma meta de investimento no estado `alcancada` no UC12. Retirar o selo quando nenhuma meta continuar alcançada. |
| **Pontuação** | Conceder 100 pontos por ID de meta de investimento no estado `alcancada`, mesmo que a data da conclusão seja indeterminável. Metas de gasto ficam fora da pontuação. Retirar os pontos correspondentes se a meta for excluída ou perder esse estado. |
| **Data e reconquista** | Usar a data comprovada pelos dados de origem. Se ela for indeterminável, exibir o selo sem data. Preservar o histórico quando o selo for retirado. Na reconquista, usar a data mais antiga registrada e manter o alerta restrito ao primeiro desbloqueio. |
| **Sincronização** | Cada aparelho calcula os selos válidos e a pontuação localmente. Quando habilitada, a sincronização inclui o histórico de desbloqueio, preserva a data conhecida mais antiga para cada selo e mantém o registro de que ele já foi desbloqueado, inclusive sem data. A perda de um selo ou de pontos é refletida após sincronizar a alteração de origem e recalcular. |
| **Requisitos afetados** | RF44, RF45, RF46, RF62 e RN07. Casos de uso relacionados: UC12, UC13 e UC16. |
| **Validação (R10)** | Na [R10](atas/posts/r10.md), as participantes preferiram recompensas simbólicas, e a representante dos estudantes sugeriu usar os pontos como progresso para níveis de bronze, prata e ouro, apresentados como estrelas, sem expectativa de troca por prêmios. A forma final de apresentar as conquistas e os critérios de cada nível ficaram para definição. |

#### Complemento da D28 - Issue #107

**Data:** 30/11/2026.

**Estado:** detalhamento da proposta existente,
sem novo aceite registrado.

- O selo No verde representa o resultado positivo
  de um mes encerrado, identificado por ano e mes.
- O selo Primeira meta concluida representa a
  existencia atual de pelo menos uma meta de
  investimento alcancada.
- Cada meta de investimento alcancada contribui
  com 100 pontos, independentemente do prazo
  ou da disponibilidade da data de conclusao.
- Metas de gasto nao contribuem para a pontuacao.
- Selos validos e pontos sao recalculados apos
  alteracoes ou exclusoes dos dados de origem.
- O historico de desbloqueio permanece preservado
  e a reconquista nao gera novo alerta.

**Alternativa nao adotada na proposta:** manter
pontos e selos validos permanentemente, mesmo
quando os dados que fundamentaram a conquista
forem corrigidos ou excluidos.

**Justificativa:** manter coerencia entre as
conquistas apresentadas e os dados financeiros,
preservando o historico do desbloqueio anterior.

**Validacao necessaria:** confirmar os dois marcos,
os criterios de concessao, os 100 pontos por meta,
a ausencia de pontos para metas de gasto e a
retirada e reconquista de selos.

Registrar data, participantes, versao apresentada,
feedback e aceite ou ajustes solicitados.

**Verificacao:** criterios CA107-01 a CA107-22
documentados no UC13. A execucao no aplicativo
e a validacao com as partes interessadas
permanecem pendentes.

**Origem:** [Issue #107](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/107).

### D29 — Limpeza local e exclusão de conta no plano Spark { #d29 }

| Campo | Registro |
| :--- | :--- |
| **Data** | 27/11/2026 |
| **Origem** | Ajustes do fluxo C e do FA01 em resposta à revisão da implementação do UC11. |
| **Decisão** | Sem conta, a pessoa pode apagar a base local depois de confirmar, inclusive offline. Com conta, a solicitação exige conexão e senha atual. O app limpa a base da conta após o recebimento do pedido no servidor. A remoção remota é processada diariamente pelo GitHub Actions, no plano Spark. O prazo máximo no Firestore é de 30 dias após a confirmação, e os dados devem sair dos backups em até 60 dias. |
| **Motivo** | Permitir a limpeza dos dados locais sem exigir conta e garantir que o pedido remoto seja recebido antes do encerramento da sessão. |
| **Alternativas descartadas** | Enfileirar no aparelho, para envio posterior, um pedido de exclusão de conta feito offline. |
| **Requisitos afetados** | UC11, RF05, RN04, RN06 e RNF34. Relacionado ao RNF17. |
| **Comunicação** | Proposta registrada para revisão. O ZIP não contém registro de aceite da equipe ou da cliente para esta alteração. |

### D30 — Resultado do mês, saldo anterior, saldo acumulado e saldo inicial { #d30 }

| Campo | Registro |
| :--- | :--- |
| **Data** | 30/11/2026 |
| **Origem** | [Issue #103](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/103). Proposta da equipe. |
| **Decisão** | Propõe-se distinguir três valores. O **resultado do mês** é o total de receitas do mês menos o total de despesas do mês e não depende do saldo inicial. O **saldo anterior** é o saldo acumulado no fim do mês anterior ao mês apresentado; no mês de referência do saldo inicial, é o próprio saldo inicial. O **saldo acumulado** é o saldo anterior somado ao resultado do mês. Sem saldo inicial, o saldo anterior soma os resultados de todos os meses anteriores que possuem lançamentos; sem lançamentos anteriores, o sistema informa que não há dados de saldo anterior, e o saldo acumulado corresponde ao resultado do mês. Com saldo inicial, os meses anteriores ao mês de referência não apresentam saldo anterior nem saldo acumulado, e os lançamentos desses meses entram apenas no resultado de cada mês. O indicador de cores (RN17) e o alerta de saldo negativo (RN18) permanecem baseados no resultado do mês. A alteração do valor ou do mês de referência do saldo inicial recalcula o saldo anterior e o saldo acumulado a partir do mais antigo entre o mês de referência anterior e o novo, sem alterar o resultado de nenhum mês, o indicador nem os alertas já emitidos. |
| **Motivo** | O UC04 tratava como saldo do mês apenas a diferença entre receitas e despesas, enquanto o UC08 apresentava o saldo inicial como ponto de partida do cálculo, com efeito nos meses seguintes. Na implementação, o saldo anterior é o resultado do mês anterior, exceto no mês de referência, em que passa a ser o saldo informado. Com isso, o mesmo valor apresenta ora um resultado mensal, ora um saldo existente, e o nome "saldo mensal" pode ser interpretado como o dinheiro total disponível. |
| **Alternativas descartadas** | Manter o comportamento implementado e apenas descrevê-lo, preservando a mistura entre resultado e saldo; apresentar somente o resultado do mês e o do mês anterior, retirando o saldo inicial do cálculo; basear o alerta de saldo negativo no saldo acumulado, que deixaria de avisar sobre o mês em que as despesas superam as receitas. |
| **Requisitos afetados** | RF34, RF35, RN15, RN16, RN17 e RN18; UC03, UC04, UC08, UC13 e UC15. |
| **Situação da implementação** | O aplicativo apresenta o resultado do mês com o rótulo "Saldo do mês", calcula o saldo anterior como o resultado do mês anterior, exceto no mês de referência, e não apresenta o saldo acumulado. Nos meses anteriores ao mês de referência, apresenta resultado igual a zero, mesmo quando há lançamentos. O alerta de saldo negativo já usa o resultado do mês. A adequação do aplicativo depende da validação desta proposta. |
| **Comunicação** | Validada na [R10](atas/posts/r10.md): as participantes consideraram claros os nomes "Resultado do mês", "Saldo anterior" e "Saldo acumulado" e confirmaram que o alerta de saldo negativo considera só o resultado do mês e fica sempre ligado. |

### D31 — Limites, indicadores de consumo e alertas de limite { #d31 }

| Campo | Registro |
| :--- | :--- |
| **Data** | 30/11/2026 |
| **Origem** | [Issue #113](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/113). Proposta da equipe. |
| **Decisão** | Propõe-se: (1) **mês sem receitas:** um limite percentual tem limite efetivo igual a zero; o consumo não é calculado, o indicador informa "Limite indisponível" e nenhum alerta é emitido; quando houver receita no mês, o consumo é recalculado e os alertas são avaliados. (2) **Fronteiras:** o consumo é o gasto dividido pelo limite efetivo, comparado sem arredondamento; as faixas da RN02 são abaixo de 50%, de 50% até abaixo de 80%, de 80% a 90% inclusive e acima de 90%; o alerta de aproximação ocorre com consumo igual ou maior que 80% e o de ultrapassagem com consumo maior que 100%; consumo de exatamente 100% caracteriza limite atingido, conta como aproximação e não como ultrapassagem. (3) **Reemissão (revista após a R10):** um novo alerta é emitido a cada nova travessia de limiar, inclusive no mesmo mês: a aproximação, sempre que o consumo passa de abaixo de 80% para 80% ou mais; a ultrapassagem, sempre que passa de até 100% para acima de 100%; enquanto o consumo apenas permanece na faixa, não há novo alerta; depois de uma ultrapassagem, o retorno à faixa de 80% a 100% não é uma travessia de aproximação e não gera alerta; uma alteração de despesa, de receita (no limite percentual) ou de limite pode provocar a travessia; um alerta registrado e ainda não apresentado é revalidado antes da apresentação e descartado se o consumo atual não estiver mais na faixa. (4) **Limites e metas de gasto:** o limite da categoria (RN14, UC06) e a meta de gasto (RF12, UC12), que vale para o total de despesas do mês ([D33](#d33)), são acompanhamentos independentes; cada um tem seu consumo e seus alertas, com as mesmas regras da RN03, e a mensagem identifica se o alerta se refere à categoria ou à meta. (5) **UC09:** o caso de uso cobre apenas o consumo dos limites de categoria (RF39); o progresso das metas de gasto é apresentado no UC12 (RF36). O nome do caso de uso é mantido. (6) **Compreensão sem depender de cores:** cada indicador apresenta o percentual de consumo, com uma casa decimal (RN21), e um texto por faixa ("Consumo baixo", "Atenção", "Próximo do limite" e "Acima de 90% do limite"), além de "Sem limite" e "Limite indisponível"; a cor complementa essas informações. |
| **Motivo** | O UC05 e o UC09 deixavam pendente o limite percentual em mês sem receitas, não diferenciavam atingir e ultrapassar 100% e não definiam a reemissão após alterações de despesa ou de limite. O UC09 incluía metas de gasto, embora o RF39 trate do consumo do limite da categoria. |
| **Alternativas descartadas** | Usar a renda do mês anterior ou um valor zero de consumo no mês sem receitas, o que apresentaria um consumo sem base no mês consultado; limitar cada tipo a um alerta por mês, regra da proposta inicial revista depois de as participantes aceitarem a repetição na R10; restringir os alertas às categorias, o que alteraria a RN03, o RF37 e o RF38 validados na [D22](#d22). |
| **Requisitos afetados** | RF37, RF38, RF39; RN02, RN03 e RN14; UC05, UC09 e UC12. |
| **Situação da implementação** | Para as categorias, o aplicativo já aplica os itens 1 e 2. No item 3, ele ainda emite cada tipo no máximo uma vez por mês para cada categoria, sem a repetição a cada nova travessia ([issue #157](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/157)). No item 6, os textos das faixas já são apresentados, mas o percentual aparece com até duas casas decimais, e não com uma. Os alertas de limite das metas de gasto (item 4) ainda não são emitidos; o UC12 apresenta apenas a situação da meta. |
| **Comunicação** | Proposta registrada na documentação. Pendente de validação com a cliente e as representantes. |
| **Validação (R10)** | Na [R10](atas/posts/r10.md), a representante dos estudantes considerou aceitável repetir os avisos no mês, o que levou à revisão do item 3, e as duas participantes concordaram que as metas de gasto também devem gerar alertas. O tratamento do mês sem receitas ficou pendente. A fronteira de 100%, a regra detalhada de travessia e os textos das faixas não foram tratados. |

### D32 — Datas das recorrências, edição de séries e lançamentos previstos { #d32 }

| Campo | Registro |
| :--- | :--- |
| **Data** | 30/11/2026 |
| **Origem** | [Issue #104](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/104). Proposta da equipe. |
| **Decisão** | Propõe-se: (1) **datas inexistentes:** as ocorrências são contadas sempre a partir da data de início da série; em recorrências mensais, quando o dia não existe no mês, a ocorrência cai no último dia do mês e volta ao dia original nos meses em que ele existe (31/01, 28/02, 31/03); em recorrências anuais, 29 de fevereiro cai em 28 de fevereiro nos anos não bissextos. (2) **Edição de série com ocorrências alteradas individualmente:** a alteração "só esta" muda apenas a ocorrência, que continua vinculada à série; a alteração de valor, título ou descrição com alcance "esta e as próximas" ou "todas" substitui esses dados em todas as ocorrências abrangidas, inclusive nas alteradas individualmente, preservando a data de cada uma; a alteração da data ou da repetição com esses alcances refaz a série no trecho abrangido, e as alterações e exclusões individuais anteriores nesse trecho não são preservadas. (3) **Lançamentos previstos:** o lançamento com data posterior à data atual é um lançamento previsto e passa a ser realizado na sua data; os previstos são contabilizados no mês da sua data, no resultado do mês, nos saldos, no consumo dos limites, nos alertas e no progresso das metas, e as listas e o resumo devem identificá-los como "Previsto". |
| **Motivo** | O UC01 e o UC02 não definiam as datas inexistentes em alguns meses, o efeito de editar uma série depois de alterações individuais nem o significado de um lançamento com data futura, que pode ser confundido com um valor efetivamente recebido ou gasto. |
| **Alternativas descartadas** | Pular a ocorrência nos meses sem o dia ou transferi-la para o primeiro dia do mês seguinte; usar o dia 28 como referência para todas as recorrências, alternativa discutida na R10 e descartada quando as participantes confirmaram o último dia do mês; preservar as alterações individuais ao editar a série, o que exigiria marcar cada ocorrência alterada e decidir conflitos campo a campo; tratar lançamentos futuros como registros comuns, sem identificação; deixar os previstos fora dos totais até a data, o que mudaria todos os cálculos já implementados. |
| **Requisitos afetados** | RF07, RF09, RF10, RF15, RF17, RF18 e RF43; RN12 e RN19; UC01, UC02, UC03, UC05, UC09 e UC12. |
| **Situação da implementação** | O aplicativo já aplica os itens 1 e 2 e já contabiliza os lançamentos com data futura no mês da sua data. Ainda não identifica os lançamentos previstos nas listas nem no resumo. |
| **Comunicação** | Proposta registrada na documentação. Pendente de validação com a cliente e as representantes, inclusive da apresentação dos lançamentos previstos. |
| **Validação (R10)** | Na [R10](atas/posts/r10.md), as participantes confirmaram que a ocorrência mensal de um dia inexistente cai no último dia do mês, descartando a alternativa do dia 28, e a cliente Leinad defendeu que os lançamentos futuros sejam identificados como previstos e já entrem na soma do mês. A recorrência anual em 29 de fevereiro e a edição de séries com ocorrências alteradas (item 2) não foram tratadas. |

### D33 — Cálculo, situações e conclusão das metas financeiras { #d33 }

| Campo | Registro |
| :--- | :--- |
| **Data** | 30/11/2026 |
| **Origem** | [Issue #106](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/106) e implementação do UC12 no [PR #120](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/120). Proposta da equipe. |
| **Decisão** | Propõe-se adotar as regras da [RN22](requisitos_funcionais.md#rn22-metas-financeiras). Em resumo: a meta de gasto é um limite mensal para o total de despesas, sem vínculo com categoria, e o valor realizado de cada mês é a soma de todas as despesas do mês, dentro da vigência (revisto após a R10); a meta de investimento usa como valor realizado o valor acumulado informado pelo usuário, que pode informar o novo total ou adicionar um valor guardado, sem relação com os lançamentos; a vigência começa na data de criação e vai até o prazo, inclusive; o progresso é o valor realizado dividido pelo valor alvo; as situações são "Dentro do limite", "Próximo do limite", "Limite atingido" e "Limite ultrapassado" para metas de gasto, "Em andamento" e "Alcançada" para metas de investimento, e "Progresso indisponível" quando faltam dados para o cálculo; a situação do prazo é independente do progresso; somente a meta de investimento tem conclusão, que corresponde à situação "Alcançada"; a meta de gasto é acompanhada mês a mês e fica encerrada após o prazo; o tipo não pode ser alterado; as alterações e a exclusão recalculam progresso, situação, alertas de limite e pontuação na mesma operação. |
| **Motivo** | O UC12 não definia os lançamentos que compõem o valor realizado, o vínculo da meta de gasto com categorias, o período de referência, as situações, a conclusão, o tratamento de metas vencidas ou ultrapassadas nem os efeitos de alteração e exclusão. A implementação do PR #120 adotou essas regras como proposta técnica, sem registro de decisão. |
| **Alternativas descartadas** | Meta de gasto vinculada a exatamente uma categoria, regra da proposta inicial revista depois de as participantes preferirem uma meta ampla na R10; meta de gasto sobre várias categorias escolhidas; meta de investimento calculada pelas despesas da categoria "Reserva financeira", que misturaria o valor guardado com o valor gasto; ratear o valor alvo nos meses parciais; permitir a alteração do tipo, que mudaria o significado do valor realizado e da pontuação; atribuir conclusão à meta de gasto, cujo valor é um limite que pode ser respeitado ou ultrapassado a cada mês. |
| **Requisitos afetados** | RF12, RF13, RF14, RF20, RF36, RF37, RF38, RF44 e RF45; RN03, RN14 e RN22; UC03, UC05, UC12 e UC13. |
| **Situação da implementação** | O aplicativo aplica a RN22 com a regra da proposta inicial: a meta de gasto exige uma categoria e soma só as despesas dela ([issue #158](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/158)). O registro do valor guardado já aceita as duas formas, pelo [PR #138](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/138). Os alertas de limite das metas de gasto ainda não são emitidos ([D31](#d31)). |
| **Comunicação** | Proposta registrada na documentação. Pendente de validação com a cliente e as representantes. |
| **Validação (R10)** | Na [R10](atas/posts/r10.md), a cliente Leinad preferiu uma meta de gasto ampla, e as participantes confirmaram que ela vale para o total de despesas do mês, o que levou à revisão da regra. As duas formas de registrar o valor guardado nas metas de investimento também foram confirmadas. As situações do progresso e do prazo e a ausência de conclusão nas metas de gasto não foram tratadas. |

### D34 — E-mail na conta opcional, política de senha e validade das ligações { #d34 }

| Campo | Registro |
| :--- | :--- |
| **Data** | 30/11/2026 |
| **Origem** | [Issue #108](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/108) e implementação do UC10. Proposta da equipe. |
| **Decisão** | Propõe-se substituir parcialmente a [D12](#d12): o uso do aplicativo continua sem cadastro e sem nenhum dado pessoal, mas a criação da conta opcional, usada para sincronizar e restaurar os dados, passa a exigir e-mail e senha. O CPF continua fora do cadastro. As demais regras estão na [RN23](requisitos_funcionais.md#rn23-conta-senha-e-confirmacao-de-e-mail): política de senha com no mínimo 8 caracteres, letra maiúscula, letra minúscula e caractere especial; início da sessão somente após a confirmação do e-mail; ligações de confirmação e de redefinição de senha temporárias, com prazo definido pelo serviço de autenticação, no lugar do prazo fixo de 5 minutos; tratamento da falha parcial na criação da conta; e preservação dos dados locais quando o usuário recusa o envio ou encerra a sessão, conforme a RN06. |
| **Motivo** | A D12 foi registrada antes da arquitetura local-first ([D20](#d20)), quando o cadastro era a porta de entrada do aplicativo. Com o uso sem conta, o cadastro passou a servir apenas à sincronização e à restauração, que exigem um identificador próprio da pessoa e um canal verificado para recuperar a senha (RF31). Na implementação do UC10, não foi encontrada forma de configurar o prazo de 5 minutos nas ligações enviadas pelo Firebase Authentication ([D19](#d19)), e o aplicativo informa apenas que a ligação tem prazo de validade. |
| **Alternativas descartadas** | Nome de usuário e senha, sem canal para recuperar a senha; telefone, que também é dado pessoal e exigiria envio de SMS; conta anônima, que não permite restaurar os dados em outro aparelho; serviço próprio para impor 5 minutos às ligações, sem previsão no plano gratuito do Firebase. |
| **Requisitos afetados** | RF01, RF31 e RNF32; RN06 e RN23; D12; UC10 e UC11. |
| **Situação da implementação** | O aplicativo já aplica as regras propostas: cadastro com e-mail e senha, política de senha, sessão somente após a confirmação, ligações com prazo de validade sem duração informada e retomada da conta não confirmada após falha parcial. |
| **Comunicação** | Proposta registrada na documentação. Como a D12 foi definida com as representantes na [R07](atas/posts/r07.md), a substituição depende da validação da cliente e das representantes, com o registro da justificativa. |
| **Validação (R10)** | Na [R10](atas/posts/r10.md), a equipe demonstrou a criação de uma conta com verificação por e-mail e a recuperação de senha, mas a ata não registra concordância das participantes sobre exigir o e-mail na conta opcional. A substituição parcial da D12 continua pendente de confirmação. |

### D35 — Estados, mensagens e comunicação da exclusão de conta { #d35 }

| Campo | Registro |
| :--- | :--- |
| **Data** | 30/11/2026 |
| **Origem** | [Issue #109](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/109). Complementa a proposta [D29](#d29). Proposta da equipe. |
| **Decisão** | Propõe-se distinguir a limpeza local do modo sem conta e os estados do pedido de exclusão de conta: **solicitação não enviada** (sem conexão, senha atual incorreta ou falha antes da confirmação do servidor; nenhum pedido é criado e a sessão e os dados são preservados); **recebida** (o servidor confirmou o pedido e bloqueou novas gravações do UID; a sessão é encerrada e a base da conta é apagada no aparelho, ou tem a limpeza retomada ao reabrir o aplicativo); **em processamento** (pedido reservado pela fila diária; uma reserva expirada volta a ser elegível); **concluída** (dados e subcoleções removidos do Cloud Firestore e cadastro excluído do Firebase Authentication); e **atrasada** (prazo da RN04 excedido sem conclusão; a fila continua tentando e sinaliza o atraso à equipe). Cada estado apresentado ao usuário tem uma mensagem própria, registrada no UC11. O usuário é informado no momento do recebimento, com os prazos da RN04, e não recebe aviso individual da conclusão, porque a sessão já foi encerrada e o aplicativo não tem canal para essa comunicação. Enquanto o pedido estiver recebido, em processamento ou atrasado, a tentativa de entrar na conta informa que há uma exclusão em andamento e não inicia a sessão; depois da conclusão, a entrada é recusada como conta inexistente, e o e-mail pode ser usado em uma nova conta. A confirmação de identidade continua sendo a reautenticação com a senha atual, conforme a D29. |
| **Motivo** | O UC11 já definia o registro do pedido com conexão e a limpeza local após o recebimento, mas não diferenciava os estados da exclusão, não definia as mensagens de cada estado nem a forma de o usuário saber da conclusão ou da falha. |
| **Alternativas descartadas** | Avisar a conclusão por e-mail, que exigiria um serviço de envio fora do plano gratuito do Firebase; permitir a entrada na conta durante o processamento, o que deixaria o usuário usar uma conta cujas gravações estão bloqueadas; apresentar a exclusão como concluída no recebimento do pedido. |
| **Requisitos afetados** | RF05, RN04, RNF32; UC10 e UC11. |
| **Situação da implementação** | A exclusão de conta, a limpeza local do modo sem conta e o bloqueio da entrada durante a exclusão foram implementados no [PR #137](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/137), integrado à branch de desenvolvimento em 30/11/2026 e à `main` pelo PR #154, com as mensagens desta proposta. O código está presente na tag `v1.0.0` e na `main`. A [#142](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/142) registra, conforme relato da equipe, a publicação das Security Rules e a validação da sincronização real nos UC01, UC02, UC06, UC08, UC12 e UC16; esse alcance não inclui a fila de exclusão. As sete execuções agendadas do workflow "Processar exclusões de conta", entre 02/12 e 08/12/2026, falharam na etapa "Autenticar no Google Cloud"; a execução mais recente registra `invalid_target`. Não há execução bem-sucedida que comprove a remoção remota. |
| **Comunicação** | Proposta registrada na documentação. Pendente de validação com a cliente e as representantes, inclusive dos textos das mensagens e da ausência de aviso individual da conclusão. |
| **Validação (R10)** | Na [R10](atas/posts/r10.md), a cliente Leinad concordou com o prazo de até 30 dias para a remoção dos dados do servidor depois da solicitação. Os estados, as mensagens e a ausência de aviso individual da conclusão não foram tratados e continuam pendentes. |

### D36 — Estados, resultados e mensagens da sincronização { #d36 }

| Campo | Registro |
| :--- | :--- |
| **Data** | 30/11/2026 |
| **Origem** | [Issue #112](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/112) e implementação do UC16 no [PR #121](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/121). Proposta da equipe. |
| **Decisão** | Propõe-se manter os quatro estados do RF62 (sincronizado, pendente, sem conexão e erro) e duas indicações complementares: "Sincronizando…", durante um envio, e "Sincronização inativa", sem conta ou sem sessão. O estado "Sincronizado" exige sessão válida, nenhuma alteração pendente, nenhum registro com erro e ao menos uma sincronização completa. A **última sincronização** registra a data e a hora em que um envio terminou sem alterações pendentes nem registros com erro; um envio concluído com registros recusados ou com alterações feitas durante o envio não atualiza essa data e mantém o estado "Erro" ou "Pendente", com o número de pendências. A sessão expirada mantém o estado "Pendente" e apresenta a mensagem para entrar novamente. Para um registro recusado, o usuário pode tentar de novo ou corrigi-lo pela tela do próprio registro, o que gera uma nova alteração pendente; o descarte da alteração local não é oferecido. As novas tentativas automáticas ocorrem ao entrar na conta, ao voltar o aplicativo para o primeiro plano, ao restabelecer a conexão e, depois de uma falha, a cada 30 segundos com o aplicativo aberto, sempre sem duplicar registros já aceitos. Na restauração em um aparelho que já tem dados locais, os dados do modo sem conta permanecem separados e só entram na conta por adoção autorizada (RN06); se a base da mesma conta já existir no aparelho, os dados recebidos são combinados com os locais pela RN07, sem duplicar registros; as bases de outras contas não são alteradas. As mensagens de cada estado e exceção estão registradas no UC16. |
| **Motivo** | O UC16 previa a mensagem "Tudo sincronizado" ao fim do envio, mas também previa registros recusados e alterações feitas durante o envio, que podem continuar pendentes. Faltavam a diferença entre envio concluído e ausência de pendências, o resultado parcial, as ações sobre registros com erro, as novas tentativas e a restauração em aparelho com dados locais. |
| **Alternativas descartadas** | Atualizar a data da última sincronização a cada envio, mesmo com pendências, o que a tornaria indistinguível de uma sincronização completa; incluir "sincronizando", "sessão expirada" e "inativa" como novos estados do RF62; permitir descartar a alteração recusada, com risco de perda de dados; mesclar automaticamente os dados do modo sem conta com a conta restaurada, sem autorização. |
| **Requisitos afetados** | RF59, RF61 e RF62; RN06 e RN07; UC10, UC14 e UC16. |
| **Situação da implementação** | O aplicativo já aplica os estados, a regra da última sincronização, as mensagens, a ação "Tentar de novo" e as novas tentativas automáticas. Sem conta, apresenta o estado "Pendente" junto com a mensagem de sincronização inativa; a proposta é apresentar apenas a indicação "Sincronização inativa". |
| **Comunicação** | Proposta registrada na documentação. Pendente de validação com a cliente e as representantes, inclusive dos textos das mensagens. |

## Conciliação com a implementação do MVP (issue #162) { #conciliacao-mvp-162 }

A conciliação usa a tag `v1.0.0` (`694a995f617743070934523aef69ca61cea1db82`) e a `main` (`ea651c658495ae9b84f6af53fd7f3d1486f66b91`). O diretório `mobile/` é idêntico nas duas versões. A matriz funcional completa está em [Requisitos funcionais](requisitos_funcionais.md#conciliacao-mvp-162).

| Decisão | Situação na versão analisada | Evidência ou pendência |
| --- | --- | --- |
| [D25](#d25) e [D27](#d27) | Implementadas parcialmente. As preferências começam desativadas e as conquistas respeitam a escolha; o UC05 usa configuração própria. A revisão da R10 sobre ativar avisos na primeira meta não foi detalhada nem localizada no código. A sincronização e a restauração das preferências não estão comprovadas. | `notificacoes/preferencias.ts`, `notificacoes/padroes.ts`, `conquistas/emissao.ts` e `alertas/service.ts`; [#147](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/147). |
| [D28](#d28) | Implementada como protótipo: selos, 100 pontos e níveis simbólicos. Os critérios dos níveis e o aceite das clientes continuam pendentes. | `conquistas/avaliacao.ts`, `conquistas/emissao.ts` e `components/conquistas/CartaoPontos.tsx`; [#149](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/149). |
| [D29](#d29) e [D35](#d35) | Implementadas no código local e nos testes. A #142 relata a publicação das Rules e a sincronização real, mas não cobre a fila de exclusão; a remoção remota não foi comprovada. O workflow falhou em todas as execuções registradas. | `conta/remocao.ts`, `firestore.rules`, `scripts/remocao-conta/processar.mjs` e workflow; [#142](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/142) e [#151](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/151). |
| [D30](#d30) | Não implementada integralmente. O produto exibe resultado e saldo anterior, mas não o saldo acumulado, e usa o rótulo "Saldo do mês". | `saldo/calculo.ts`, `saldo/service.ts` e `components/saldo/PainelSaldo.tsx`; [#143](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/143). |
| [D31](#d31) | Implementada parcialmente. Categorias seguem 80% e 100%; metas de gasto não geram alertas; a repetição por nova travessia não existe; o percentual do indicador usa até duas casas. A R10 confirmou a repetição e as metas, mas não homologou integralmente o restante. | `alertas/service.ts`, `alertas/notificacoes.ts` e `components/consumo/IndicadoresConsumo.tsx`; [#146](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/146), [#157](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/157) e [#145](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/145). |
| [D32](#d32) | Implementada parcialmente. Datas e edição de séries seguem a proposta; os lançamentos futuros entram nos totais, mas não são identificados como "Previsto". | `resumo/service.ts` e telas de lançamentos; [#140](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/140). |
| [D33](#d33) | Implementada com divergência. A meta de gasto exige categoria e soma apenas as despesas dela; a meta ampla confirmada na R10 não foi implementada. O valor guardado aceita total ou aporte. | `metas/calculadoras.ts`, `metas/validation.ts` e `metas/service.ts`; [#158](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/158). |
| [D34](#d34) | Implementada conforme a proposta, sem aceite formal registrado. A R10 demonstrou o fluxo, mas não registrou concordância sobre exigir e-mail. | `conta/auth.firebase.ts` e `conta/validation.ts`; validação pendente. |
| [D36](#d36) | Implementada parcialmente. Os estados e as mensagens existem; sem conta, a tela ainda apresenta "Pendente" junto com "Sincronização inativa". | `sincronizacao/service.ts`; [#152](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/152). |

A [#142](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/142) registra a publicação das Security Rules e a validação do envio, da restauração e da convergência entre dois aparelhos nos UC01, UC02, UC06, UC08, UC12 e UC16. O registro não abrange a sincronização das preferências de notificação, o isolamento entre contas, a solicitação de exclusão nem o processamento remoto da exclusão. A publicação das regras e os testes de sincronização não substituem a execução bem-sucedida do workflow de exclusão.

A preferência pelo calendário no UC03 foi manifestada por Leinad na R10; a transcrição não registra escolha de Maria Vitória. O calendário está implementado em `components/resumo/CalendarioReceitas.tsx`, mas a validação com as duas participantes permanece incompleta ([#144](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/144)). A D30 trata de saldos e não deve ser usada como origem dessa preferência.

## Pendências do registro

- **D36:** validar com a cliente e as representantes os estados, a regra da última sincronização e as mensagens; deixar de apresentar o estado "Pendente" quando não houver conta ou sessão.
- **D35:** o prazo de 30 dias foi aceito na R10; validar os estados, as mensagens e a ausência de aviso individual da conclusão; registrar a publicação das regras e a primeira execução da fila de remoção.
- **D34:** validar com a cliente e as representantes a exigência de e-mail na conta opcional, que substitui parcialmente a D12; confirmar a política de senha e a validade das ligações sem prazo fixo.
- **D33:** validar as situações do progresso e do prazo e a ausência de conclusão nas metas de gasto; implementar a meta de gasto sobre o total de despesas ([issue #158](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/158)).
- **D32:** validar a recorrência anual em 29 de fevereiro e a edição de séries com ocorrências alteradas; implementar a identificação "Previsto" nas listas e no resumo (issue #140).
- **D31:** validar com a cliente e as representantes o tratamento do mês sem receitas, a fronteira de 100%, a regra de travessia e os textos das faixas; implementar a repetição a cada nova travessia ([issue #157](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/157)) e os alertas de limite das metas de gasto.
- **D30:** adequar o aplicativo e os testes do UC04 e do UC08 ao saldo acumulado e aos novos nomes ([issue #143](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/143)).

- **D29:** validar a exigência de conexão para excluir uma conta, confirmar a execução da fila no ambiente-alvo e registrar a política e a evidência de expiração dos backups. A publicação das regras foi registrada na #142; a fila de exclusão continua sem execução bem-sucedida.

- **D28:** definir a forma de apresentar as conquistas com os níveis de bronze, prata e ouro sugeridos na R10 e os critérios de cada nível; confirmar com as clientes os dois critérios de selo e os 100 pontos por meta de investimento alcançada. Vincular a evidência de aceite antes de encerrar a pendência do DoR do UC13.

- Registrar o motivo da escolha da paleta na [D17](#d17);
- Comunicar à cliente as decisões de arquitetura [D18](#d18) e [D19](#d19) e registrar a comunicação em ata;
- Validar com a cliente as decisões propostas [D15](#d15), [D16](#d16) e [D21](#d21);
- Validar com a cliente a [D25](#d25), que alinha o RF58 ao protótipo.
- Validar a proposta [D26](#d26) com a equipe responsável pelo UC11 e com a cliente.
- Validar a proposta [D27](#d27) com a equipe e com a cliente, incluindo a abrangência dos alertas e a restauração das preferências. O alerta de saldo negativo fica sempre ligado, conforme a R10.
## Histórico de versões

| Versão | Data | Descrição | Autor |
|---|---|---|---|
| 1.0 | 03/11/2026 | Cria o Registro de decisões com as decisões D01 a D19 | Bruno Duarte |
| 1.1 | 05/11/2026 | Registra a decisão D20 sobre a arquitetura local-first com suporte offline-first | Equipe UniCash |
| 1.2 | 07/11/2026 | Registra a decisão D21 sobre o ajuste dos RNFs ao modelo local-first (issue #21) | Dante Scarpati |
| 1.3 | 10/11/2026 | Registra a decisão D23 sobre a retirada dos fluxos de importação, comprovantes e backup por arquivo | Equipe UniCash |
| 1.4 | 20/11/2026 | Registra a decisão D24 sobre a faixa percentual definitiva e a proteção das categorias padrão | Equipe UniCash |
| 1.5 | 26/11/2026 | Registra a decisão D25 sobre as preferências de notificação alinhadas ao protótipo | Bruno Duarte |
| 1.6 | 27/11/2026 | Registra a proposta D26 sobre operações independentes de edição do perfil (issue #110) | Evellyn Rocha |
| 1.7 | 27/11/2026 | Registra a proposta D27 sobre abrangência e sincronização das preferências de notificações (issue #114) | Evellyn Rocha |
| 1.8 | 27/11/2026 | Registra a D29 sobre limpeza de dados locais e exclusão de conta no plano Spark | Equipe UniCash |
| 1.9 | 30/11/2026 | Registra a proposta D30 sobre resultado do mês, saldo anterior, saldo acumulado e saldo inicial (issue #103) | Dante Scarpati |
| 1.10 | 30/11/2026 | Registra a proposta D31 sobre limites, indicadores de consumo e alertas de limite (issue #113) | Dante Scarpati |
| 1.11 | 30/11/2026 | Registra a proposta D32 sobre datas das recorrências, edição de séries e lançamentos previstos (issue #104) | Dante Scarpati |
| 1.12 | 30/11/2026 | Registra a proposta D33 sobre cálculo, situações e conclusão das metas financeiras (issue #106) | Dante Scarpati |
| 1.13 | 30/11/2026 | Registra a proposta D34 sobre e-mail na conta opcional, política de senha e validade das ligações, com substituição parcial da D12 (issue #108) | Dante Scarpati |
| 1.14 | 30/11/2026 | Registra a proposta D35 sobre estados, mensagens e comunicação da exclusão de conta (issue #109) | Dante Scarpati |
| 1.15 | 30/11/2026 | Registra a proposta D36 sobre estados, resultados e mensagens da sincronização (issue #112) | Dante Scarpati |
| 1.16 | 30/11/2026 | Corrige a situação da D24 para Proposta, porque a faixa de 1% a 100% foi decidida pela equipe e a homologação da cliente está pendente (issue #87) | Dante Scarpati |
| 1.17 | 30/11/2026 | Complementa D28 com criterios de validade, historico e validacao pendente (issue #107) | Evellyn Rocha |
| 1.18 | 01/12/2026 | Registra na D35 a implementação pelo PR #137 e a concordância com o prazo de 30 dias na R10 (issue #109) | Dante Scarpati |
| 1.19 | 01/12/2026 | Registra a validação da D30 na R10 e a confirmação do alerta de saldo negativo sempre ligado na D27 (issue #103) | Dante Scarpati |
| 1.20 | 01/12/2026 | Revisa a reemissão da D31 para nova travessia e registra as confirmações da R10 (issue #113) | Dante Scarpati |
| 1.21 | 01/12/2026 | Registra na D32 as confirmações da R10 sobre o último dia do mês e os lançamentos previstos (issue #104) | Dante Scarpati |
| 1.22 | 01/12/2026 | Revisa a D33 para a meta de gasto sobre o total de despesas e as duas formas de registrar o valor guardado, conforme a R10, e ajusta o item 4 da D31 (issue #106) | Dante Scarpati |
| 1.23 | 01/12/2026 | Registra na D28 a preferência por níveis de bronze, prata e ouro e na D34 a demonstração sem concordância sobre o e-mail, conforme a R10 (issues #106 e #108) | Dante Scarpati |
| 1.24 | 08/12/2026 | Registra a ativação de notificações na primeira meta na D25, atualiza a situação da D35 com as execuções do workflow e inclui a conciliação das decisões D25 a D36 com a tag v1.0.0 e a main (issue #162) | Leonardo Ramiro Alves de Oliveira |
