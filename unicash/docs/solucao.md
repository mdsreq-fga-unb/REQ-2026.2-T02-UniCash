# 2 - SOLUÇÃO PROPOSTA

## 2.1 Objetivo Geral do Produto

O objetivo do produto é **auxiliar estudantes universitários, famílias e demais usuários a organizar receitas, despesas e metas financeiras** de forma simples e intuitiva, por meio de uma plataforma de gestão financeira pessoal. A solução permitirá um acompanhamento contínuo da situação financeira do usuário, promovendo maior controle sobre os gastos, incentivo à formação de reservas financeiras e apoio à tomada de decisões relacionadas ao orçamento pessoal, reduzindo a dependência de planilhas e outros métodos de controle pouco práticos.

## 2.2 Objetivos Específicos (OE) do Produto

- **(OE1)** Facilitar o registro e o acompanhamento das receitas e despesas dos usuários em um ambiente simples e intuitivo;
- **(OE2)** Auxiliar no planejamento financeiro por meio do controle de orçamento, categorização de gastos e acompanhamento de metas de economia;
- **(OE3)** Disponibilizar informações e indicadores que permitam ao usuário compreender seus hábitos financeiros e tomar decisões mais conscientes;
- **(OE4)** Incentivar a organização financeira de estudantes universitários, famílias e demais usuários, contribuindo para a redução do endividamento e para a formação de reservas financeiras;

### Alcance dos objetivos na v1.0.0 { #alcance-v100 }

