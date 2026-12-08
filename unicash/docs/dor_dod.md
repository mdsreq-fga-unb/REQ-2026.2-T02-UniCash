# Definition of Ready e Definition of Done

Este documento define os critérios de entrada e de saída dos casos de uso e itens do Backlog do Produto do UniCash. Os critérios apoiam o refinamento, o fluxo de trabalho no Kanban e a validação das entregas nos timeboxes.

Os registros que comprovam a aplicação do DoR estão organizados em
[Evidências da Definition of Ready](evidencias_dor.md), separadamente dos
critérios desta página.

Os registros que comprovam a aplicação do DoD estão organizados em
[Evidências da Definition of Done](evidencias_dod.md), separadamente dos
critérios desta página.

## DoR (Definition of Ready) — Filtro de Entrada

Para que um caso de uso seja movido para **Pronto para Desenvolvimento**, todos os itens abaixo devem estar marcados durante o refinamento.

### Dimensão de Clareza

- [ ] O ator e o objetivo de negócio estão descritos e são compreendidos de forma inequívoca por toda a equipe.
- [ ] Todas as regras de negócio relacionadas ao item estão catalogadas e vinculadas ao requisito correspondente.
- [ ] As dependências técnicas (APIs, integrações e banco de dados) e os impedimentos de infraestrutura (acessos e ambientes) foram identificados e não bloqueiam o início do desenvolvimento.
- [ ] O responsável pelo Caso de Uso e seu revisor conseguiram compreender o que está escrito no caso de uso. Caso alguém não tenha compreendido, foi adicionado uma justificativa.

### Dimensão de Estimabilidade

- [ ] O fluxo principal, os fluxos alternativos e os fluxos de exceção do caso de uso estão descritos com profundidade suficiente para estimar esforço e complexidade.

### Dimensão de Escopo

- [ ] A descrição do caso de uso não é um contrato fechado; os detalhes de solução podem ser discutidos entre equipe e cliente até a entrega.
- [ ] O caso de uso entrega valor claro e perceptível para a cliente ou para o negócio.
- [ ] A equipe possui informação suficiente para estimar o esforço com razoável confiança.
- [ ] O caso de uso possui checklists técnicos claros, que permitem a implementação paralela (duas frentes diferentes) e verificar objetivamente se foi implementado corretamente.

### Tratamento de dependências planejadas

Quando um caso de uso depende de outro que ainda não foi concluído, de um requisito que ainda não tem caso de uso ou de um acesso ou ambiente ainda não disponível, a dependência é registrada no próprio caso de uso, com a forma de tratá-la, em vez de ser dispensada com uma justificativa genérica. O checklist técnico é o instrumento que facilita o desenvolvimento nesses casos: o contrato definido nele (modelo de dados, funções de cálculo compartilhadas, formato das mensagens e eventos) é aprovado no início do timebox, e as duas frentes e os casos de uso dependentes trabalham em paralelo sobre esse mesmo contrato, usando dados de teste ou versões simuladas até que a implementação real fique pronta. O que só pode ser verificado depois que a dependência for concluída fica explícito no caso de uso, como integração posterior, e nos testes marcados do checklist, e não impede que o item seja considerado pronto para desenvolvimento. Dependências sem solução definida são registradas como pendência, com a decisão correspondente.

### Versão avaliada e reavaliação

- **Versão avaliada:** o registro do DoR na issue identifica a versão do caso de uso avaliada, pelo commit da página de casos de uso ou pela versão do histórico, e a data de cada validação.
- **Reavaliação:** uma alteração posterior no fluxo, nas regras, nas dependências ou no escopo do caso de uso exige nova avaliação, registrada na issue com participantes, data, versão e decisão. Correções de redação sem efeito nesses pontos não exigem nova avaliação.
- **Seleção para o timebox:** as validações feitas depois do início do timebox em que o item foi selecionado são identificadas como posteriores à seleção.
- **Dependências planejadas:** o registro identifica o contrato aprovado, o que pode ser desenvolvido em paralelo e o que fica sem verificação até a integração real.

## DoD (Definition of Done) — Filtro de Saída

O **Nível 1** deve ser preenchido pelos responsáveis técnicos antes de solicitar o review e o merge. O **Nível 2 e o Nível 3** só devem ser preenchidos depois de validados com a cliente.

### Nível 1 — Done Técnico (implementado e pronto para review e homologação)

#### Completude funcional

- [ ] O fluxo principal, os fluxos alternativos e os fluxos de exceção foram 100% implementados no código.
- [ ] Os cenários de exceção e caminhos tristes (edge cases) possuem tratamento de erro com feedback amigável, sem quebras bruscas.

#### Qualidade técnica e testes

- [ ] O pipeline de CI/CD foi executado com sucesso, verificando build, testes automatizados e linting, sem alertas críticos.
- [ ] O pull request traz uma tabela ligando cada fluxo do caso de uso (principal, alternativos e de exceção) e cada regra de negócio (RN) afetada ao teste que a verifica, e nenhum item da tabela está sem teste.
- [ ] Cada regra de negócio (RN) implementada ou alterada tem teste para o caso válido, para o caso inválido e para os valores-limite (por exemplo, valor zero, limite exato de gasto, campos obrigatórios vazios, centavos).

