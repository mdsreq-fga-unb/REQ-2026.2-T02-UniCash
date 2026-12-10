# Requisitos Não Funcionais

Os requisitos não funcionais registram os critérios esperados e os mecanismos previstos para atendê-los.

A classificação combina o modelo **URPS+** (Usabilidade, Confiabilidade, Desempenho e Suportabilidade, mais Restrições de design, Implementação, Interface e Físicos), de Grady e Caswell, com a categoria **Segurança** da classificação de Sommerville, usada de forma complementar.

## Classificação

| Categoria | Origem | Descrição |
|---|---|---|
| **Usabilidade** | URPS+ | Requisitos relacionados à facilidade de uso, acessibilidade e interação com o sistema. |
| **Confiabilidade** | URPS+ | Requisitos relacionados a falha, recuperação, precisão e disponibilidade dos dados e operações, observáveis no uso do sistema. |
| **Desempenho** | URPS+ | Requisitos relacionados ao tempo de resposta, capacidade e execução das operações. |
| **Suportabilidade** | URPS+ | Requisitos relacionados à organização, manutenção, teste, evolução e compatibilidade do sistema. |
| **Implementação** | URPS+ | Requisitos que restringem o código ou a construção, como técnicas, políticas de integridade de banco de dados e tecnologias adotadas. |
| **Restrições de design** | URPS+ | Requisitos relacionados às restrições estabelecidas para a arquitetura e a comunicação entre componentes. |
| **Segurança** | Sommerville | Requisitos relacionados à proteção, autenticação, autorização, privacidade e conformidade legal no tratamento dos dados. |

## Situação dos requisitos { #situacao-dos-requisitos }

A coluna **Origem** aponta a ata em que o requisito surgiu ou foi alterado e a decisão que o motivou, registrada no [Registro de decisões](decisoes.md). [R04](atas/posts/r04.md) indica a primeira versão consolidada pela equipe, quando não houve reunião específica de origem.

A coluna **Situação** separa o que está valendo do que ainda é proposta:

| Situação | Significado |
|---|---|
| **Proposto** | Incluído pela equipe e ainda não confirmado com a cliente. Consta em [Pontos para validação](#pontos-para-validacao). |
| **Vigente** | Integra o escopo atual e não tem pendência de confirmação. |
| **Entregue** | Implementado no aplicativo e aceito conforme a [Definition of Done](dor_dod.md). Nenhum requisito está nesta situação ainda. |
| **Retirado** | Fundido a outro requisito ou removido do escopo. O código não é reutilizado e fica na tabela de requisitos retirados. |

A inclusão no MVP é uma informação à parte, registrada no [Escopo do MVP](mvp.md) e vale apenas para os requisitos funcionais.

## Requisitos

A coluna **Aplica-se a** indica se o requisito vale para o sistema inteiro ou para funcionalidades específicas.

| Código | Nome e descrição | Classificação | Aplica-se a | Origem | Situação |
|---|---|---|---|---|---|
| <span id="${1:/downcase}"></span>**RNF01** | **Proteger senhas armazenadas:** Armazenar todas as senhas com algoritmo próprio para senhas e sal individual; nunca persistir sua versão em texto claro. | Implementação | RF01, RF04, RF31 | [R04](atas/posts/r04.md) | Vigente |
| <span id="${1:/downcase}"></span>**RNF02** | **Exigir autenticação:** Permitir acesso ao Cloud Firestore apenas com sessão válida do Firebase Authentication, verificada pelas Firebase Security Rules em cada requisição; sem sessão válida, suspender a sincronização e o acesso aos dados compartilhados, sem bloquear os dados locais. | Segurança | RF03 a RF06, RF22 a RF30, RF51 a RF53, RF57, RF62 | [R04](atas/posts/r04.md), [D19](decisoes.md#d19), [D21](decisoes.md#d21) | Vigente |
| <span id="${1:/downcase}"></span>**RNF03** | **Isolar dados privados:** Aplicar autorização por proprietário em cada consulta ou alteração de dado privado, inclusive em acessos diretos ao Cloud Firestore, barrados pelas Firebase Security Rules. | Segurança | Sistema | [R04](atas/posts/r04.md), [D19](decisoes.md#d19) | Vigente |
| <span id="${1:/downcase}"></span>**RNF04** | **Validar campos obrigatórios:** Validar todos os campos obrigatórios no aparelho antes da gravação na base local e novamente nas Firebase Security Rules antes da aceitação no Cloud Firestore; rejeitar dados incompletos e manter na base local, com erro de sincronização, o registro recusado pelo servidor. | Implementação | RF01, RF04, RF07, RF12, RF13, RF15, RF19, RF22, RF28 | [R04](atas/posts/r04.md), [D19](decisoes.md#d19), [D21](decisoes.md#d21) | Vigente |
| <span id="${1:/downcase}"></span>**RNF05** | **Evitar estado parcial em operações financeiras:** Após falha em qualquer etapa de uma operação financeira composta, nenhum saldo ou registro deve permanecer alterado; verificar com teste de falha induzida em cada etapa. | Confiabilidade | RF07, RF09, RF10, RF15, RF17, RF18, RF32, RF33 | [R04](atas/posts/r04.md) | Vigente |
| <span id="${1:/downcase}"></span>**RNF07** | **Calcular valores monetários:** Utilizar tipo decimal nos cálculos, seguir as regras de precisão da RN21 e apresentar os valores em reais com duas casas decimais; a apresentação dos percentuais segue a RN21. | Implementação | RF11, RF34, RF35, RF36, RF41, RF42, RF52, RF53 | [R04](atas/posts/r04.md), [D21](decisoes.md#d21) | Vigente |
| <span id="${1:/downcase}"></span>**RNF08** | **Limitar tempo das operações locais:** Concluir pelo menos 95% das operações financeiras comuns em até 5 segundos no dispositivo de referência, sem depender de conexão; medir o tempo fim a fim, conforme as premissas de carga abaixo. | Desempenho | RF07 a RF11, RF15 a RF18, RF34 | [R04](atas/posts/r04.md), [D21](decisoes.md#d21) | Proposto |
| <span id="${1:/downcase}"></span>**RNF09** | **Suportar usuários simultâneos na sincronização:** Manter a sincronização e os recursos de grupo disponíveis para 100 usuários simultâneos; verificar em ensaio de carga, conforme as premissas de carga abaixo. | Desempenho | RF22 a RF30, RF51 a RF53, RF62 | [R04](atas/posts/r04.md), [D21](decisoes.md#d21) | Proposto |
| <span id="${1:/downcase}"></span>**RNF10** | **Autorizar dados compartilhados:** Conferir grupo e papel do solicitante antes de devolver ou alterar dados compartilhados, inclusive em acessos diretos ao Cloud Firestore, barrados pelas Firebase Security Rules. | Segurança | RF24, RF27, RF28, RF29, RF51, RF52, RF53 | [R04](atas/posts/r04.md), [D19](decisoes.md#d19) | Vigente |
| <span id="${1:/downcase}"></span>**RNF11** | **Sincronizar dados compartilhados:** Propagar alterações a membros autorizados em até 5 segundos quando houver conexão, com atualização ou consulta periódica da visão; medir com dois clientes conectados ao mesmo grupo, do salvamento da alteração até sua exibição no outro cliente. | Desempenho | RF27, RF29, RF52, RF53 | [R04](atas/posts/r04.md) | Proposto |
| <span id="${1:/downcase}"></span>**RNF14** | **Explicar operações rejeitadas:** Exibir, em toda rejeição, mensagem que informe o motivo da rejeição; verificar em teste de usabilidade em que pelo menos 4 de 5 usuários identificam o motivo sem ajuda. A mensagem não deve revelar senha, token ou outros dados sensíveis. | Usabilidade | Sistema | [R04](atas/posts/r04.md) | Vigente |
| <span id="${1:/downcase}"></span>**RNF16** | **Auditar operações críticas:** Registrar usuário, operação, data e horário das operações críticas em trilha de auditoria protegida. São críticas: exclusão de perfil (RF05), exclusão de receita (RF10) e de despesa (RF18), alteração (RF13) e exclusão (RF14) de meta, saída de grupo (RF25) e alteração de papel de membro (RF51). | Segurança | RF05, RF10, RF13, RF14, RF18, RF25, RF51 | [R04](atas/posts/r04.md) | Proposto |
| <span id="${1:/downcase}"></span>**RNF17** | **Realizar backup periódico do servidor:** Produzir ao menos um backup dos dados sincronizados no Cloud Firestore a cada 24 horas, manter cada backup por até 30 dias e verificar a conclusão da rotina. | Confiabilidade | RF22 a RF30, RF51 a RF53, RF62 | [R04](atas/posts/r04.md), [D21](decisoes.md#d21) | Proposto |
| <span id="${1:/downcase}"></span>**RNF18** | **Restaurar backup do servidor:** Restaurar os dados do Cloud Firestore presentes no último backup válido em até 1 hora após falha que exija recuperação; verificar com exercício de restauração. | Confiabilidade | RF22 a RF30, RF51 a RF53, RF62 | [R04](atas/posts/r04.md), [D21](decisoes.md#d21) | Vigente |
| <span id="${1:/downcase}"></span>**RNF19** | **Proteger dados em trânsito:** Utilizar TLS em todas as comunicações entre o aplicativo e os serviços do Firebase e rejeitar conexões sem proteção; apenas o Firebase Emulator Suite, restrito ao ambiente de desenvolvimento, opera sem TLS. | Restrições de design | Sistema | [R04](atas/posts/r04.md), [D19](decisoes.md#d19) | Vigente |
| <span id="${1:/downcase}"></span>**RNF20** | **Adaptar interface a telas:** Manter as funcionalidades principais utilizáveis em celulares com larguras de tela de 320 a 430 dp, em orientação retrato, mediante leiaute responsivo; verificar conferindo as funcionalidades principais nas larguras de 320, 360, 393 e 430 dp. | Usabilidade | Sistema | [R04](atas/posts/r04.md), [D19](decisoes.md#d19) | Proposto |
| <span id="${1:/downcase}"></span>**RNF21** | **Assegurar compatibilidade de plataformas:** Executar as funcionalidades principais em Android e iOS, a partir das versões mínimas suportadas pelo SDK do Expo adotado no projeto; validar em testes em dispositivo ou emulador da versão mínima e da mais recente de cada plataforma. | Suportabilidade | Sistema | [R04](atas/posts/r04.md), [D19](decisoes.md#d19) | Proposto |
| <span id="${1:/downcase}"></span>**RNF22** | **Atualizar classificação do grupo:** Refletir mudanças de pontuação na classificação dos usuários em até 5 segundos quando houver conexão; medir com dois clientes conectados ao mesmo grupo, da conclusão da meta até a atualização da classificação no outro cliente. | Desempenho | RF30, RF45 | [R04](atas/posts/r04.md) | Proposto |
| <span id="${1:/downcase}"></span>**RNF24** | **Adotar tecnologias definidas:** Implementar o aplicativo em React Native com Expo e TypeScript, persistir os dados localmente em SQLite, sincronizar e controlar o acesso aos dados compartilhados pelo Firebase (Cloud Firestore, Firebase Authentication e Security Rules), padronizar o ambiente de desenvolvimento com Docker e Docker Compose e gerar as versões instaláveis pelo EAS Build. | Implementação | Sistema | [R04](atas/posts/r04.md), [D18](decisoes.md#d18), [D19](decisoes.md#d19), [D20](decisoes.md#d20) | Vigente |
| <span id="${1:/downcase}"></span>**RNF25** | **Criptografar dados armazenados:** Usar criptografia em repouso nos dados financeiros da base local e do Cloud Firestore e manter as chaves sob acesso restrito e separado dos dados. | Segurança | Sistema | [R04](atas/posts/r04.md), [D21](decisoes.md#d21) | Vigente |
| <span id="${1:/downcase}"></span>**RNF26** | **Preservar lançamentos feitos sem conexão:** Após a reconexão, todos os lançamentos registrados sem conexão constam no Cloud Firestore, sem perda nem duplicidade; verificar registrando lançamentos sem conexão, reconectando e conferindo os dados no Cloud Firestore. | Confiabilidade | RF59 | [R04](atas/posts/r04.md), [D10](decisoes.md#d10), [D19](decisoes.md#d19), [D20](decisoes.md#d20) | Proposto |
| <span id="${1:/downcase}"></span>**RNF27** | **Reduzir etapas de lançamento:** Permitir registrar manualmente receita ou despesa em até três etapas após abrir a tela de lançamento; verificar o fluxo em teste de usabilidade. | Usabilidade | RF07, RF15 | [R04](atas/posts/r04.md) | Proposto |
| <span id="${1:/downcase}"></span>**RNF28** | **Organizar módulos da aplicação:** Separar responsabilidades em módulos e manter interfaces definidas para inserir novas funcionalidades sem reestruturar módulos não relacionados. | Suportabilidade | Sistema | [R04](atas/posts/r04.md) | Vigente |
| <span id="${1:/downcase}"></span>**RNF29** | **Testar regras financeiras:** Executar testes automatizados de saldo, orçamento e metas no processo de integração, cobrindo limites e casos de erro. | Suportabilidade | RF11, RF34, RF36, RF37, RF38, RF39 | [R04](atas/posts/r04.md) | Vigente |
| <span id="${1:/downcase}"></span>**RNF30** | **Acessar o servidor pela biblioteca oficial:** Realizar toda a comunicação com o Firebase pelo SDK JavaScript oficial, sem backend próprio; manter as Firebase Security Rules versionadas no repositório e cobertas por testes automatizados executados no Firebase Emulator Suite. | Restrições de design | Sistema | [R04](atas/posts/r04.md), [D19](decisoes.md#d19), [D21](decisoes.md#d21) | Vigente |
| <span id="${1:/downcase}"></span>**RNF32** | **Tratar dados pessoais conforme a LGPD:** Informar ao usuário, no cadastro, a finalidade do tratamento dos seus dados; aplicar a política de retenção da RN04; permitir ao titular solicitar acesso, correção e exclusão dos seus dados. Verificar com lista de conferência de conformidade à LGPD. | Segurança | RF01, RF03, RF04, RF05 | [R05](atas/posts/r05.md), [D07](decisoes.md#d07), [D12](decisoes.md#d12) | Proposto |
| <span id="${1:/downcase}"></span>**RNF33** | **Assegurar acessibilidade:** Atender ao WCAG 2.1 nível AA nas telas principais (cadastro, autenticação, lançamento de receita e despesa e resumo inicial); verificar com ferramenta automatizada de avaliação e revisão manual. | Usabilidade | RF01, RF02, RF07, RF15, RF40 | [D07](decisoes.md#d07) | Proposto |
| <span id="${1:/downcase}"></span>**RNF34** | **Operar sem conexão:** Abrir o app e executar as funcionalidades individuais sem rede, lendo e gravando só na base local; sessão expirada ou servidor fora do ar apenas suspendem a sincronização. Verificar em modo avião com os fluxos principais. Generaliza o RNF26. | Confiabilidade | Sistema, exceto RF01, RF22 a RF25, RF31, RF51 e solicitação de exclusão de conta no RF05 | [R07](atas/posts/r07.md), [D10](decisoes.md#d10), [D20](decisoes.md#d20), [D29](decisoes.md#d29) | Vigente |
| <span id="${1:/downcase}"></span>**RNF35** | **Persistir localmente com durabilidade:** Informar sucesso somente após confirmar a gravação na base local e mantê-la após fechar o app ou reiniciar o dispositivo; exibir a aceitação pelo Cloud Firestore como estado de sincronização (RF62). Verificar com encerramento forçado durante a gravação. | Confiabilidade | RF07, RF09, RF10, RF15, RF17, RF18, RF32, RF33, RF59 | [R07](atas/posts/r07.md), [D10](decisoes.md#d10), [D20](decisoes.md#d20), [D21](decisoes.md#d21) | Vigente |
| <span id="${1:/downcase}"></span>**RNF36** | **Garantir convergência da sincronização:** Aplicar alterações de forma idempotente e independente da ordem; após sincronizar, as réplicas ficam iguais, sem perda nem duplicidade. Verificar com réplicas alterando dados em paralelo e sem conexão. | Confiabilidade | RF27, RF28, RF29, RF51, RF52, RF53, RF59, RF62 | [R07](atas/posts/r07.md), [D10](decisoes.md#d10), [D20](decisoes.md#d20) | Vigente |
| <span id="${1:/downcase}"></span>**RNF37** | **Publicar sob licença livre:** Disponibilizar o código-fonte sob licença aprovada pela OSI, com dependências de licenças compatíveis. | Implementação | Sistema | [R07](atas/posts/r07.md), [D11](decisoes.md#d11) | Vigente |
| <span id="${1:/downcase}"></span>**RNF38** | **Aplicar paleta de cores definida:** Usar a paleta “Tesouraria Teal” (#082F49,#0E7490,#22C55E,#BAE6FD, #F0FDFF) como base das cores da interface, definida em um único conjunto de variáveis de tema; nenhum componente deve usar cor fixa fora da paleta, exceto cores semânticas de alerta e estado acordadas com as clientes. |	Restrições de design | Sistema | [D17](decisoes.md#d17) | Vigente |
| <span id="${1:/downcase}"></span>**RNF39** | **Proteger acesso local:** Permitir bloquear o aplicativo com a autenticação do próprio aparelho (biometria ou PIN), sem exigir conta nem conexão. | Segurança | Sistema | [D21](decisoes.md#d21) | Proposto |
| <span id="${1:/downcase}"></span>**RNF40** | **Recuperar dados do usuário:** Recuperar os dados em aparelho novo ou reinstalado a partir do Cloud Firestore, quando houver conta; verificar reinstalando o app. | Confiabilidade | RF61, RF62 | [D20](decisoes.md#d20), [D21](decisoes.md#d21) | Proposto |

### Requisitos retirados

Os códigos retirados não são reutilizados.

| Código | Situação | Destino | Decisão |
|---|---|---|---|
| RNF06 | Retirado | Fundido ao RNF35, que passou a definir a única condição de sucesso da gravação. | [D21](decisoes.md#d21) |
| RNF13 | Retirado | Fundido ao RNF05, que passou a descrever a propriedade observável. | [D07](decisoes.md#d07) |
| RNF15 | Retirado | O conteúdo dos alertas (gasto, limite e categoria ou meta) está descrito nos RF37 e RF38. | [D07](decisoes.md#d07) |
| RNF23 | Retirado | Fundido ao RNF05, que passou a descrever a propriedade observável. | [D07](decisoes.md#d07) |

## Atendimento dos RNFs do núcleo local e da sincronização { #atendimento-dos-rnfs }

Esta seção registra o que foi verificado para os RNFs mínimos do núcleo local e da sincronização ([MVP, seção 1.3.1](mvp.md)), separando três níveis de verificação. Cada resultado vale apenas para o caso de uso, o fluxo e a versão indicados e não deve ser generalizado para os demais. A situação dos requisitos no catálogo não se altera por este registro.

- **Ambiente simulado:** testes automatizados com SQLite em memória (Jest) e regras do Firestore no Firebase Emulator Suite, executados no CI.
- **Aparelho:** execução manual no Expo Go ou em APK, ou teste ponta a ponta em emulador Android.
- **Serviço real:** projeto Firebase real, com as Security Rules publicadas.

| RNF | Ambiente simulado | Aparelho | Serviço real | O que falta |
| --- | --- | --- | --- | --- |
| **RNF35** (persistência local) | Testes de transação e de falha induzida nos serviços dos casos de uso que gravam dados, como UC01, UC02, UC06, UC08 e UC12. | UC06: persistência após encerrar e reabrir o app, no smoke do [PR #76](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/76) (Expo Go, Android). UC04: vídeo de operação offline e persistência local, gravado no iPhone com Expo Go ([PR #68](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/68)). UC03: fechar e reabrir o app no roteiro do [PR #69](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/69) (Expo Go). UC01: roteiro com modo avião e reabertura do app no [PR #48](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/48). | Não se aplica. | Nenhum caso de uso registra a verificação com encerramento forçado durante a gravação, exigida pelo RNF35. O UC02 mantém a prova manual de persistência como pendente. UC05, UC07, UC08, UC12 e UC15 não têm execução em aparelho registrada. |
| **RNF34** (operação sem conexão) | Testes que impedem o carregamento do Firebase nos cálculos locais (resumo, evolução e conquistas) e testes de sincronização com a rede indisponível. | UC04: vídeo de operação offline ([PR #68](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/68)). UC03: resumo em modo avião ([PR #69](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/69)). UC06: abertura do app sem credenciais do Firebase, com operação local ([PR #76](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/76)). | Não se aplica. | Verificação em modo avião dos demais fluxos principais. |
| **RNF26** e **RNF36** (sincronização sem perda nem duplicidade e convergência) | Testes de sincronização com Firestore simulado e regras no Emulator Suite: UC01 ([PR #48](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/48)), UC02 ([PR #55](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/55)), UC06 ([PR #76](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/76)), UC08 ([PR #119](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/119)), UC12 ([PR #120](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/120)) e UC16 ([PR #121](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/121)). | Envio e restauração com conta verificados em aparelho nos UC01, UC02, UC06, UC08, UC12 e UC16. Convergência verificada entre dois aparelhos, conforme relato da equipe. | Publicação das Security Rules e verificação dos fluxos no Firebase real confirmadas pela equipe. | Ver [registro da validação](#verificacao-da-sincronizacao-no-firebase-real). |
| **RNF07** (valores monetários) | Testes em centavos inteiros de cada cálculo: saldo e alerta de saldo negativo (`tests/service/saldo.test.ts` e `tests/unit/saldo.test.ts`, [PR #68](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/68), integrado em `272c0de7`); totais do resumo (`tests/service/resumo.test.ts`, [PR #69](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/69), `e0ae6a2f`); evolução mensal (`tests/service/evolucao.test.ts`, [PR #122](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/122), `184cc0b2`); consumo por categoria (`tests/service/consumo.test.ts` e `tests/unit/consumo.test.ts`, [PR #80](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/80), `8994933e`); alertas de limite (`tests/service/alertas-uc05.test.ts`, [PR #118](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/118), `1a7de908`); saldo inicial (`tests/service/saldoInicial.test.ts`, [PR #119](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/119), `004d5755`); progresso das metas (`tests/unit/metas.progresso.test.ts` e `tests/service/metas.calculadoras.test.ts`, [PR #120](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/120), `11f917bb`). | Sem verificação específica. | Não se aplica. | O indicador de consumo do UC09 apresenta o percentual com até duas casas decimais, e não com uma, como pede a RN21 citada pelo RNF07 ([D31](decisoes.md#d31)). |
| **RNF04** (validação de campos) | Validação no aparelho e nas Security Rules, testada no Emulator Suite pelos casos de uso que gravam registros. | Sem verificação específica registrada. | Publicação das regras no Firebase real confirmada pela equipe. | Verificar a recusa de campos inválidos no serviço real. |
| **RNF25** (proteção dos dados armazenados) | Não há teste. | A base local SQLite não usa criptografia: o `expo-sqlite` está configurado sem SQLCipher. | A criptografia em repouso do Cloud Firestore não foi verificada pela equipe. | O RNF25 não está atendido na base local. É preciso decidir entre implementar a criptografia da base local, com as chaves separadas dos dados, ou revisar o requisito com a cliente. |

A normalização dos limites percentuais antigos para a faixa de 1% a 100% está implementada e testada no [PR #76](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/76), mas é uma decisão da equipe sem homologação da cliente ([D24](decisoes.md#d24), [issue #71](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/71), encerrada).

## Premissas de carga (RNF08, RNF09 e RNF31)

- **Origem do número:** 100 usuários simultâneos é hipótese de trabalho para uma comunidade da UESB e suas famílias; não há estimativa de público confirmada;
- **Escopo da medição:** os RNF08 e RNF31 medem operações no aparelho e não dependem do número de usuários; o RNF09 mede a sincronização e os recursos de grupo;
- **Volume de dados:** base local com 10.000 lançamentos, 20 categorias e 10 metas; extratos de até 1.000 registros no RNF31;
- **Distribuição das operações:** no RNF08, 40% de consultas, 40% de registros, 15% de edições e 5% de exclusões; no RNF09, 100 usuários em 20 grupos de 5 membros, cada um com uma operação a cada 30 segundos, sendo 50% de registros, 20% de edições, 5% de exclusões e 25% de consultas aos dados do grupo;
- **Ambiente do ensaio:** nos RNF08 e RNF31, celular Android de entrada com 3 GB de RAM, na versão mínima do RNF21; no RNF09, projeto Firebase de homologação, separado do de produção e no mesmo plano.

## Pontos para validação

Os seguintes pontos ainda precisam ser confirmados:

- Os limiares definidos na **RN02** e na **RN03** e a política de retenção da **RN04** (requisitos funcionais);
- O número de 100 usuários simultâneos, o volume de dados, a distribuição das operações e o ambiente do ensaio, usados nos **RNF08, RNF09 e RNF31**;
- A retenção de 30 dias dos backups do servidor (**RNF17** e **RN04**);
- O bloqueio local do **RNF39** e a recuperação de dados do **RNF40**;
- Os tempos e volumes propostos nos **RNF08, RNF11, RNF22 e RNF31**;
- O limite de três etapas definido no **RNF27**;
- A relação de operações críticas do **RNF16**;
- As larguras de tela do **RNF20** e as versões mínimas de Android e iOS do **RNF21**;
- O nível de conformidade WCAG (AA) do **RNF33** e o escopo do **RNF32**;
- A viabilidade do uso sem conexão (**RNF26** e **RF59**).
- O atendimento do **RNF25** na base local, hoje sem criptografia: implementar a criptografia ou revisar o requisito ([Atendimento dos RNFs](#atendimento-dos-rnfs)).

### Verificação da sincronização no Firebase real

Conforme relato da equipe, as Security Rules foram publicadas no projeto Firebase real. Foram validados o envio e a restauração em aparelho com conta nos UC01, UC02, UC06, UC08, UC12 e UC16, além da convergência entre dois aparelhos (RNF26 e RNF36). As regras usadas pelo projeto estão versionadas na `main`. [Security Rules](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/blob/main/firestore.rules) · [Issue #142](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/142)

## Histórico de versões

| Versão | Data | Descrição | Autor |
|---|---|---|---|
| 1.0 | 22/09/2026 | Adiciona requisitos funcionais e não funcionais | Evellyn Rocha |
| 1.1 | 28/09/2026 | Correção inicial de requisitos e formatação [RNF05/RNF23, RNF (tabela), RNF08/RNF09/RNF31, RNF14, RF (lista), RF22/RF30/RF51/RF53, RF39, RF42] | Caio Pacheco |
| 1.2 | 28/09/2026 | Reverte "correção inicial de requisitos e formatação [RNF05/RNF23, RNF (tabela), RNF08/RNF09/RNF31, RNF14, RF (lista), RF22/RF30/RF51/RF53, RF39, RF42]" | Caio Pacheco |
| 1.3 | 29/09/2026 | Adiciona correção dos requisitos | Natan França |
| 1.4 | 13/10/2026 | Corrige a seção 2.5, adiciona requisitos e regras de negócio e adiciona o vídeo da apresentação da Unidade II | Dante Scarpati |
| 1.5 | 28/10/2026 | Adiciona requisito de paleta de cores | Natan França |
| 1.6 | 29/10/2026 | Atualiza stack tecnológica para Expo/React Native local-first | Bruno Duarte |
| 1.7 | 29/10/2026 | Inclui Docker e Docker Compose na stack tecnológica | Bruno Duarte |
| 1.8 | 29/10/2026 | Define Supabase para sincronização e grupos | Bruno Duarte |
| 1.9 | 30/10/2026 | Troca Supabase por Firebase na sincronização e nos grupos | Bruno Duarte |
| 1.10 | 31/10/2026 | Ajusta RNFs à arquitetura com Firebase e app móvel | Bruno Duarte |
| 1.11 | 03/11/2026 | Inclui as colunas Origem e Situação, a legenda da situação e a tabela de requisitos retirados; inclui o histórico de versões | Bruno Duarte |
| 1.12 | 05/11/2026 | Relaciona os requisitos de armazenamento local, operação offline e sincronização à decisão D20 | Equipe UniCash |
| 1.13 | 07/11/2026 | Ajusta os RNFs ao modelo local-first (issue #21): separa autenticação na sincronização, proteção local e criptografia; distingue gravação local e aceitação pelo servidor; funde o RNF06 ao RNF35; delimita os backups do servidor; inclui RNF39 e RNF40; retira a tecnologia do título do RNF30 e detalha as premissas de carga | Dante Scarpati |
| 1.14 | 11/11/2026 | Restringe ao valor em reais a apresentação com duas casas decimais do RNF07 e remete a apresentação dos percentuais à RN21 (issue #21) | Dante Scarpati |
| 1.15 | 27/11/2026 | Especifica no RNF34 a exigência de conexão para solicitar a exclusão de uma conta (D29) | Equipe UniCash |
| 1.16 | 30/11/2026 | Inclui o atendimento dos RNFs do núcleo local e da sincronização, separado por ambiente simulado, aparelho e serviço real (issue #88) | Dante Scarpati |
| 1.17 | 08/12/2026 | Registra a publicação das regras e a validação da sincronização no Firebase real (#142). | Equipe UniCash |
| 1.18 | 10/12/2026 | Registra que a faixa percentual dos limites ficou sem homologação da cliente (issue #71) | Dante Scarpati |