A [primeira versão para Android](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/releases/tag/v1.0.0) apoia a organização financeira individual no aparelho. A tabela relaciona os objetivos à versão entregue com base no [recorte do MVP](mvp.md), nas [demonstrações da #169](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/169#issuecomment-7548951931) e nos [resultados de verificação do DoD](fluxos_verificacao_dod.md).

| Objetivo | Como a v1.0.0 apoia o objetivo | Limite da evidência |
| --- | --- | --- |
| **OE1 — Registrar e acompanhar movimentações** | O núcleo local permite registrar e consultar receitas e despesas manualmente, sem exigir conta ou internet (UC01 e UC02). A gravação em Android mostra o registro de uma receita de R$ 100,00 e a atualização do resumo. | Rapidez, facilidade de uso e continuidade do registro ainda dependem de observação com estudantes e famílias. A identificação dos lançamentos previstos está pendente ([D32](decisoes.md#d32)). |
| **OE2 — Planejar gastos e acompanhar metas** | Categorias e limites apoiam a organização do orçamento (UC05, UC06 e UC09). A gravação em Android mostra avisos de limite de categoria. A [R10](atas/posts/r10.md) demonstrou o acompanhamento de uma meta de investimento com aporte manual (UC12). | A meta de gasto da versão entregue acompanha uma categoria. O cálculo sobre todas as despesas do mês, os alertas de metas e a reemissão a cada nova travessia permanecem pendentes ([D31](decisoes.md#d31), [D33](decisoes.md#d33)). |
| **OE3 — Compreender a situação financeira** | O resumo, os saldos do mês, os gráficos e a evolução mensal apresentam os totais das movimentações registradas (UC03, UC04 e UC07). | O saldo acumulado definido na [D30](decisoes.md#d30) ainda não foi implementado. A compreensão dos indicadores e seu efeito sobre decisões financeiras ainda não foram avaliados diretamente. |
| **OE4 — Incentivar a organização financeira** | Metas de investimento e conquistas simbólicas oferecem referências para acompanhar o valor guardado e o progresso (UC12 e UC13). A [R10](atas/posts/r10.md) registra a demonstração do selo da primeira meta concluída e a preferência por recompensas simbólicas. | A confirmação dos critérios de selos e pontos segue pendente ([D28](decisoes.md#d28)). A formação de reservas, a redução de dívidas e a manutenção do hábito ainda não foram medidas. Os grupos estão fora da primeira versão ([D09](decisoes.md#d09)). |

## 2.3 Características de Produto (mapeadas com os Objetivos Específicos do Produto)

| **ID** | **Característica de Produto (CP)** | **Descrição resumida** | **ID** | **Valor de negócio (VN) principal** | **Contribuição principal** | **Contribuição secundária** |
|---|---|---|---|---|---|---|
| CP1 | Gestão de movimentações financeiras | A solução deverá prover a capacidade de gerir os fluxos de entrada e saída de recursos, permitindo ao usuário manter um histórico unificado e organizado de suas finanças. | VN1 | Maior controle financeiro e redução da perda de informações sobre movimentações diárias. | OE1 | OE3 |
| CP2 | Organização e análise dos gastos | A solução deverá prover a capacidade de estruturar as finanças, agrupando os registros por categorias para facilitar a compreensão dos hábitos de consumo. | VN2 | Melhor compreensão de onde os recursos são alocados e apoio à organização do orçamento. | OE2 | OE3 |
| CP3 | Planejamento financeiro pessoal | A solução deverá prover a capacidade de projetar o futuro financeiro, estabelecendo orçamentos e acompanhando metas voltadas à economia. | VN3 | Incentivo à formação de reservas financeiras e redução do endividamento. | OE2 | OE4 |
| CP4 | Visualização da situação financeira | A solução deverá prover a capacidade de fornecer um panorama claro do estado atual das finanças, consolidando saldos, gráficos e resumos periódicos. | VN4 | Apoio à tomada de decisões rápidas a partir de uma compreensão visual da situação financeira. | OE3 | OE2 |
| CP5 | Gestão da identidade do usuário | A solução deverá prover a capacidade de individualizar a experiência e manter os dados de cada utilizador separados. O núcleo individual funciona sem conta, com armazenamento no aparelho. A conta é opcional para sincronização, e os grupos estão fora da v1.0.0 ([RF61](requisitos_funcionais.md#rf61), [D20](decisoes.md#d20)). | VN5 | Controle sobre a opção de usar uma conta, com isolamento de dados como objetivo de proteção. | OE1 | OE4 |
| CP6 | Suporte ao uso e operação | A solução deverá prover a capacidade de proporcionar uma experiência de utilização acessível e compreensível, favorecendo a autonomia dos usuários na utilização do produto. | VN6 | Maior autonomia dos usuários e redução das dificuldades de utilização. | OE1 | OE3 |
| CP7 | Colaboração em grupo de amigos ou família | A solução deverá prover a capacidade de apoiar a organização financeira compartilhada entre amigos e familiares, conciliando objetivos coletivos e necessidades individuais. | VN7 | Facilitação do planejamento financeiro conjunto, respeitando as necessidades e a privacidade dos participantes. | OE4 | OE2 |
| CP8 | Engajamento e incentivo ao cumprimento de metas | A solução deverá prover a capacidade de estimular o envolvimento contínuo dos usuários na organização de suas finanças e na busca por seus objetivos financeiros. | VN8 | Maior continuidade no acompanhamento financeiro e incentivo à formação de hábitos de organização e economia. | OE4 | OE2 |

### Estado de validação dos vínculos entre CP e OE

Os vínculos da tabela acima são propostas da equipe. Um vínculo só passa a "Confirmado" quando uma ata registra a confirmação pela cliente. Os vínculos de CP7 e CP8 constam como pendentes de validação na página de [Requisitos Funcionais](requisitos_funcionais.md#pontos-para-validacao).

| CP | Contribuição principal | Contribuição secundária | Estado de validação | Evidência de validação |
|---|---|---|---|---|
| CP7 — Colaboração em grupo de amigos ou família | OE4 | OE2 | **Proposto: pendente de confirmação pela cliente** | Nenhuma. A [R07](atas/posts/r07.md) registra apenas que os grupos ficam fora do MVP e não confirma o vínculo. |
| CP8 — Engajamento e incentivo ao cumprimento de metas | OE4 | OE2 | **Proposto: pendente de confirmação pela cliente** | Nenhuma. |

Os vínculos de CP1 a CP6 não constam entre os pontos pendentes de validação. A rastreabilidade completa, do problema até a validação, está na [seção 5.5 de Engenharia de requisitos](engenharia_de_requisitos.md#55-rastreabilidade-dos-requisitos).

## 2.4 Tecnologias a Serem Utilizadas

Para o desenvolvimento do UniCash, serão utilizadas tecnologias compatíveis com a arquitetura **local-first**, com suporte aos princípios **offline-first**, e com o escopo previsto para a disciplina. O aplicativo será desenvolvido em **React Native** com **Expo** e **TypeScript**, a partir de uma única base de código para Android e iOS. A navegação entre telas utilizará o **Expo Router**.

Os dados financeiros serão armazenados no próprio dispositivo, em um banco **SQLite**, que será o armazenamento principal da aplicação. De acordo com a arquitetura local-first, o cadastro, a edição, a exclusão, as consultas, os cálculos e os relatórios funcionarão localmente. O suporte offline-first garante que as funcionalidades principais não dependam de conta, internet ou Firebase para serem utilizadas.

A sincronização em nuvem será opcional e utilizará o **Firebase**, plataforma gerenciada do Google, sem backend próprio a ser desenvolvido ou hospedado pela equipe. Quando o usuário optar por criar uma conta e sincronizar seus dados, o aplicativo acessará o banco **Cloud Firestore** diretamente pelo SDK JavaScript do Firebase, compatível com o Expo Go, com autenticação pelo **Firebase Authentication** e controle de acesso pelas **Firebase Security Rules**: as regras de acesso foram definidas para separar os dados por usuário. A publicação das regras e a operação ponta a ponta no Firebase real ainda precisam ser comprovadas na versão entregue. Os grupos permanecem fora do MVP. O Firestore guarda o registro das alterações de cada campo, identificadas por um relógio lógico híbrido (HLC); a combinação dessas alterações é feita no aplicativo, conforme as regras de sincronização definidas nos requisitos.

Durante o desenvolvimento, a equipe executará o aplicativo no **Expo Go**. O ambiente de desenvolvimento será padronizado com **Docker** e **Docker Compose**, que executam o servidor de desenvolvimento do Expo em contêiner e dispensam a instalação local do Node.js; os serviços do Firebase também podem ser executados localmente para testes, pelo Firebase Emulator Suite. As versões instaláveis (APK para Android e, quando houver conta Apple, IPA para iOS) serão geradas na nuvem pelo **EAS Build**, sem exigir Android Studio ou Xcode nas máquinas da equipe.

Como apoio ao desenvolvimento colaborativo serão utilizados **Git** e **GitHub** para controle de versão e gerenciamento do código-fonte, e **GitHub Actions** para integração e entrega contínuas: verificação de lint e tipos a cada pull request e geração do APK a cada versão publicada. Também serão adotadas boas práticas relacionadas à **proteção dos dados armazenados e organização do projeto**, de forma compatível com as características definidas para o UniCash.

## 2.5 Pesquisa de Mercado e Análise Competitiva

Existem diversas soluções destinadas à gestão de finanças pessoais. Parte delas utiliza modelos de assinatura ou limita determinadas funcionalidades às versões pagas. O Mobills, por exemplo, disponibiliza uma modalidade gratuita e reserva ao Premium recursos como cadastro ilimitado de contas e cartões, integração automática, orçamentos e objetivos ilimitados. O Organizze comercializa planos pagos, incluindo o Plano Conectado, que acrescenta a conexão automática com instituições financeiras. O Minhas Economias também possui uma versão gratuita, mas oferece funcionalidades adicionais por meio do plano pago Meu Clube.

Considerando o público-alvo do UniCash, formado principalmente por estudantes universitários e famílias, o projeto propõe disponibilizar gratuitamente as funcionalidades essenciais da aplicação, sem utilizar assinaturas para restringir o acesso aos seus recursos principais.

O UniCash também será desenvolvido como software open-source. De acordo com a Open Source Initiative, uma licença open-source permite o acesso ao código e concede direitos relacionados ao uso, modificação e redistribuição do software. No UniCash, essa característica será acompanhada de uma política própria de privacidade que não permitirá a comercialização ou o fornecimento dos dados financeiros dos usuários a empresas privadas ou anunciantes.

Outro aspecto da proposta é a adoção de uma arquitetura local-first com suporte offline-first, na qual os dados são armazenados e processados prioritariamente no dispositivo do usuário. Essa abordagem permite o uso das funcionalidades principais mesmo sem conexão com a internet e reduz a dependência de serviços externos para acessar as informações financeiras. Diferentemente de uma arquitetura exclusivamente local (local-only), o modelo local-first admite mecanismos complementares de sincronização, como o Firebase, sem deixar de priorizar o armazenamento local. A adoção desse modelo, aliada à política de privacidade e à abertura do código, busca oferecer maior controle sobre as informações pessoais.

O Securo oferece um conjunto amplo de recursos, incluindo múltiplas contas, importação de arquivos, categorização automática, transações recorrentes, orçamentos, metas, relatórios, gerenciamento de patrimônio, múltiplos usuários e sincronização bancária por meio de diferentes provedores, incluindo Pluggy para bancos brasileiros. Em comparação, o UniCash busca uma experiência mais simples para o usuário final, eliminando a necessidade de self-hosting e concentrando-se na utilização local da aplicação. O catálogo de requisitos também inclui recursos de interação entre amigos e familiares que não são o foco do Securo, como metas coletivas, compartilhamento seletivo, comparação de gastos e classificação entre membros, mas esses recursos ficaram fora do MVP ([D09](decisoes.md#d09)) e não fazem parte da primeira versão. Assim, a proposta não é competir com o Securo pela quantidade de funcionalidades administrativas, mas oferecer uma experiência mais acessível e orientada ao uso cotidiano.

O Monekin é uma referência especialmente próxima do UniCash por também ser gratuito, open-source, offline-first e baseado em armazenamento local por SQLite, sem servidores e sem assinaturas. Por esse motivo, características como código aberto, gratuidade, funcionamento local, categorias, orçamentos e registro manual não serão consideradas diferenciais exclusivos do UniCash. Na primeira versão, que não inclui os grupos, a diferença em relação ao Monekin está no público e na forma de acompanhar o orçamento: semáforo de consumo dos limites ([RF37 a RF39](requisitos_funcionais.md#rf37)), conquistas pelo cumprimento de metas ([RF44 a RF46](requisitos_funcionais.md#rf44)) e um tutorial que deixa claro o que o aplicativo faz e o que não faz ([RF55](requisitos_funcionais.md#rf55)), pensados para estudantes com bolsa e famílias com renda limitada. Os recursos coletivos só passarão a diferenciar o UniCash em versões posteriores ao MVP.

O Parsa, por sua vez, parte de uma proposta centrada na conectividade bancária. O projeto utiliza uma arquitetura com armazenamento local e sincronização com um backend, oferecendo integração com Open Finance, categorização de transações, orçamentos e análises financeiras. Seu repositório descreve a solução como orientada à conexão bancária automática, buscando reduzir a necessidade de registrar cada movimentação manualmente. O UniCash se diferencia, no MVP, por priorizar o registro manual, sem exigir integração bancária para seu funcionamento. A arquitetura local-first também busca dar prioridade ao acesso e ao processamento dos dados no dispositivo, enquanto o Parsa adota a sincronização com sua infraestrutura remota. A integração com o Open Finance brasileiro poderá ser considerada em versões futuras, sem constituir uma dependência para a utilização inicial do produto.

### Diferencial do produto e hipótese de valor do MVP

Os grupos de amigos e família (CP7) diferenciam o **produto completo**, mas ficaram fora do MVP ([D09](decisoes.md#d09)). A hipótese da primeira versão está centrada no uso individual.

> **Hipótese de valor do MVP (proposta da equipe, pendente de validação com a cliente):** estudantes universitários e famílias com renda limitada mantêm o registro das próprias finanças por pelo menos quatro semanas quando o registro é rápido ([RNF27](requisitos_nao_funcionais.md)), o consumo dos limites aparece em semáforo ([RF37 a RF39](requisitos_funcionais.md#rf37)), há conquistas pelo cumprimento de metas ([RF44 a RF46](requisitos_funcionais.md#rf44)) e não é preciso criar conta nem ter internet ([RF61](requisitos_funcionais.md#rf61), [D20](decisoes.md#d20)).

| Elemento | Produto completo | MVP |
|---|---|---|
| Diferencial principal | Interação em grupos: metas coletivas, privacidade seletiva, comparação e classificação (CP7) | Registro individual sem conta e sem internet, com semáforo de limites e conquistas (CP1, CP3, CP5, CP8) |
| Como verificar | Fora do escopo desta entrega | Observação de uso por quatro semanas, conforme o protocolo proposto abaixo. |
| Situação | Fora do MVP ([D09](decisoes.md#d09)) | Hipótese proposta; métrica e prazo a confirmar com a cliente |

### Protocolo proposto para observar o uso

| Campo | Definição proposta |
| --- | --- |
| Participantes | Estudantes universitários, com atenção a estudantes bolsistas, e pessoas que organizam o orçamento da própria família com renda limitada. O tamanho da amostra e o recrutamento aguardam confirmação com a cliente. |
| Condições | Quatro semanas consecutivas com a mesma versão identificada do APK Android, no próprio aparelho e na rotina habitual. O núcleo pode ser observado no modo sem conta. Antes do início, os participantes recebem a orientação sobre armazenamento e risco de perda. O diário registra os dias de uso e as dificuldades relatadas, sem coletar valores ou detalhes das movimentações. |
| Métrica | Proporção de participantes que registrarem movimentações em pelo menos cinco dias distintos em **cada uma** das quatro semanas, sobre o total de participantes que iniciarem a observação. Informar o resultado por segmento e registrar desistências e dias sem evidência em separado. |
| Situação | Protocolo proposto. A coleta ainda não ocorreu e o patamar de sucesso aguarda confirmação. Entrevistas e testes de usabilidade ajudam a interpretar a adesão e a conferir o RNF27. |

### Base empírica da hipótese

Até esta versão, a equipe **não observou diretamente** estudantes universitários nem famílias organizando as próprias finanças. O que existe são relatos e opiniões, e não observação do comportamento:

| Fonte | O que foi obtido | Tipo de evidência |
|---|---|---|
| Cliente, Leinad Santos França ([R01](atas/posts/r01.md)) | Descrição do problema e do público-alvo | Relato da idealizadora |
| Maria Vitória, representante dos estudantes ([R05](atas/posts/r05.md), [R07](atas/posts/r07.md)) | Como usaria as metas, importação de extrato apenas opcional, consentimento para dados pessoais e cadastro sem CPF nem e-mail | Opinião de uma representante |
| Alana França, representante das famílias ([R07](atas/posts/r07.md)) | Preferência por um aplicativo que funcione sem internet e guarde os dados só no aparelho; foto do extrato considerada pouco útil | Opinião de uma representante |

Esses registros sustentam decisões de escopo, como oferecer o uso sem conta e sem internet. Os testes de fluxo e as demonstrações da primeira versão registram comportamentos do aplicativo. O [retorno de Leinad após o envio do APK](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/171#issuecomment-7548556650) registra satisfação geral com a entrega. A observação direta do uso continuado, prevista a partir de técnicas como o [diário financeiro e a entrevista contextual](cronograma.md#tecnicas-de-er-previstas-no-processo), segue sem execução comprovada. A hipótese de quatro semanas permanece em aberto.

Uma alternativa complementar, para depois da disponibilização do aplicativo, está na [proposta de avaliação pós-disponibilização](engenharia_de_requisitos.md#avaliacao-pos-disponibilizacao). A proposta foi aprovada pela cliente, conforme confirmação de Leonardo; a execução permanece pendente e não substitui o diário financeiro nem a entrevista contextual. O comprovante documental da aprovação deverá ser vinculado posteriormente.

## 2.6 Viabilidade da Proposta

A proposta é considerada viável no **contexto da disciplina**, tendo em vista o acesso aos stakeholders para levantamento e validação de requisitos, o escopo enxuto voltado para as necessidades essenciais do usuário final e a disponibilidade de tecnologias adequadas e gratuitas para o desenvolvimento da solução pela equipe.

Para garantir a viabilidade técnica, o cumprimento do prazo de desenvolvimento e a segurança da informação, o sistema possui as seguintes fronteiras de escopo estritamente definidas:

- **Ausência de transações reais**: o sistema funcionará estritamente como uma ferramenta de gestão visual e diário financeiro. Não haverá, sob nenhuma hipótese, transição de dinheiro real, pagamentos ou transferências executadas por dentro da aplicação.
- **Inserção declaratória no escopo atual**: no escopo atual, que inclui o MVP, todos os lançamentos de receitas e despesas são inseridos manualmente pelos usuários. A importação de extratos ([RF21](requisitos_funcionais.md#rf21), [RF47 a RF49](requisitos_funcionais.md#rf47)), a anexação de comprovantes ([RF50](requisitos_funcionais.md#rf50)) e a extração de dados de comprovantes ([RF60](requisitos_funcionais.md#rf60)) continuam no catálogo como possível evolução do produto, mas estão retiradas do escopo atual (*Won't have this time*), conforme a [D23](decisoes.md#d23).
- **Sem integração bancária**: o sistema não possuirá integração via API com instituições financeiras, operadoras de cartão de crédito ou com o ecossistema de Open Finance. Uma eventual importação de arquivo de extrato, se voltar ao escopo, não é integração por API: o arquivo seria escolhido e enviado pelo próprio usuário.
- **Dados Sensíveis**: a aplicação não solicitará e não armazenará dados bancários sensíveis (como senhas de banco, código de segurança de cartões ou números de contas reais), operando apenas com a representação virtual (ex: "Conta Corrente", "Carteira") criada pelo próprio usuário.

### Proteção e recuperação dos dados na primeira versão { #protecao-e-recuperacao-v100 }

No uso sem conta, as movimentações ficam no aparelho. A base local da v1.0.0 não tem criptografia própria do aplicativo (RNF25) nem bloqueio de acesso dentro do app. Quem usa apenas o armazenamento local pode perder os registros definitivamente ao perder o celular, desinstalar o aplicativo ou limpar seus dados. O backup por arquivo fica fora do MVP ([D23](decisoes.md#d23)).

A conta e a sincronização são opcionais. A recuperação por conta depende de os registros terem sido enviados com sucesso. A entrega ainda carece de evidência de envio e restauração ponta a ponta no Firebase real. Consulte o [registro de verificação da v1.0.0](fluxos_verificacao_dod.md).

Na [R10](atas/posts/r10.md), a ausência de criptografia local foi discutida como informação a comunicar, e Leinad concordou com o prazo de até 30 dias para remoção dos dados do servidor após a solicitação de exclusão da conta. A validação da compreensão sobre o risco de perda e a decisão das clientes sobre as limitações de proteção e recuperação seguem sem registro na homologação final. O [registro da #171](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/171#issuecomment-7548556650) documenta o envio do APK e o retorno geral sobre a entrega.

## 2.7 Benefícios Esperados

Os benefícios abaixo são resultados esperados do uso. A [evidência da v1.0.0](#alcance-v100) sustenta as capacidades demonstradas, enquanto os efeitos no comportamento financeiro aguardam avaliação.

- **Para o cliente:** disponibilizar uma solução de gestão financeira que atenda às necessidades identificadas durante o levantamento de requisitos, oferecendo uma ferramenta acessível para auxiliar estudantes universitários, famílias e demais usuários no controle de suas finanças. A solução também permitirá a evolução contínua do produto a partir do feedback dos usuários e da validação de novas funcionalidades ao longo do desenvolvimento.

- **Para os usuários:** proporcionar uma forma simples e intuitiva de registrar receitas e despesas, acompanhar o orçamento, visualizar indicadores financeiros e estabelecer metas de economia. Espera-se que o UniCash contribua para o desenvolvimento de hábitos financeiros mais saudáveis, reduzindo o descontrole dos gastos e auxiliando na construção de uma reserva financeira.

## Histórico de versões

| Versão | Data | Descrição | Autor |
|---|---|---|---|
| 1.0 | 06/09/2026 | Adiciona documentação para entrega 1 | Natan França |
| 1.1 | 08/09/2026 | Adiciona video e slides utilizados | Natan França |
| 1.2 | 08/09/2026 | Corrige tabela de objetivos especificos | Natan França |
| 1.3 | 22/09/2026 | Aplica correções de revisão no documento de Visão do Produto | Dante Scarpati |
| 1.4 | 22/09/2026 | Corrige formatação | Dante Scarpati |
| 1.5 | 08/10/2026 | Adiciona a secao de referencias e aprimora a secao 2.5 | Dante Scarpati |
| 1.6 | 08/10/2026 | Corrige tabela da secao 2.5 | Dante Scarpati |
| 1.7 | 13/10/2026 | Corrige a seção 2.5, adiciona requisitos e regras de negócio e adiciona o vídeo da apresentação da Unidade II | Dante Scarpati |
| 1.8 | 29/10/2026 | Atualiza stack tecnológica para Expo/React Native local-first | Bruno Duarte |
| 1.9 | 29/10/2026 | Inclui Docker e Docker Compose na stack tecnológica | Bruno Duarte |
| 1.10 | 29/10/2026 | Define Supabase para sincronização e grupos | Bruno Duarte |
| 1.11 | 30/10/2026 | Troca Supabase por Firebase na sincronização e nos grupos | Bruno Duarte |
| 1.12 | 03/11/2026 | Inclui o histórico de versões | Bruno Duarte |
| 1.13 | 05/11/2026 | Explicita a arquitetura local-first com suporte offline-first e a sincronização opcional pelo Firebase | Equipe UniCash |
| 1.14 | 12/11/2026 | Registra o estado de validação dos vínculos de CP7 e CP8 com os objetivos específicos (issue #19) | Erick Alves |
| 1.15 | 14/11/2026 | Separa o escopo atual do catálogo completo na seção 2.6, alinha a CP5 ao uso sem conta e registra a hipótese de valor do MVP (issue #16) | Bruno Duarte |
| 1.16 | 15/11/2026 | Retira os grupos do diferencial da primeira versão nos comparativos com Securo e Monekin e na conclusão da seção 2.5 e registra a base empírica da hipótese de valor do MVP (issue #16) | Bruno Duarte |
| 1.17 | 17/11/2026 | Registra na seção 2.5 a observação direta de estudantes e famílias como pendência em aberto e remove da conclusão a menção aos grupos como diferencial (issue #16) | Bruno Duarte |
| 1.18 | 09/12/2026 | Relaciona OE1 a OE4 à entrega da v1.0.0 e registra hipótese, protocolo e limites de privacidade e recuperação (issue #159). | Equipe UniCash |
| 1.19 | 08/12/2026 | Liga a hipótese de valor do MVP à proposta de avaliação pós-disponibilização, registra a aprovação da proposta pela cliente, conforme informação de Leonardo, e mantém explícita a ausência de observação direta (issue #161) | Leonardo Ramiro Alves de Oliveira |