#### Integração, documentação e evidências

- [ ] Os checklists técnicos foram totalmente preenchidos.
- [ ] Há evidência anexada ao pull request (relatório ou log de testes, prints) dos testes de **precisão** (valores em centavos inteiros, sem erro de arredondamento) e de **isolamento** (os dados de um usuário não são acessíveis a outro, com o resultado do `test:rules` no Firebase Emulator), nos itens que se aplicam ao caso de uso.
- [ ] Há evidência de **persistência** e de **sincronização**, nos itens que se aplicam ao caso de uso: o relatório dos testes automatizados (SQLite em memória e Firebase mockado) e, além disso, prova manual feita no Expo Go ou no APK (prints ou vídeo curto) de que os dados continuam no SQLite local após fechar e reabrir o app e de que o envio e a restauração dos dados pelo Firebase funcionam de verdade.
- [ ] A rastreabilidade vertical (requisito → caso de uso → código → teste) foi mantida e atualizada na ferramenta de gestão.
- [ ] A documentação técnica foi atualizada no GitPages.

### Nível 2 — Done de Negócio (homologado e aprovado conforme os requisitos de negócio)

- [ ] O UAT (Teste de Aceitação do Usuário) foi realizado com a cliente, em aparelho real via Expo Go, com o valor entregue pela funcionalidade claramente demonstrado.

### Nível 3 — Done Definitivo (validado, aprovado e oficialmente entregue)

- [ ] O code review foi aprovado por, no mínimo, um representante técnico da equipe.
- [ ] O código foi integrado à branch principal sem conflitos.
- [ ] O CI (`Mobile CI`) está verde na branch principal, e a funcionalidade foi entregue em APK gerado pelo EAS Build (perfil `preview`) via tag `v*` (`Mobile Release`) ou pelo workflow manual `Mobile EAS Build`, com o link do build registrado no PR ou na release. Como o UniCash não tem API própria nem servidor, o "deploy" é esse APK; não há ambiente de Staging separado.

## Estados administrativos, integração e homologação

Os estados abaixo não são equivalentes:

| Estado | O que comprova | O que não comprova |
| --- | --- | --- |
| **Done no GitHub Projects** | O cartão foi movido para Done; na configuração atual, isso ocorre quando o PR é mesclado. | Implementação integral, testes completos, homologação, fechamento da issue ou aceite da cliente. |
| **Implementado na develop** | Há um PR de implementação mesclado na `develop`. | Publicação na `main`, release ou validação de negócio. |
| **Publicado na main** | O incremento está presente na `main` por ancestralidade de commits. | Correspondência entre APK e commit, homologação ou conclusão da implantação. |
| **Feedback positivo em R09/R10** | Participantes manifestaram concordância ou avaliação favorável em uma demonstração. | Aprovação formal, homologação dos fluxos completos ou aceite da versão final. |
| **Aprovação atribuída pela equipe** | A equipe classificou o UC como apresentado e aprovado com base no feedback registrado. | Homologação de negócio, cumprimento dos níveis 2 e 3 do DoD ou aceite da versão entregue. |
| **DoD Nível 1** | O checklist técnico foi preenchido e as evidências de implementação, testes, persistência, sincronização e rastreabilidade foram anexadas quando aplicáveis. | Aceite da cliente. |
| **DoD Nível 2** | O UAT foi realizado com a cliente em aparelho real. | Encerramento definitivo e entrega oficial. |
| **DoD Nível 3** | Code review aprovado, integração sem conflitos e CI verde na `main`, com APK gerado pelo EAS e link do build registrado. | Homologação de negócio se o Nível 2 não estiver comprovado. |
| **Tag/release/APK** | Existe uma versão publicada e um asset disponível. | Que o APK corresponde ao commit, que o CI testou a tag ou que a cliente homologou. |

A automação do GitHub Projects move o cartão para **Done** quando o PR é mesclado. O hook do site usa **Publicado na main** para indicar presença técnica na branch principal. A documentação do projeto deve tratar esses estados como integração ou encerramento administrativo, nunca como homologação.

O detalhamento da versão `v1.0.0`, das evidências por caso de uso e do fechamento retrospectivo do Timebox 5 está em [Processo, timeboxes e versão entregue](processo_e_entrega.md).

## Histórico de versões

| Versão | Data | Descrição | Autor |
|---|---|---|---|
| 1.0 | 10/10/2026 | Adiciona dor e dod | Natan França |
| 1.1 | 23/10/2026 | Corrige checklist do DoR | Natan França |
| 1.2 | 23/10/2026 | Corrige o fluxo e a clareza do DoD | Natan França |
| 1.3 | 31/10/2026 | Corrige gramaticalmente o texto | Natan França |
| 1.4 | 03/11/2026 | Inclui o histórico de versões | Bruno Duarte |
| 1.5 | 30/11/2026 | Inclui as regras de versão avaliada, reavaliação, seleção para o timebox e dependências planejadas no DoR (issue #92) | Dante Scarpati |
| 1.6 | 08/12/2026 | Distingue encerramento administrativo, integração, publicação e níveis de homologação do DoD (issue #160) | Leonardo Ramiro Alves de Oliveira |
