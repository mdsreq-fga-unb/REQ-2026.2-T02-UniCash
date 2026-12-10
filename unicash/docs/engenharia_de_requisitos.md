# 5 - ENGENHARIA DE REQUISITOS

O processo de Engenharia de Requisitos (ER) do UniCash é organizado em seis atividades, distribuídas pelas fases do DSDM:

1. **Elicitação e Descoberta:** obter necessidades, problemas e informações do domínio junto à cliente e aos usuários.
2. **Análise e Consenso:** analisar, classificar, negociar e priorizar os requisitos, chegando a decisões acordadas com a cliente.
3. **Declaração:** registrar os requisitos em uma forma definida (texto em linguagem natural, casos de uso e checklist estruturado).
4. **Representação:** produzir modelos e protótipos que tornem os requisitos compreensíveis para a equipe e para a cliente.
5. **Verificação e Validação:** verificar se os requisitos estão bem escritos e prontos, e validar se atendem às necessidades reais.
6. **Organização e Atualização:** manter o backlog e a rastreabilidade atualizados à medida que os requisitos mudam.

Nas tabelas a seguir, cada técnica informa os participantes e o critério de seleção, as entradas analisadas, o responsável e a forma de registro e de evidência. Ferramentas, artefatos e práticas de gestão do projeto que apoiam a ER, mas não são técnicas de ER, estão separados na seção 5.4.

**Participantes de referência:**

- **Cliente:** Leinad Santos França, idealizadora do produto e Embaixadora do Negócio.
- **Representantes dos segmentos:** Maria Vitória, representante dos estudantes, e Alana França, representante das famílias.
- **Usuários representativos:** pelo menos cinco estudantes universitários e três representantes de famílias em cada ciclo de validação relevante (seção 7.3). Os estudantes são selecionados entre graduandos que custeiam despesas próprias com renda limitada, com preferência por bolsistas. Os representantes de famílias são selecionados entre pessoas responsáveis pelo orçamento doméstico. Por orientação do professor, a validação também inclui pós-graduandos, indicados pela cliente ([R03](atas/posts/r03.md)). O recrutamento é feito por meio da cliente e das representantes dos segmentos.
- **Equipe:** os papéis de cada integrante estão descritos na [seção 7.1 — Composição da Equipe](interacao.md#71-composição-da-equipe).

---

## 5.1 Atividades e Técnicas de ER e DSDM/Kanban

### **Pré-projeto**

Objetivo: compreender o problema e decidir se a ideia deve seguir para o estudo de viabilidade.

| Atividade de ER | Técnica | Participantes | Entradas analisadas | Responsável | Registro e evidência |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Elicitação e Descoberta | Entrevista semiestruturada | Leinad Santos França (uma entrevista) | Ideia inicial do produto e contexto da cliente | Natan (condução) e Bruno (perguntas e transcrição) | Transcrição e registro da reunião de diagnóstico ([R01](atas/posts/r01.md)); descrição do problema (seção 1.4) |
| Análise e Consenso | Análise de causa raiz com Diagrama de Ishikawa (6M) | Equipe, com revisão da cliente | Problemas relatados na reunião de diagnóstico | Erick e Evellyn | Diagrama de Ishikawa (seção 1.4) |
| Análise e Consenso | Análise de efetividade e de escopo da ideia | Equipe e cliente | Problema, público-alvo e propostas levantadas na entrevista | Natan (Visionário) | Decisões sobre público-alvo e escopo, como o descarte da recomendação de investimentos ([R01](atas/posts/r01.md)) |
| Representação | Rich Picture e mapa de stakeholders | Equipe | Registro da reunião de diagnóstico e Diagrama de Ishikawa | Erick e Evellyn | Rich Picture (seção 1.3); stakeholders (seção 1.6) |

---

### **Viabilidade**

Objetivo: delimitar o escopo preliminar e avaliar se a equipe consegue entregá-lo no semestre.

| Atividade de ER | Técnica | Participantes | Entradas analisadas | Responsável | Registro e evidência |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Elicitação e Descoberta | Análise de soluções existentes | Equipe | Aplicativos de finanças pessoais gratuitos, pagos e open-source (como Minhas Economias, Securo, Monekin e Parsa) | Dante | Quadro comparativo (seção 2.5); discussões em [R03](atas/posts/r03.md), [R05](atas/posts/r05.md) e [R07](atas/posts/r07.md) |
| Análise e Consenso | Análise de viabilidade técnica da equipe | Sete integrantes da equipe | Respostas ao formulário de conhecimentos técnicos de cada integrante | Bruno (formulário) e Caio (Coordenador Técnico) | Formulário de conhecimentos ([R02](atas/posts/r02.md)) |
| Análise e Consenso | Análise de riscos | Equipe; Caio para os riscos técnicos | Lista preliminar de necessidades e restrições de escopo | Leonardo (Gerenciador de Timebox) e Caio (Coordenador Técnico) | Lista de riscos com probabilidade, impacto e ação de mitigação ([Riscos do projeto](riscos.md), registrada em 14/11/2026) |
| Análise e Consenso | Análise de custo/benefício por Característica de Produto | Equipe e cliente | CPs preliminares e riscos | Natan (Visionário) | Fronteiras de escopo (seção 2.6) |
| Análise e Consenso | Classificação dos requisitos em RF, RNF (URPS+ e Sommerville) e RN | Equipe | Lista preliminar de necessidades | Leonardo | Requisitos classificados nas páginas de requisitos funcionais e não funcionais |
| Declaração | Declaração em linguagem natural, com código e descrição de cada requisito | Equipe | Requisitos classificados | Leonardo; revisão de Erick e Evellyn | [Requisitos Funcionais](requisitos_funcionais.md) e [Requisitos Não Funcionais](requisitos_nao_funcionais.md) |

---

### **Fundamentos**

Objetivo: priorizar os requisitos, definir o MVP e preparar o backlog.

| Atividade de ER | Técnica | Participantes | Entradas analisadas | Responsável | Registro e evidência |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Elicitação e Descoberta | Workshop de apresentação dos requisitos às representantes dos segmentos | Leinad e Maria Vitória; Alana França informada depois | Lista de requisitos ([R04](atas/posts/r04.md)) | Natan | Contribuições registradas em [R05](atas/posts/r05.md) |
| Análise e Consenso | Priorização MoSCoW com matriz valor de negócio × esforço técnico | Leinad, Maria Vitória e Alana França para o valor de negócio, com nota de 1 a 4 e justificativa; integrantes da equipe para o esforço técnico | RF01 a RF56 | Natan (planilha) e Erick (Campeão do Produto) | Planilha de priorização ([R05](atas/posts/r05.md)); MVP definido como resultado ([Escopo do MVP](mvp.md)) |
| Declaração | Casos de uso em formato breve | Equipe | RFs priorizados como *Must have* | Leonardo | [Casos de uso](casos_de_uso.md) UC01 a UC09, escritos nos Timeboxes 3 e 4; decisão de adotar casos de uso em [R08](atas/posts/r08.md) |
| Representação | Prototipação de baixa fidelidade | Bruno; revisão da cliente | Casos de uso e decisões registradas com a cliente | Bruno | Wireframes no Figma, publicados na [página inicial](index.md#wireframes); data e validação com a cliente sem registro |
| Verificação e Validação | Revisão do escopo do MVP com a cliente e as representantes | Leinad, Maria Vitória e Alana França | MVP e documentação publicada | Natan | Escopo validado e ajustes registrados em [R07](atas/posts/r07.md) |
| Organização e Atualização | Estruturação do backlog de requisitos por CP e caso de uso | Equipe | Casos de uso e CPs | Leonardo | Backlog de requisitos em um GitHub Project separado do Kanban de atividades ([R08](atas/posts/r08.md)); matriz de rastreabilidade (seção 5.5), com versão resumida no [Escopo do MVP](mvp.md#2-matriz-de-rastreabilidade-resumida) e matriz detalhada iniciada por caso de uso na seção 5.5, com incrementos e evidências técnicas vinculados; checklists e validação ainda parcialmente consolidados |

---

### **Desenvolvimento Evolutivo**

Objetivo: refinar, validar e entregar os requisitos de cada timebox. As técnicas abaixo se repetem a cada timebox, exceto o diário financeiro, a entrevista contextual e a análise de tarefas, aplicados uma vez antes dos testes de protótipo.

| Atividade de ER | Técnica | Participantes | Entradas analisadas | Responsável | Registro e evidência |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Elicitação e Descoberta | Workshop facilitado de início de timebox | Equipe, cliente e representantes dos segmentos ligados aos CPs do timebox | Itens do backlog selecionados e feedback do timebox anterior | Bruno (Facilitador) e Leonardo | Ata com decisões e requisitos afetados (exemplo: [R03](atas/posts/r03.md)) |
| Elicitação e Descoberta | Diário financeiro, aplicado uma vez | Cinco estudantes e três representantes de famílias, durante sete dias | Formulário diário com gasto, categoria, forma de registro usada e dificuldade encontrada | Leonardo; recrutamento pela cliente e pelas representantes dos segmentos | Diários consolidados; padrões de gasto e dificuldades associados a RFs e RNFs |
| Elicitação e Descoberta | Entrevista contextual | Dois estudantes e um representante de família, escolhidos entre os participantes do diário | Observação de como o participante registra e consulta suas finanças hoje (planilha, caderno ou aplicativo) | Leonardo e Bruno | Notas de observação; lista das tarefas realizadas atualmente |
| Elicitação e Descoberta | Questionário | Estudantes e famílias recrutados pelas representantes dos segmentos | Dúvidas em aberto sobre os requisitos do timebox | Leonardo | Respostas consolidadas e requisitos ajustados |
| Análise e Consenso | Análise de tarefas | Equipe | Diários e notas das entrevistas contextuais | Bruno | Decomposição das tarefas principais (registrar despesa, consultar saldo do mês, acompanhar meta), usada nos casos de uso, nos protótipos e no roteiro do teste de protótipo |
| Análise e Consenso | Negociação e repriorização MoSCoW | Cliente e equipe | Feedback, respostas do questionário e capacidade do timebox | Erick e Leonardo | Prioridades atualizadas e registradas na ata |
| Declaração | Casos de uso detalhados (fluxo principal, fluxos alternativos, pré e pós-condições) e checklist estruturado | Leonardo, com a cliente e as representantes para definir os dados de cada funcionalidade | Casos de uso breves selecionados para o timebox | Leonardo | Casos de uso detalhados e checklist com identificador, vinculados ao caso de uso |
| Representação | Prototipação evolutiva (média fidelidade) | Bruno; consenso das telas com a cliente e as representantes conduzido por Dante | Casos de uso, checklist estruturado e resultados dos testes de protótipo | Bruno e Dante | Protótipos versionados no Figma |
| Verificação e Validação | Inspeção dos requisitos com checklist da Definition of Ready (DoR) | Toda a equipe técnica | Casos de uso e checklist estruturado | Evellyn | Checklist preenchido; caso de uso marcado como pronto |
| Verificação e Validação | Avaliação cruzada dos requisitos por outra equipe da disciplina | Equipe revisora externa; revisores internos Caio, Dante, Evellyn e Erick | Páginas de requisitos | Revisores internos | Tabela com cada feedback, decisão de aceite e justificativa ([R06](atas/posts/r06.md), [R08](atas/posts/r08.md)) |
| Verificação e Validação | Teste de protótipo com tarefas específicas | Cinco estudantes e três representantes de famílias | Roteiro de tarefas, como "registre uma despesa de xerox", "descubra quanto sobrou no mês" e "crie uma meta de reserva" | Bruno (condução; ver divergência na [seção 5.6](#tecnicas-nao-executadas-er)) e Leonardo (observação) | Taxa de conclusão, erros e comentários por tarefa; ajustes nos requisitos |
| Verificação e Validação | Revisão do incremento (*Timebox Review/Demo*) | Cliente e usuários representativos | Incremento entregue e checklist estruturado | Equipe | Registro do resultado de cada item do checklist. Demonstrações com as clientes na [R09](atas/posts/r09.md#feedback-e-encaminhamentos) e na [R10](atas/posts/r10.md#guia-da-gravacao-por-caso-de-uso), com [evidências por caso de uso](#situacao-da-validacao-por-caso-de-uso). |
| Organização e Atualização | Atualização do backlog e da matriz de rastreabilidade | Leonardo | Atas, resultados de validação e mudanças aprovadas | Leonardo; divulgação por Dante | Backlog e matriz atualizados, com histórico das mudanças |

---

### **Implantação**

Objetivo: confirmar que o MVP atende aos requisitos priorizados e consolidar a versão final dos requisitos.

| Atividade de ER | Técnica | Participantes | Entradas analisadas | Responsável | Registro e evidência |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Verificação e Validação | Verificação final com checklist estruturado | Cliente e representantes dos segmentos | Checklist estruturado de todos os casos de uso *Must have* | Equipe | Registro do resultado de cada item do checklist |
| Verificação e Validação | Verificação de cobertura pela matriz de rastreabilidade | Leonardo e Natan | Matriz de rastreabilidade | Leonardo | Confirmação de que todo requisito *Must have* tem caso de uso, checklist, incremento e validação |
| Organização e Atualização | Consolidação da linha de base dos requisitos | Erick e Evellyn | Páginas de requisitos e matriz de rastreabilidade | Erick | Versão final dos requisitos e da matriz, identificada no repositório |

---

### **Pós-projeto**

Objetivo: identificar e priorizar os próximos incrementos a partir do uso do MVP.

| Atividade de ER | Técnica | Participantes | Entradas analisadas | Responsável | Registro e evidência |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Elicitação e Descoberta | Questionário pós-implantação e entrevistas de acompanhamento | Cliente e usuários que utilizaram o MVP | Experiência de uso do MVP | Leonardo | Lista de novas necessidades |
| Análise e Consenso | Priorização MoSCoW e mapeamento de valor dos novos requisitos | Cliente e equipe | Novas necessidades e requisitos *Won't have* do MVP | Erick | Backlog de evolução priorizado |
| Organização e Atualização | Registro dos novos requisitos no backlog de evolução e na matriz de rastreabilidade | Leonardo | Novos requisitos priorizados | Leonardo | Backlog de evolução e matriz atualizados |

---

## 5.2 Métodos de Declaração de Requisitos

Os requisitos do UniCash serão declarados em diferentes níveis de detalhamento, conforme o tipo de requisito e a finalidade do registro.

| Tipo de requisito | Método de declaração | Aplicação no projeto |
| :--- | :--- | :--- |
| **Requisitos de negócio** | Texto livre em linguagem natural | Registrar o problema, os objetivos do negócio, as necessidades da cliente e o valor esperado da solução. |
| **Requisitos de usuário** | Texto livre em linguagem natural com declarações curtas | Descrever de forma simples as necessidades e capacidades esperadas pelos usuários. |
| **Requisitos de usuário** | Lista de requisitos com declarações curtas | Organizar e identificar as necessidades dos usuários para priorização, rastreabilidade e acompanhamento no Backlog. |
| **Requisitos de produto** | Casos de uso detalhados | Descrever atores, objetivos, pré-condições, pós-condições, fluxo principal, fluxos alternativos, fluxos de exceção e regras de negócio. |
| **Requisitos de produto** | Checklist estruturado | Organizar as condições objetivas, regras, resultados esperados e evidências que devem ser verificados para confirmar que o caso de uso foi implementado corretamente. |

O checklist estruturado de cada caso de uso deve conter, no mínimo, identificador, item verificável, resultado esperado, evidência, responsável pela verificação e situação (*pendente*, *atendido* ou *não atendido*).

---

## 5.3 Engenharia de Requisitos e o DSDM/Kanban

| Fases do Processo | Atividades ER | Prática / Técnica | Resultado Esperado |
| :--- | :--- | :--- | :--- |
| **Pré-projeto** | Elicitação e Descoberta | Entrevista semiestruturada com a cliente | Problema e necessidades iniciais identificados. |
| | Análise e Consenso | Análise de causa raiz (Ishikawa) e análise de efetividade e de escopo da ideia | Causas do problema mapeadas e público-alvo e escopo acordados com a cliente. |
| | Representação | Rich Picture e mapa de stakeholders | Contexto do problema e partes interessadas representados. |
| **Viabilidade** | Elicitação e Descoberta | Análise de soluções existentes | Soluções semelhantes comparadas e diferenciais identificados. |
| | Análise e Consenso | Análise de viabilidade técnica, análise de riscos, análise de custo/benefício e classificação em RF, RNF e RN | Capacidade técnica da equipe conhecida, riscos mapeados, fronteiras de escopo definidas e requisitos classificados. |
| | Declaração | Declaração em linguagem natural | Requisitos iniciais registrados com código e descrição. |
| **Fundamentos** | Elicitação e Descoberta | Workshop de apresentação dos requisitos às representantes | Requisitos conhecidos e comentados pelas representantes dos segmentos. |
| | Análise e Consenso | Priorização MoSCoW com matriz valor × esforço | Requisitos priorizados e MVP definido. |
| | Declaração | Casos de uso em formato breve | Requisitos *Must have* declarados como casos de uso vinculados aos RFs. |
| | Representação | Prototipação de baixa fidelidade | Wireframes das tarefas principais. |
| | Verificação e Validação | Revisão do escopo do MVP com a cliente e as representantes | Escopo do MVP validado. |
| | Organização e Atualização | Estruturação do backlog de requisitos por CP e caso de uso | Backlog organizado e matriz de rastreabilidade iniciada. |
| **Desenvolvimento Evolutivo** | Elicitação e Descoberta | Workshop facilitado, diário financeiro, entrevista contextual e questionário | Requisitos do timebox refinados e hábitos reais do público-alvo compreendidos. |
| | Análise e Consenso | Análise de tarefas e negociação e repriorização MoSCoW | Tarefas principais decompostas e prioridades do timebox acordadas com a cliente. |
| | Declaração | Casos de uso detalhados e checklist estruturado | Casos de uso com fluxos e itens verificáveis organizados em checklist. |
| | Representação | Prototipação evolutiva | Protótipos de média fidelidade atualizados. |
| | Verificação e Validação | Inspeção com checklist DoR, avaliação cruzada, teste de protótipo com tarefas e revisão do incremento | Casos de uso prontos para desenvolvimento e requisitos revisados e validados pelos usuários. |
| | Organização e Atualização | Atualização do backlog e da matriz de rastreabilidade | Backlog e rastreabilidade coerentes com as decisões do timebox. |
| **Implantação** | Verificação e Validação | Teste de aceitação e verificação de cobertura pela matriz | Confirmação de que os requisitos *Must have* foram entregues e aceitos. |
| | Organização e Atualização | Consolidação da linha de base dos requisitos | Versão final dos requisitos registrada. |
| **Pós-projeto** | Elicitação e Descoberta | Questionário pós-implantação e entrevistas de acompanhamento | Novas necessidades identificadas a partir do uso. |
| | Análise e Consenso | Priorização MoSCoW e mapeamento de valor | Novos requisitos priorizados. |
| | Organização e Atualização | Registro no backlog de evolução e na matriz | Backlog de evolução atualizado. |

---

## 5.4 Elementos de Apoio que Não São Técnicas de ER

Os elementos abaixo participam do processo, mas não são técnicas de Engenharia de Requisitos. Eles foram retirados das atividades da seção 5.1 e classificados conforme sua natureza.

| Elemento | Classificação | Papel no processo |
| :--- | :--- | :--- |
| Texto livre | Forma de declaração | Forma usada na técnica de declaração em linguagem natural (Viabilidade). |
| Separação em RF, RNF e RN | Análise e classificação | Tratada como técnica de classificação dentro de Análise e Consenso. |
| Definição do MVP | Resultado da priorização | Decorre da priorização MoSCoW com a matriz valor × esforço. |
| Temas, épicos e histórias | Estrutura de declaração e organização | Substituídos por casos de uso como forma de declaração e pelo backlog de requisitos organizado por CP ([R08](atas/posts/r08.md)). |
| Quadro Kanban | Ferramenta de organização e acompanhamento | Mostra o andamento das atividades no [GitHub Projects](https://github.com/orgs/mdsreq-fga-unb/projects/123/views/6); não substitui a rastreabilidade (seção 5.5). |
| Definição das timeboxes | Planejamento do projeto | Definida no cronograma, fora das atividades de ER. |
| Checklist estruturado | Verificação das condições do caso de uso | Declarado junto a cada caso de uso e usado na validação do incremento. |
| Definition of Ready (DoR) | Critério de prontidão | Usada como checklist na inspeção dos requisitos. |
| Wireframes e protótipos | Representações produzidas | Resultado da técnica de prototipação. |
| Atualização do backlog | Prática de organização e atualização | Executada ao final de cada timebox. |
| Monitoramento de WIP | Prática de gestão do fluxo | Limite de WIP definido no cronograma (controle do fluxo). |
| Análise do desenvolvimento e organização | Gestão do projeto | Discutida nas reuniões de alinhamento da equipe. |
| Retrospectiva (discussões em grupo e análise de causas) | Melhoria do processo | Realizada ao final dos timeboxes e no Pós-projeto, fora das atividades de ER. |
| Documentação | Artefato | Substituída pela consolidação da linha de base dos requisitos na Implantação. |

---

## 5.5 Rastreabilidade dos Requisitos

A rastreabilidade permite identificar a necessidade que justifica cada requisito, os objetivos para os quais ele contribui e as evidências de sua implementação e validação. A cadeia de referência é:

**Problema → Objetivo Geral (OG) → Objetivos Específicos (OE) → Características de Produto (CP) → RF/RNF → caso de uso → checklist estruturado → incremento → validação**

O objetivo geral expressa a resposta pretendida ao problema; os objetivos específicos desdobram esse objetivo em contribuições mais delimitadas. As CPs indicam as capacidades do produto que apoiam esses objetivos, e os RFs descrevem os comportamentos associados a cada capacidade. Os RNFs qualificam os RFs indicados no catálogo ou estabelecem propriedades e restrições transversais ao sistema. Portanto, um RNF transversal não precisa ter uma única CP de origem nem um caso de uso exclusivo.

Como a equipe adotou casos de uso em vez de histórias de usuário ([R08](atas/posts/r08.md)), o caso de uso ocupa na cadeia a posição da história.

| Elemento | Identificador ou referência | Onde é registrado | Relação de rastreabilidade |
| :--- | :--- | :--- | :--- |
| Problema | Seção 1.4 | [Cenário atual](cenario.md#14-identificacao-da-oportunidade-ou-problema) | Descreve as dificuldades de organização, registro e acompanhamento financeiro que motivam o produto. |
| Objetivo Geral | OG — referência à seção 2.1 | [Solução proposta](solucao.md#21-objetivo-geral-do-produto) | Responde ao problema com a proposta de auxiliar estudantes, famílias e demais usuários a organizar receitas, despesas e metas financeiras. |
| Objetivo Específico | OE1 a OE4 | [Solução proposta](solucao.md#22-objetivos-especificos-oe-do-produto) | Desdobra o objetivo geral em registro e acompanhamento, planejamento, compreensão das informações e incentivo à organização financeira. |
| Característica de Produto | CP1 a CP8 | [Solução proposta](solucao.md#23-caracteristicas-de-produto-mapeadas-com-os-objetivos-especificos-do-produto) | As colunas de contribuição principal e secundária indicam os OEs apoiados por cada CP. O estado de validação desses vínculos está na subseção "Estado de validação dos vínculos com os objetivos". |
| Requisito funcional | RFxx | [Requisitos Funcionais](requisitos_funcionais.md) | A coluna **Característica de Produto** identifica a CP de origem. |
| Requisito não funcional | RNFxx | [Requisitos Não Funcionais](requisitos_nao_funcionais.md) | A coluna **Aplica-se a** identifica os RFs qualificados ou a aplicação transversal ao sistema, com suas exceções. |
| Caso de uso | UCxx | [Casos de uso](casos_de_uso.md) e [backlog de casos de uso](https://github.com/orgs/mdsreq-fga-unb/projects/130) | Identifica os RFs atendidos, os requisitos relacionados, os RNFs e as regras que condicionam os fluxos. |
| Checklist estruturado | UCxx-CKy, conforme o padrão previsto | Backlog de requisitos, junto ao caso de uso | Deve identificar o item verificável, o resultado esperado, a evidência e o requisito avaliado. A identificação e a cobertura completas ainda precisam ser consolidadas. |
| Incremento | Timebox, pull request e versão | Repositório | Deve identificar os casos de uso e itens do checklist implementados, com referência ao código e aos testes correspondentes. |
| Validação | Data, versão avaliada e registro da revisão | Ata da revisão do incremento ou da verificação final | Deve registrar o resultado por item do checklist, a evidência e os participantes, distinguindo atendimento, não atendimento e pendência. |

### Vínculos já disponíveis

Os vínculos estão distribuídos entre os documentos de origem e a consulta do site:

- **Problema, OG e OEs:** o problema está na seção 1.4 do Cenário; o objetivo geral e seus desdobramentos estão nas seções 2.1 e 2.2 da Solução Proposta.
- **OE → CP:** a seção 2.3 da Solução Proposta registra a contribuição principal e secundária de cada CP. A existência desse vínculo documentado não substitui a confirmação com a cliente: os vínculos de CP7 e CP8 estão documentados, mas pendentes de confirmação (ver "Estado de validação dos vínculos com os objetivos").
- **CP → RF e RF ↔ RNF:** as tabelas dos catálogos registram as associações. A [matriz resumida do MVP](mvp.md#2-matriz-de-rastreabilidade-resumida) organiza as relações RF–RNF do recorte selecionado.
- **Casos de uso → requisitos:** UC01 a UC16 estão publicados, com fluxos e referências a requisitos e regras. Essa publicação não comprova, por si só, cobertura de todos os RFs do MVP, implementação ou aceite; a cobertura por caso de uso está na subseção "Matriz detalhada por caso de uso".
- **Consulta dos vínculos:** o [catálogo](consulta/index.md) e o [grafo de rastreabilidade](consulta/rastreabilidade.md) apresentam relações extraídas dos documentos. As páginas individuais permitem consultar CPs, RFs, RNFs, regras e casos de uso relacionados. Os vínculos com objetivos continuam registrados na Solução Proposta; não se presume que toda a cadeia esteja representada no grafo.

**Exemplo de percurso já documentado:** a dificuldade de registrar e acompanhar as finanças (Cenário, seção 1.4) motiva o objetivo geral de organização financeira (Solução, seção 2.1). O OE1 desdobra esse objetivo ao tratar do registro e acompanhamento de receitas e despesas. A CP1 contribui principalmente para OE1 e secundariamente para OE3. O RF07 - Registrar receita pertence à CP1 e é detalhado no fluxo de registro da UC01 — Gerenciar receitas. Entre os RNFs específicos associados ao RF07 estão RNF04 (validação dos campos), RNF05 (integridade da operação) e RNF35 (durabilidade local). Esse percurso pode ser conferido nas fontes indicadas e no [catálogo de consulta](consulta/index.md).

### Estado de validação dos vínculos com os objetivos

Os vínculos entre CP e OE são propostas da equipe registradas na Solução Proposta (seção 2.3). Um vínculo só passa a "Confirmado" quando uma ata registra a confirmação pela cliente.

| CP | OE principal | OE secundário | Onde está documentado | Estado de validação | Evidência de validação |
| :--- | :--- | :--- | :--- | :--- | :--- |
| CP7 — Colaboração em grupo de amigos ou família | OE4 | OE2 | [Solução proposta, seção 2.3](solucao.md#23-caracteristicas-de-produto-mapeadas-com-os-objetivos-especificos-do-produto) | **Proposto: pendente de confirmação pela cliente** | Nenhuma. A [R07](atas/posts/r07.md) registra apenas que os grupos ficam fora do MVP e não confirma o vínculo. |
| CP8 — Engajamento e incentivo ao cumprimento de metas | OE4 | OE2 | [Solução proposta, seção 2.3](solucao.md#23-caracteristicas-de-produto-mapeadas-com-os-objetivos-especificos-do-produto) | **Proposto: pendente de confirmação pela cliente** | Nenhuma. |

Os vínculos de CP1 a CP6 não constam entre os pontos pendentes de validação da página de [Requisitos Funcionais](requisitos_funcionais.md#pontos-para-validacao).

### Matriz detalhada por caso de uso

A matriz apresenta uma linha por caso de uso. Os checklists das issues de implementacao e os criterios de aceitacao publicados nos casos de uso constituem as referencias existentes para o detalhamento por item verificavel. O OG e comum a todas as linhas. A coluna CP para OE segue a secao 2.3 da Solucao Proposta. A ausencia de evidencia deve permanecer explicitamente registrada.

| UC | Item do backlog | RFs atendidos | CP → OE principal | Checklist | Incremento | Testes | Validação |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| [UC01 — Gerenciar receitas](casos_de_uso.md#uc01-gerenciar-receitas) | [#28](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/28) | RF07, RF08, RF09, RF10 | CP1 → OE1 | Consultar issue de implementacao; cobertura por item a consolidar | [PR #48](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/48), integrado na `develop` | Consultar evidencias tecnicas do [PR #48](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/48) | Feedback positivo nas demonstrações; aprovação atribuída pela equipe; homologação formal não comprovada. [Evidência por caso de uso](#validacao-uc01). |
| [UC02 — Gerenciar despesas](casos_de_uso.md#uc02-gerenciar-despesas) | [#29](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/29) | RF15, RF16, RF17, RF18 | CP1 → OE1 | Checklist da [#29](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/29) existente; evidências parcialmente consolidadas | [PR #55](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/55) e [PR #73](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/73), integrados na `develop` | [PR #55](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/55): 574 testes aprovados na rodada relatada; integração posterior com categorias no [PR #73](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/73) | Feedback positivo nas demonstrações; aprovação atribuída pela equipe; homologação formal não comprovada. [Evidência por caso de uso](#validacao-uc02). |
| [UC03 — Consultar resumo financeiro](casos_de_uso.md#uc03-consultar-resumo-financeiro) | [#30](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/30) | RF11, RF40 | CP4 → OE3 | Consultar issue de implementacao; cobertura por item a consolidar | [PR #69](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/69), integrado na `develop` em 24/11/2026 | Consultar evidencias tecnicas do [PR #69](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/69) | Feedback positivo nas demonstrações; aprovação atribuída pela equipe; homologação formal não comprovada. [Evidência por caso de uso](#validacao-uc03). |
| [UC04 — Gerenciar saldo mensal](casos_de_uso.md#uc04-gerenciar-saldo-mensal) | [#31](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/31) | RF34, RF35 | CP4 → OE3 | Consultar issue de implementacao; cobertura por item a consolidar | [PR #68](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/68), integrado na `develop` | Consultar evidencias tecnicas do [PR #68](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/68) | Feedback positivo nas demonstrações; aprovação atribuída pela equipe; homologação formal não comprovada. [Evidência por caso de uso](#validacao-uc04). |
| [UC05 — Monitorar limites de gastos](casos_de_uso.md#uc05-monitorar-limites-de-gastos) | [#32](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/32) | RF37, RF38 | CP3 → OE2 | Consultar issue de implementacao; cobertura por item a consolidar | [PR #118](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/118), integrado na `develop` | Consultar evidencias tecnicas do [PR #118](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/118) | Feedback positivo nas demonstrações; aprovação atribuída pela equipe; homologação formal não comprovada. Recebimento do alerta em aparelho ainda por verificar. [Evidência por caso de uso](#validacao-uc05). |
| [UC06 — Gerenciar categorias](casos_de_uso.md#uc06-gerenciar-categorias) | [#43](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/43) | RF19; RF65, RF66 e RF67 (propostos) | CP2 → OE2 | Checklist da [#43](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/43) parcial; issue fechada; pendências de validação não equivalem a itens concluídos | [PR #58](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/58) + [PR #73](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/73), integrados à `develop` no merge [9e373e9](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/9e373e9); Complementado pelo [PR #76](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/76), integrado em 22/11/2026; migrations 001–007, categorias/despesas, sincronização e tombstones | `mobile/tests/service/categorias.test.ts`, `tests/db/schema.test.ts`, `tests/db/migrations.test.ts`, `tests/service/sync.test.ts`, `tests/rules/firestore.rules.test.ts` — 1.153 testes/63 suítes, 90 de migrations e 57 de Rules; CI [44703149839](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/actions/runs/44703149839) 2/2 e pós-merge [44704829462](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/actions/runs/44704829462) 2/2; [PR #76](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/76): 1.242 testes em 68 suítes e 70 testes de Security Rules relatados no PR #76; smoke local em Expo Go Android, sem comprovacao de autenticacao e sincronizacao real | Feedback positivo nas demonstrações; aprovação atribuída pela equipe; homologação formal não comprovada. A #43 ainda registra a situação anterior da homologação. [Evidência por caso de uso](#validacao-uc06). |
| [UC07 — Consultar evolução mensal](casos_de_uso.md#uc07-consultar-evolucao-mensal) | [#44](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/44) | RF68 (proposto) | CP4 → OE3 | Consultar issue de implementacao; cobertura por item a consolidar | [PR #122](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/122), integrado na `develop` | Consultar evidencias tecnicas do [PR #122](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/122) | Feedback positivo nas demonstrações; aprovação atribuída pela equipe; homologação formal não comprovada. [Evidência por caso de uso](#validacao-uc07). |
| [UC08 — Gerenciar saldo inicial](casos_de_uso.md#uc08-gerenciar-saldo-inicial) | [#45](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/45) | RF35 (proposto, inclui saldo inicial e mes de referencia conforme D30) | CP4 → OE3 | Consultar issue de implementacao; cobertura por item a consolidar | [PR #119](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/119), integrado na `develop` | Consultar evidencias tecnicas do [PR #119](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/119) | Feedback positivo nas demonstrações; aprovação atribuída pela equipe; homologação formal não comprovada. [Evidência por caso de uso](#validacao-uc08). |
| [UC09 — Monitorar consumo por categoria](casos_de_uso.md#uc09-monitorar-consumo-por-categoria) | [#46](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/46) | RF39 | CP3 → OE2 | Consultar issue de implementacao; cobertura por item a consolidar | [PR #80](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/80), integrado na `develop` | Consultar evidencias tecnicas do [PR #80](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/80) | Feedback positivo nas demonstrações; aprovação atribuída pela equipe; homologação formal não comprovada. [Evidência por caso de uso](#validacao-uc09). |
| [UC10 — Autenticar usuário](casos_de_uso.md#uc10-autenticar-usuario) | [Backlog](https://github.com/orgs/mdsreq-fga-unb/projects/130) | RF01, RF02, RF06, RF31 | CP5 → OE1 | pendente de consolidacao | [PR #81](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/81), integrado na `develop` | Consultar evidencias do [PR #81](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/81) | Feedback positivo nas demonstrações; aprovação atribuída pela equipe; homologação formal não comprovada. [Evidência por caso de uso](#validacao-uc10). |
| [UC11 — Gerenciar perfil](casos_de_uso.md#uc11-gerenciar-perfil) | [Backlog](https://github.com/orgs/mdsreq-fga-unb/projects/130) | RF03, RF04, RF05 | CP5 → OE1 | pendente de consolidacao | [PR #135](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/135), integrado na `develop`; [PR #137](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/137), integrado no merge `14e98b7` | Consultar evidencias do [PR #135](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/135) | Feedback positivo nas demonstrações; aprovação atribuída pela equipe; homologação formal não comprovada. [Evidência por caso de uso](#validacao-uc11). |
| [UC12 — Gerenciar metas financeiras](casos_de_uso.md#uc12-gerenciar-metas-financeiras) | [Backlog](https://github.com/orgs/mdsreq-fga-unb/projects/130) | RF12, RF13, RF14, RF20, RF36 | CP3 → OE2 | pendente de consolidacao | [PR #120](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/120), integrado na `develop` | Consultar evidencias do [PR #120](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/120) | Feedback positivo nas demonstrações; aprovação atribuída pela equipe; homologação formal não comprovada. [Evidência por caso de uso](#validacao-uc12). |
| [UC13 — Acompanhar conquistas e pontuação](casos_de_uso.md#uc13-acompanhar-conquistas-e-pontuacao) | [Backlog](https://github.com/orgs/mdsreq-fga-unb/projects/130) | RF44, RF45, RF46 | CP8 → OE4 (pendente de confirmacao pela cliente) | pendente de consolidacao | [PR #132](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/132), integrado na `develop` | Consultar evidencias do [PR #132](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/132) | Feedback positivo nas demonstrações; aprovação atribuída pela equipe; homologação formal não comprovada. [Evidência por caso de uso](#validacao-uc13). |
| [UC14 — Configurar notificações](casos_de_uso.md#uc14-configurar-notificacoes) | [Backlog](https://github.com/orgs/mdsreq-fga-unb/projects/130) | RF58 | CP6 → OE1 | pendente de consolidacao | [PR #127](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/127), integrado na `develop` | Consultar evidencias do [PR #127](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/127) | Avaliação em aparelho e aceite das clientes pendentes. [Evidência por caso de uso](#validacao-uc14). |
| [UC15 — Consultar tutorial inicial](casos_de_uso.md#uc15-consultar-tutorial-inicial) | [Backlog](https://github.com/orgs/mdsreq-fga-unb/projects/130) | RF55 | CP6 → OE1 | pendente de consolidacao | [PR #117](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/117), integrado na `develop` | Consultar evidencias do [PR #117](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/117) | Feedback positivo nas demonstrações; aprovação atribuída pela equipe; homologação formal não comprovada. [Evidência por caso de uso](#validacao-uc15). |
| [UC16 — Acompanhar sincronização](casos_de_uso.md#uc16-acompanhar-sincronizacao) | [Backlog](https://github.com/orgs/mdsreq-fga-unb/projects/130) | RF62, RF59 | CP6 → OE1; CP1 → OE1 | pendente de consolidacao | [PR #121](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/121), integrado na `develop` | Consultar evidencias do [PR #121](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/121) | Feedback positivo nas demonstrações; aprovação atribuída pela equipe; homologação formal não comprovada. Sincronização real ainda por comprovar. [Evidência por caso de uso](#validacao-uc16). |

**Integração à `main` e à versão entregue:** a coluna **Incremento** identifica a integração na `develop`. O PR #154, mesclado em 30/11/2026, 22:12 BRT, integrou os 16 UCs à `main`; a release `v1.0.0` foi publicada em 01/12/2026, 09:43 BRT, e a tag aponta para o commit de 01/12/2026, 09:30 BRT; a data de criação ou publicação da tag não está comprovada. Todos os merge commits principais listados nesta matriz são ancestrais da tag `v1.0.0`, verificado por `git merge-base --is-ancestor`. A publicação na `main` não equivale a homologação nem comprova a correspondência entre o APK, o build EAS e o commit da tag. O detalhamento está em [Processo, timeboxes e versão entregue](processo_e_entrega.md).

**Cobertura documental dos RFs do MVP:** Os UC10 a UC16 passaram a documentar conta, perfil, metas, gamificacao, notificacoes, tutorial e sincronizacao. A cobertura deve ser conferida pelos requisitos funcionais declarados em cada caso de uso. Permanecem pendentes de conciliacao os vinculos explicitos de RF32, RF33, RF41, RF42 e RF61. A existencia de um fluxo relacionado nao comprova a cobertura integral do requisito.

**Pendências de rastreabilidade registradas:**

- O RF68 foi formalizado como proposta na CP4, com origem documental no UC07, RN12 e issue #44. A implementacao possui evidencia no PR #122. A prioridade no MVP e o aceite da proposta devem ser confirmados pela equipe e pela cliente.
- Os checklists existentes nas issues e os criterios publicados nos casos de uso podem ser reutilizados. A correspondencia individual entre item, fluxo, requisito e evidencia permanece em consolidacao.
- Existem evidências de testes técnicos nos PRs de implementação. A homologação e o aceite da cliente devem ser comprovados separadamente.

### Conciliação das issues de implementação

Consulta realizada em 30/11/2026 (issue #91), com evidências posteriores incorporadas em 09/12/2026.

| Caso de uso | Evidência | Encaminhamento |
| --- | --- | --- |
| UC02 | [#29](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/29) fechada; PRs #55 e #73 integrados | Consolidar o checklist com as evidências de cada item, sem presumir aceite |
| UC06 | [#43](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/43) fechada; PRs #58 e #76 integrados; [#142](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/142) registra a publicação das Rules e a sincronização real | Consolidar o recálculo de indicadores e alertas (UC05/UC09), a migração nativa com inspeção de `user_version` e o registro de aprovação na #43, detalhando a faixa percentual da #71 se aplicável. O alcance da #142 não cobre a fila de exclusão nem as preferências de notificação. |
| UC05 e UC09 | PRs #118 e #80 integrados | Verificar os cenários de integração com UC02 e UC06 |
| UC10 e UC16 | PRs #81 e #121 integrados; [#142](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/142) registra envio, restauração e convergência em seis UCs | A autenticação foi corrigida na R10; restam preferências de notificação, isolamento entre contas e validação em aparelho. A #142 não cobre a fila de exclusão nem a homologação. |
| UC12 e UC15 | [R09](atas/posts/r09.md); UC15 com textos revisados e evidências registradas | Registrar feedback, ajustes e resultados da revalidação; o aceite dos textos do UC15 permanece pendente |

A [#151](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/151) registra a execução bem-sucedida da fila de exclusão do UC11, com dois pedidos removidos e zero falhas na execução. Isso não altera a validação do UC10/UC16 nem comprova prazos, backups ou homologação.

O fechamento administrativo de uma issue, a integração
de um PR, os testes automatizados e a homologação
são evidências distintas.

A integração das dependências não comprova
que os cenários conjuntos foram executados. Os itens sem
evidência permanecem pendentes, mesmo quando a issue
está fechada.

As pendências devem permanecer rastreáveis na issue
original ou em uma issue de continuidade vinculada, com
responsável, critério de conclusão e evidência.

### Conciliacao da cobertura funcional - Issue #86

**Data:** 30/11/2026.

A conferencia dos requisitos declarados nos UC10
a UC16 identifica os seguintes vinculos diretos:

| Caso de uso | RFs principais | CP | Evidencia de incremento |
| --- | --- | --- | --- |
| UC10 | RF01, RF02, RF06, RF31 | CP5 | PR #81 |
| UC11 | RF03, RF04, RF05 | CP5 | PR #135 |
| UC12 | RF12, RF13, RF14, RF20, RF36 | CP3 | PR #120 |
| UC13 | RF44, RF45, RF46 | CP8 | PR #132 |
| UC14 | RF58 | CP6 | PR #127 |
| UC15 | RF55 | CP6 | PR #117 |
| UC16 | RF59, RF62 | CP1, CP6 | PR #121 |

Os vinculos acima foram conferidos no catalogo
de casos de uso. Os incrementos e as respectivas
evidencias estao referenciados na matriz detalhada.

A existencia de um vinculo documental nao implica
cobertura integral, aprovacao da regra ou homologacao.

#### Requisitos com cobertura parcial ou indireta

| RF | Origem | Fluxo relacionado | Encaminhamento |
| --- | --- | --- | --- |
| RF32 | CP1, R03 | UC01 e UC02, recorrencia | Consolidar vinculo explicito e verificar periodicidade |
| RF33 | CP1, R03 | UC01 e UC02, edicao de ocorrencia | Relacionar criterios e testes de escopo da alteracao |
| RF41 | CP4, R01 e D21 | UC03, relacionado | Verificar cobertura do grafico de despesas |
| RF42 | CP4, R04 e D21 | UC03, relacionado | Verificar percentuais e estado sem despesas |
| RF61 | CP5, D10, D12 e D20 | UC10, UC15 e UC16; funcionalidades locais | Consolidar verificacao transversal do modo sem conta |
| RF35 | CP4, R03, D21 e D30 | UC04 e UC08 | Cobertura declarada; validar nova redacao e recalculos |
| RF68 | CP4, UC07 e RN12 | UC07; relacionado ao UC03 | Formalizado como proposta; validar prioridade e aceite |

RF35 contempla dois objetivos complementares:
apresentar o saldo anterior no UC04 e permitir
informar o saldo inicial com mes de referencia
no UC08.

Nao se identifica necessidade de um novo codigo
para o saldo inicial na redacao atual do RF35.
A proposta D30 ainda requer validacao.

RF68 trata da comparacao mensal de receitas e
despesas, diferentemente do RF41, que trata
da distribuicao das despesas por categoria.

A associacao do RF68 a CP4 segue a natureza
de consulta e resumo financeiro do UC07.
O PR #122 constitui evidencia de construcao,
nao evidencia de origem em uma entrevista
ou de aceite da cliente.

Os RFs retirados devem permanecer identificados
como retirados, e os requisitos fora do MVP
nao devem ser contabilizados como lacunas
de implementacao do MVP atual.

#### Reutilizacao dos checklists existentes

Proposta de convencao para consolidacao da
rastreabilidade sem duplicar listas:

1. Utilizar o item existente na issue de
   implementacao como referencia verificavel.
2. Registrar a issue, a secao do checklist
   e o texto do item correspondente.
3. Relacionar o item ao fluxo principal,
   alternativo, excecao ou regra aplicavel.
4. Associar os RFs, RNFs e RNs efetivamente
   verificados pelo item.
5. Registrar o PR, a versao e a evidencia
   de teste correspondente.
6. Manter separadamente o estado de verificacao
   tecnica e o estado de validacao externa.

Quando ja existir um identificador de criterio
de aceitacao no caso de uso, reutiliza-lo.

Os identificadores UCxx-CKy podem ser utilizados
como referencias auxiliares, caso a equipe
adote essa convencao, sem exigir uma segunda
lista de verificacao.

A marcacao de um item na issue nao substitui
a evidencia de sua verificacao.

#### Evidencias tecnicas e validacao externa

| Evidencia | Recorte | Interpretacao |
| --- | --- | --- |
| PR #58 e PR #73 | UC06 e integracao com UC02 | Incremento integrado e testes do recorte correspondente |
| PR #76 | UC06, categorias e sincronizacao | 1242 testes em 68 suites e 70 testes de Security Rules relatados |
| Smoke do PR #76 | Expo Go Android | Evidencia local; nao comprova sincronizacao real |
| PR #122 | UC07 | Incremento integrado; consultar testes do PR |
| PR #119 | UC08 | Incremento integrado; validar compatibilidade com D30 |
| [R09](atas/posts/r09.md#feedback-e-encaminhamentos) | Demonstração de 29/11/2026 | Feedback da primeira apresentação |
| [R10](atas/posts/r10.md#guia-da-gravacao-por-caso-de-uso) | Demonstração de 30/11/2026 | Retomada dos fluxos e discussão de regras. [Situação da validação por caso de uso](#situacao-da-validacao-por-caso-de-uso). |

As contagens de testes correspondem aos
respectivos incrementos e nao devem ser somadas
como se representassem testes independentes.

A verificacao tecnica do UC06 nao elimina
as pendencias de sincronizacao real, migracao
nativa, integracao com UC05 e UC09 e homologacao.

A ausencia de aceite da cliente nao significa
ausencia de testes tecnicos.

A convencao dos checklists e a formalizacao
do RF68 devem ser revisadas pela equipe.
A rastreabilidade individual de todos os itens
e a validacao externa permanecem pendentes.

### Continuidade até a implementação e a validação

Os casos de uso UC01 a UC16 já existem e a matriz detalhada foi iniciada por caso de uso; a consolidação da rastreabilidade por item do checklist, incremento, testes e validação permanece parcial.

### Situação da validação por caso de uso

A equipe atribuiu aprovação a 15 dos 16 casos de uso com base nos feedbacks positivos registrados nas atas [R09](atas/posts/r09.md#feedback-e-encaminhamentos) (29/11/2026) e [R10](atas/posts/r10.md#guia-da-gravacao-por-caso-de-uso) (30/11/2026). Essa atribuição é uma leitura da equipe sobre as demonstrações; não é homologação formal dos fluxos completos, aceite da versão final por commit ou APK, nem cumprimento comprovado dos níveis 2 e 3 do DoD. O UC14 (Configurar notificações) segue sem avaliação em aparelho e sem aceite das clientes. A tabela abaixo reúne os trechos localizados nas atas e a situação registrada por caso de uso.

Em 30/11/2026, 22:12 BRT, o PR #154 integrou os 16 casos de uso à branch `main`, incluindo o UC14 (Configurar notificações), cujo teste de aceitação pelas clientes (UAT) em aparelho ficou pendente. A presença dos incrementos na `main` e na tag `v1.0.0` foi verificada por ancestralidade de commits; isso é integração técnica, não homologação. A release foi publicada em 01/12/2026, 09:43 BRT, e disponibiliza um APK; a tag aponta para o commit de 01/12/2026, 09:30 BRT; a data de criação ou publicação da tag não está comprovada. A correspondência entre o APK, o build EAS e o commit da tag não está comprovada. A coluna de commits identifica os incrementos no repositório. As atas não identificam a versão ou o commit exibido em cada sessão. O recrutamento de estudantes e representantes de famílias para o teste estruturado não ocorreu. O detalhamento está em [Processo, timeboxes e versão entregue](processo_e_entrega.md).

**Leitura da tabela:** a coluna **Evidência** identifica a sessão e o trecho localizado; a coluna **Situação** registra o feedback, a aprovação atribuída pela equipe e o limite da homologação. Ela não declara aceite da versão final.

| Caso de uso | Commit do incremento | Evidência | Situação |
| --- | --- | --- | --- |
| <span id="validacao-uc01"></span>UC01 — Receitas | [`1bc4f74`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/1bc4f74) | [R09](atas/posts/r09.md#feedback-e-encaminhamentos) · 11:09–13:22, demonstração da recorrência e avaliação positiva das opções. O [DoD técnico de 16/11](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/28#issuecomment-6851833585) registra os níveis 2 e 3 como pendentes. | Feedback positivo nas demonstrações; aprovação atribuída pela equipe; homologação formal não comprovada. |
| <span id="validacao-uc02"></span>UC02 — Despesas | [`9365fc2`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/9365fc2) | [R09](atas/posts/r09.md#feedback-e-encaminhamentos) · 14:19–15:58 e 17:48–21:42, recorrência, edição e filtros. Maria Vitória elogiou a seleção de mais de uma classificação. | Feedback positivo nas demonstrações; aprovação atribuída pela equipe; homologação formal não comprovada. |
| <span id="validacao-uc03"></span>UC03 — Resumo financeiro | [`e0ae6a2`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/e0ae6a2) | [R09](atas/posts/r09.md#feedback-e-encaminhamentos) · 32:43 e 34:41–35:01, sugestões de cores e ícones. [R10](atas/posts/r10.md#guia-da-gravacao-por-caso-de-uso) · 11:22–12:27 e 26:13–27:32, ajustes demonstrados e preferência de Leinad pelo calendário. | Feedback positivo nas demonstrações; aprovação atribuída pela equipe; homologação formal não comprovada. |
| <span id="validacao-uc04"></span>UC04 — Saldo mensal | [`272c0de`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/272c0de) | [R09](atas/posts/r09.md#feedback-e-encaminhamentos) · 24:37–27:05, a equipe simulou gastos acima da receita a pedido de Leinad e mostrou o aviso de saldo negativo. | Feedback positivo nas demonstrações; aprovação atribuída pela equipe; homologação formal não comprovada. |
| <span id="validacao-uc05"></span>UC05 — Limites de gastos | [`1a7de90`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/1a7de90) | [R09](atas/posts/r09.md#feedback-e-encaminhamentos) · 27:06–29:50, tentativa de alerta sem confirmação de recebimento. [R10](atas/posts/r10.md#guia-da-gravacao-por-caso-de-uso) · 01:59–05:51, concordância sobre alertas para metas de gasto. | Feedback positivo nas demonstrações; aprovação atribuída pela equipe; homologação formal não comprovada. Recebimento do alerta em aparelho ainda por verificar. |
| <span id="validacao-uc06"></span>UC06 — Categorias | [`8d44d97`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/8d44d97) | [R09](atas/posts/r09.md#feedback-e-encaminhamentos) · 33:08–33:51 e 35:09, cadastro, limite e uso em despesa. [R10](atas/posts/r10.md#guia-da-gravacao-por-caso-de-uso) · 26:13–27:32, ícones padrão e atalho. | Feedback positivo nas demonstrações; aprovação atribuída pela equipe; homologação formal não comprovada. A #43 ainda registra a situação anterior da homologação. |
| <span id="validacao-uc07"></span>UC07 — Evolução mensal | [`184cc0b`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/184cc0b) | [R09](atas/posts/r09.md#feedback-e-encaminhamentos) · 13:34–14:19, a equipe apresentou a evolução mensal. | Feedback positivo nas demonstrações; aprovação atribuída pela equipe; homologação formal não comprovada. |
| <span id="validacao-uc08"></span>UC08 — Saldo inicial | [`004d575`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/004d575) | [R10](atas/posts/r10.md#guia-da-gravacao-por-caso-de-uso) · 34:50–35:18, cadastro e reflexo no saldo do mês anterior. | Feedback positivo nas demonstrações; aprovação atribuída pela equipe; homologação formal não comprovada. |
| <span id="validacao-uc09"></span>UC09 — Consumo por categoria | [`8994933`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/8994933) | [R09](atas/posts/r09.md#feedback-e-encaminhamentos) · 30:23–31:48, Leinad elogiou os valores e percentuais no gráfico. | Feedback positivo nas demonstrações; aprovação atribuída pela equipe; homologação formal não comprovada. |
| <span id="validacao-uc10"></span>UC10 — Autenticação | [`504cfe0`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/504cfe0) | [R09](atas/posts/r09.md#feedback-e-encaminhamentos) · 35:24–37:36, cadastro e entrada falharam. [R10](atas/posts/r10.md#guia-da-gravacao-por-caso-de-uso) · 29:50–34:36, cadastro, verificação de e-mail e recuperação de senha demonstrados. | Feedback positivo nas demonstrações; aprovação atribuída pela equipe; homologação formal não comprovada. |
| <span id="validacao-uc11"></span>UC11 — Perfil | [`29d635f`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/29d635f), [`14e98b7`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/14e98b7) | [R10 — Perfil e conta](atas/posts/r10.md#perfil-uc11) · 30:23–30:32, saída da conta demonstrada pelo Perfil; 32:29–32:42, indicação do caminho para trocar a senha; 41:13–41:55, Leinad concordou com o prazo de até 30 dias para remover os dados do servidor. | Feedback positivo nas demonstrações; aprovação atribuída pela equipe; homologação formal não comprovada. |
| <span id="validacao-uc12"></span>UC12 — Metas financeiras | [`11f917b`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/11f917b), [`90dba6c`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/90dba6c) | [R09](atas/posts/r09.md#feedback-e-encaminhamentos) · 23:24–23:36 e 37:57–38:02, dúvidas sobre investimento. [R10](atas/posts/r10.md#guia-da-gravacao-por-caso-de-uso) · 19:33–21:21 e 28:16–30:24, aporte manual e progresso demonstrados. | Feedback positivo nas demonstrações; aprovação atribuída pela equipe; homologação formal não comprovada. |
| <span id="validacao-uc13"></span>UC13 — Conquistas e pontuação | [`6059256`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/6059256) | [R09](atas/posts/r09.md#feedback-e-encaminhamentos) · 00:57–01:32, avaliação positiva da proposta de selos. [R10](atas/posts/r10.md#guia-da-gravacao-por-caso-de-uso) · 21:24–24:49, 28:16–30:24 e 37:47–39:39, discussão sobre recompensas simbólicas e níveis e demonstração do selo de primeira meta concluída. | Feedback positivo nas demonstrações; aprovação atribuída pela equipe; homologação formal não comprovada. |
| <span id="validacao-uc14"></span>UC14 — Notificações | [`e555f85`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/e555f85) | [R09](atas/posts/r09.md#feedback-e-encaminhamentos) · 27:06–29:50, controles apresentados. [R10](atas/posts/r10.md#guia-da-gravacao-por-caso-de-uso) · 39:42–41:11, concordância sobre ativar avisos na criação de metas com opção de desativar. | Avaliação em aparelho e aceite das clientes pendentes. |
| <span id="validacao-uc15"></span>UC15 — Tutorial inicial | [`d22d3d3`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/d22d3d3) | [R09](atas/posts/r09.md#feedback-e-encaminhamentos) · 03:34–04:22, avaliação positiva do tutorial opcional. [R10](atas/posts/r10.md#guia-da-gravacao-por-caso-de-uso) · 32:02–32:29, opção de pular demonstrada. | Feedback positivo nas demonstrações; aprovação atribuída pela equipe; homologação formal não comprovada. |
| <span id="validacao-uc16"></span>UC16 — Sincronização | [`ed92b6b`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/ed92b6b) | [R09](atas/posts/r09.md#feedback-e-encaminhamentos) · 17:48–21:42, lista de pendências apresentada e acesso em outro aparelho explicado. | Feedback positivo nas demonstrações; aprovação atribuída pela equipe; homologação formal não comprovada. Sincronização real ainda por comprovar. |

Para cada sessão de validação, registrar data, participantes, versão apresentada, itens avaliados, decisão e link da evidência, indicando os dados que estiverem ausentes.

Quando não houver critério identificado, implementação ou validação registrada, o campo correspondente deve indicar a pendência. Relações no catálogo, checklists de prontidão e inclusão no MVP não equivalem à entrega. A prontidão é avaliada pela [Definition of Ready](dor_dod.md), com registros em [Evidências da DoR](evidencias_dor.md); a conclusão e o aceite dependem das evidências previstas na Definition of Done.

**Regras de manutenção:**

- Manter o OG e os OEs coerentes com o problema e conferir os vínculos OE–CP quando os objetivos ou o escopo mudarem.
- Alterar o estado de validação de um vínculo OE–CP para "Confirmado" somente com registro em ata.
- Nenhum RF é incluído sem uma CP associada, e nenhum caso de uso é incluído sem os RFs que atende.
- Manter as associações RF–RNF coerentes com a coluna **Aplica-se a**, preservando as exceções, a situação dos requisitos e os códigos retirados.
- Todo pull request que implementa funcionalidades cita os casos de uso e os itens do checklist atendidos, com as evidências de teste correspondentes.
- Toda mudança aprovada em ata é refletida no backlog e nos documentos de origem até o final do timebox, para que a consulta gerada acompanhe as alterações.
- Leonardo mantém a matriz detalhada atualizada; na revisão de cada timebox, a equipe verifica se há RF sem CP, requisito *Must have* sem caso de uso, caso de uso sem checklist estruturado e item do checklist sem evidência de implementação ou validação, registrando as pendências.

O quadro Kanban acompanha o fluxo de trabalho, mas não substitui a rastreabilidade: ele mostra em que etapa uma atividade está, e não de qual objetivo um requisito se origina nem como foi validado.

---

## 5.6 Registro das Decisões e Evidências de Execução

As decisões das atividades de ER são registradas em atas com os seguintes campos: data, participantes, pauta, decisões tomadas, requisitos afetados (por identificador) e pendências com responsável. As atas são aprovadas pela cliente no prazo definido na seção 7.2.

A seção 5.1 descreve o processo planejado, organizado pelas fases do DSDM. A coluna "Fase" da tabela abaixo indica quando cada atividade foi de fato executada, conforme os registros. Por isso, atividades previstas para Viabilidade e Fundamentos (como a análise de soluções existentes, a classificação dos requisitos e a priorização do MVP) aparecem aqui nos Timeboxes 1 e 2 do Desenvolvimento Evolutivo.

A tabela relaciona cada atividade à sua evidência e à sua situação, incluindo as atividades previstas que ainda não foram executadas. Os registros R01 a R10 estão na página [Registros de Engenharia de Requisitos](atas/index.md). As decisões que mudaram o escopo, os requisitos, o processo ou a arquitetura estão consolidadas no [Registro de decisões](decisoes.md), com origem, motivo, requisitos afetados e comunicação.

| Situação | Significado |
| :--- | :--- |
| **Registrada** | A atividade foi realizada e há evidência no repositório ou em documento vinculado. |
| **Parcial** | A atividade foi iniciada e parte da evidência está pendente. |
| **Prevista** | A atividade consta no [cronograma](cronograma.md) com data futura e ainda não foi executada. Datas e reprogramações constam no cronograma. |
| **Não aplicada** | A técnica ainda não foi aplicada; a linha indica a data prevista. |
| **Sem registro** | A atividade foi realizada ou é esperada, mas a evidência ainda não foi localizada. |

| Data | Fase | Atividade | Evidência | Situação |
| :--- | :--- | :--- | :--- | :--- |
| 29/08/2026 | Pré-projeto | Entrevista com a cliente | [R01](atas/posts/r01.md) e transcrição da reunião | Registrada |
| 29/08/2026 | Pré-projeto | Análise de efetividade e de escopo da ideia | Decisões sobre público-alvo e escopo em [R01](atas/posts/r01.md) | Registrada |
| — | Pré-projeto | Análise de causa raiz | [Diagrama de Ishikawa](cenario.md#14-identificacao-da-oportunidade-ou-problema) | Registrada |
| — | Pré-projeto | Rich Picture e stakeholders | [Rich Picture](cenario.md#13-rich-picture) e [stakeholders](cenario.md#16-identificacao-dos-stakeholders) | Registrada |
| 29/08/2026 a 31/08/2026 | Pré-projeto | Investigação do problema | Reunião Diagnóstico do Projeto com a cliente (R01, 29/08/2026), registrada em [R01](atas/posts/r01.md), com [gravação e transcrição no Teams](https://teams.cloud.microsoft/l/meetingrecap?driveId=b%21gVRg82qYskS7W_wygN91oGGhi9q0mmJMhQjNs7iR7diB_7vy5dgSSoHTePCaxco4&driveItemId=01ZK2KMNXJKRPQIAGZBNAYKLKYTVUO6QEI&sitePath=https%3A%2F%2Funbbr-my.sharepoint.com%2F%3Av%3A%2Fg%2Fpersonal%2F241011537_aluno_unb_br%2FIQDpVF8EANkLQYUtWJ1o70CIAdqAO5zFA2PzaBYolgqdmsI&fileUrl=https%3A%2F%2Funbbr-my.sharepoint.com%2F%3Av%3A%2Fg%2Fpersonal%2F241011537_aluno_unb_br%2FIQDpVF8EANkLQYUtWJ1o70CIAdqAO5zFA2PzaBYolgqdmsI&iCalUid=040000008200E00074C5B7101A82E008000000009F5C622BE037DD0100000000000000001000000046EA848989653F4882C0E984157E514B&threadId=19%3Ameeting_NzhiZWFmZDAtMDRiZC00N2ZhLTk4MWUtNzRiYzVlODM3NjQ0%40thread.v2&organizerId=04cecbca-018a-4e0d-8207-bb52dde662a3&tenantId=ec359ba1-630b-4d2b-b833-c8e6d48f8059&callId=5cac79b0-67c0-4973-9dff-f1c576f65ea3&threadType=Meeting&meetingType=Scheduled&subType=RecapSharingLink_RecapChiclet&recapType=ODSPTranscript) (link compartilhado em 29/08/2026, após o término da reunião; acesso restrito a integrantes da UnB); e matéria de referência sobre o recorde de dívidas judicializadas ([G1, 31/08/2026](https://g1.globo.com/economia/noticia/2026/08/31/judicializacao-de-dividas-recorde.ghtml)), que embasaram o Diagrama de Ishikawa | Registrada |
| 04/09/2026 | Viabilidade | Análise de viabilidade técnica da equipe | Formulário de conhecimentos ([R02](atas/posts/r02.md)) | Registrada |
| — | Viabilidade | Análise de riscos | Lista de riscos | Registrada fora do período, em 14/11/2026: [Riscos do projeto](riscos.md) |
| 17/09/2026 | Desenvolvimento Evolutivo — Timebox 1 | Workshop de refinamento com a cliente | [R03](atas/posts/r03.md) | Registrada |
| 17/09/2026 a 08/10/2026 | Desenvolvimento Evolutivo — Timeboxes 1 e 2 | Análise de soluções existentes | [R03](atas/posts/r03.md), [R05](atas/posts/r05.md), [R07](atas/posts/r07.md) e [quadro comparativo](solucao.md) (seção 2.5) | Registrada |
| Anterior a 25/09/2026 | Desenvolvimento Evolutivo — Timebox 1 | Classificação e declaração dos requisitos | Primeira versão ([R04](atas/posts/r04.md)) e versão atual ([Requisitos Funcionais](requisitos_funcionais.md) e [Requisitos Não Funcionais](requisitos_nao_funcionais.md)) | Registrada |
| 25/09/2026 | Desenvolvimento Evolutivo — Timebox 2 | Workshop com as representantes e priorização do MVP | [R05](atas/posts/r05.md), planilha de priorização e [Escopo do MVP](mvp.md) | Registrada |
| 30/09/2026 e 05/10/2026 | Desenvolvimento Evolutivo — Timebox 2 | Avaliação cruzada dos requisitos | [Planilha de feedback do grupo Cybersetor](requisitos_funcionais.md#feedback-do-grupo-cybersetor), com cada feedback, decisão de aceite e justificativa; discussões em [R06](atas/posts/r06.md) e [R08](atas/posts/r08.md) | Registrada |
| 02/10/2026 | Desenvolvimento Evolutivo — Timebox 2 | Validação do escopo do MVP com a cliente e as representantes | [R07](atas/posts/r07.md) | Registrada |
| 05/10/2026 | Desenvolvimento Evolutivo — Timebox 2 | Adoção de casos de uso, com checklist estruturado, como forma de declaração | [R08](atas/posts/r08.md) | Registrada |
| 29/10/2026 e 30/10/2026 | Desenvolvimento Evolutivo — Timeboxes 3 e 4 | Decisão da stack e da sincronização | [D18](decisoes.md#d18), [D19](decisoes.md#d19) e [PR #34](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/34) | Registrada; comunicação à cliente sem registro |
| 27/10/2026 a 01/11/2026 | Desenvolvimento Evolutivo — Timeboxes 3 e 4 | Casos de uso | UC01 a UC09 na etapa inicial em [Casos de uso](casos_de_uso.md); UC06 a UC09 sem data no histórico de versões | Registrada |
| 04/11/2026 | Desenvolvimento Evolutivo — Timebox 4 | Matriz de rastreabilidade (versão inicial) | Matriz resumida do MVP e matriz detalhada da seção 5.5, posteriormente ampliada para UC01 a UC16 | Parcial: consolidação dos checklists, testes e validação pendente |
| — | Desenvolvimento Evolutivo — Timebox 4 | Confirmação com a cliente dos vínculos CP7 e CP8 com os objetivos | Seção 5.5, "Estado de validação dos vínculos com os objetivos" | Sem registro |
| Até 31/10/2026 | Não identificada | Prototipação de baixa fidelidade | Wireframes no Figma, publicados na [página inicial](index.md#wireframes), que ganharam seção própria em 31/10/2026; sem ata de validação com a cliente | Registrada |
| — | Desenvolvimento Evolutivo | Questionário | Nenhum questionário estruturado foi aplicado; as dúvidas foram esclarecidas na reunião de diagnóstico (R01, 29/08/2026), portanto não há respostas consolidadas a registrar. Data prevista: ver [cronograma](cronograma.md) | Não aplicada |
| — | Desenvolvimento Evolutivo | Diário financeiro | Ver [cronograma](cronograma.md); recrutamento e execução sem evidência localizada; reprogramação proposta na #97 | Sem registro |
| — | Desenvolvimento Evolutivo | Entrevista contextual | Ver [cronograma](cronograma.md); atividade pendente, sem execução registrada | Prevista |
| — | Desenvolvimento Evolutivo | Análise de tarefas | Ver [cronograma](cronograma.md); atividade pendente, sem execução registrada | Prevista |
| — | Desenvolvimento Evolutivo | Teste de protótipo com tarefas | Ver [cronograma](cronograma.md); atividade pendente, sem execução registrada | Prevista |
| 30/11/2026 | Desenvolvimento Evolutivo | Consolidação dos casos de uso | UC01 a UC16 publicados em [Casos de uso](casos_de_uso.md) e relacionados na seção 5.5 | Registrada; [situação por caso de uso](#situacao-da-validacao-por-caso-de-uso) |
| 29/11/2026 | Desenvolvimento Evolutivo — Timebox 5 | Demonstração do aplicativo e coleta de feedback | [R09](atas/posts/r09.md#feedback-e-encaminhamentos) | Registrada; não equivale a teste estruturado de protótipo nem a aceite integral |
| 30/11/2026 | Desenvolvimento Evolutivo — Timebox 5 | Continuação da demonstração e validação com as clientes | [R10](atas/posts/r10.md#guia-da-gravacao-por-caso-de-uso) | Feedback e evidências com marcação de tempo na [tabela de validação](#situacao-da-validacao-por-caso-de-uso) |

### Evidências de representação e validação dos wireframes

Levantamento realizado em 30/11/2026 (issue #89).

| Item | Evidência ou situação |
| --- | --- |
| Artefato disponível | [Wireframe navegável no Figma](https://www.figma.com/design/FCpcvcFIixiiutEYruNAJe/) e sete imagens na [página inicial](index.md#wireframes). |
| Versão documental consultada | Commits 39add12 e 965a8ad; a versão efetivamente examinada pela cliente não foi identificada. |
| Planejamento da validação | [R07](atas/posts/r07.md) registra que Dante conduziria o consenso sobre as telas com as participantes. |
| Participantes efetivos e data | Sem registro localizado da sessão de validação. |
| Feedback e alterações resultantes | Sem evidência localizada que permita atribuir alterações ao feedback da cliente. |
| Situação | Prototipação registrada; validação ainda não comprovada documentalmente. |

Para concluir o registro, a equipe deve identificar a versão examinada, a data, os participantes, as tarefas avaliadas, o feedback recebido, as alterações resultantes e o aceite, quando disponíveis.

### Validação dos protótipos: o que as fontes permitem afirmar { #validacao-prototipos }

Há uma divergência entre o [cronograma](cronograma.md#tecnicas-de-er-previstas-no-processo), que afirma que os protótipos foram validados somente com as clientes, e esta seção, que registra não haver ata de validação localizada. As duas afirmações podem ser compatíveis, mas não têm o mesmo alcance:

| Dimensão | Evidência disponível | Limite |
| --- | --- | --- |
| Existência do protótipo | Wireframes e protótipo navegável no Figma, publicados na página inicial; R07 registra que Dante conduziria o consenso sobre as telas | A existência não comprova que uma sessão de validação ocorreu. |
| Eventual apresentação | R07 registra o planejamento do consenso; R09 e R10 demonstram o aplicativo, não necessariamente o protótipo | Não há registro de data, participantes, versão do protótipo, tarefas e feedback. |
| Validação atribuída pela equipe | O cronograma afirma que os protótipos foram validados somente com as clientes | É uma afirmação da equipe, sem ata ou registro que a detalhe. |
| Validação formal | Nenhum registro localizado com versão examinada, participantes, tarefas, feedback e alterações | A ausência de ata não prova que não houve apresentação; prova que a validação formal não está documentada. |

A leitura correta é: o protótipo existe e pode ter sido apresentado; a equipe atribui uma validação às clientes, mas não há evidência formal que permita confirmar data, participantes, versão, tarefas e resultados. A conclusão completa dessa validação permanece no escopo da issue #164 e não é antecipada aqui.

### Atualizacao das atividades de ER em 30/11/2026

Em resposta a [#97](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/97), os periodos previstos
foram reavaliados no [cronograma](cronograma.md).

O recrutamento e o diario financeiro permanecem
sem comprovacao localizada. As entrevistas contextuais
e a analise de tarefas dependem das evidencias anteriores.

A demonstracao de 29/11/2026, registrada na [R09](atas/posts/r09.md#feedback-e-encaminhamentos),
constitui evidencia de interacao e coleta de feedback,
mas nao comprova a execucao das tecnicas estruturadas
nem o atendimento da amostra prevista.

A reprogramacao deve respeitar as dependencias,
a capacidade da equipe e a disponibilidade dos participantes.
Qualquer reducao da amostra ou substituicao de tecnica
deve ser justificada e registrada como decisao,
sem declarar validacao integral sem evidencia.

### Resultados das tecnicas de ER e evolucao do MVP

Levantamento documental de 30/11/2026, em resposta
a [#85](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/85). Complementa os registros
das issues #89, #91 e #97, sem substituir suas evidencias.

#### Escopo validado e mudancas posteriores

A [R07](atas/posts/r07.md), de 02/10/2026,
registra a participacao de Leinad Santos Franca,
Maria Vitoria e Alana Franca, com Natan na conducao,
Dante e Leonardo.

As participantes concordaram com o recorte apresentado
a partir da priorizacao da R05. Essa concordancia
se refere ao escopo discutido naquela reuniao,
e nao a todas as alteracoes realizadas posteriormente.

| Decisao ou mudanca | Origem | Requisitos afetados | Estado da validacao |
| --- | --- | --- | --- |
| Escopo original, sem grupos e automacao de relatorios | [R07](atas/posts/r07.md) e [D09](decisoes.md#d09) | CP7 e escopo original do MVP | Validado na R07 |
| Funcionamento sem internet e dados no aparelho | [R07](atas/posts/r07.md) e [D10](decisoes.md#d10) | RF59 e RNF26 | Concordancia registrada na R07 |
| Cadastro com dados minimos | [D12](decisoes.md#d12) | RF01 e RNF32 | Entendimento registrado na R07; detalhes ainda seriam definidos |
| Conta opcional e sincronizacao | [D20](decisoes.md#d20) | RF59, RF61, RF62 e RNF40 | Decisao posterior; aceite especifico a comprovar |
| Retirada de importacao, comprovantes e backup por arquivo | [D23](decisoes.md#d23) | RF21, RF47, RF48, RF49, RF50, RF60, RF63 e RF64 | Mudanca posterior; comunicacao e aceite a comprovar |
| Novos requisitos de categorias | [D16](decisoes.md#d16) e [D24](decisoes.md#d24) | RF65, RF66 e RF67 | Propostos, ainda que exista implementacao |
| Revisao dos dados de cadastro | [D34](decisoes.md#d34) | RF01 e RNF32 | Proposta de substituicao parcial da D12; validacao pendente |

A planilha original de priorizacao contempla RF01 a RF56.
Os requisitos acrescentados posteriormente devem ter sua
origem, prioridade e justificativa registradas no
[Escopo do MVP](mvp.md) e no Registro de decisoes.

A preferencia pelo armazenamento local registrada na R07
nao comprova que as participantes tenham aceitado a
impossibilidade de recuperar dados locais em caso de
perda, roubo, dano ou desinstalacao do aplicativo.

#### Resultados das tecnicas e influencia nos requisitos

| Tecnica | Evidencia | Resultado documentado | Influencia nos artefatos |
| --- | --- | --- | --- |
| Entrevista de diagnostico | [R01](atas/posts/r01.md) | Delimitacao do problema e publico-alvo | Cenario, objetivos e escopo |
| Workshop e priorizacao | [R05](atas/posts/r05.md) | Avaliacao de valor e esforco | Matriz de priorizacao e MVP |
| Avaliacao cruzada | [R06](atas/posts/r06.md) e [R08](atas/posts/r08.md) | Feedback, decisoes e justificativas | Catalogos de RFs e RNFs |
| Validacao do escopo | [R07](atas/posts/r07.md) | Concordancia com o recorte original | D09 a D12 |
| Prototipacao | [Wireframes](index.md#wireframes) | Representacao das telas e fluxos | Casos de uso e interface; validacao a comprovar |
| Questionario | Secao 5.6 | Nao aplicado | Sem resultados proprios |
| Diario financeiro | [Cronograma](cronograma.md) | Sem execucao comprovada | Sem novos requisitos atribuiveis a tecnica |
| Entrevista contextual | [Cronograma](cronograma.md) | Reprogramacao proposta | Resultados pendentes |
| Analise de tarefas | [Cronograma](cronograma.md) | Reprogramacao proposta | Resultados pendentes |
| Teste de prototipo com tarefas | [Cronograma](cronograma.md) | Sem sessao estruturada comprovada | Resultados pendentes |
| Demonstracao e coleta de feedback | [R09](atas/posts/r09.md#feedback-e-encaminhamentos) | Observacoes sobre tutorial, metas, interface e autenticacao | UC03, UC06, UC09, UC10, UC12 e UC15 |

A demonstracao da R09 constitui uma alternativa de
interacao com participantes, mas nao substitui
automaticamente as tecnicas planejadas.

#### Feedback da R09 e encaminhamentos

A R09, realizada em 29/11/2026, identifica Leinad
Santos Franca, Maria Vitoria, Natan Franca e Dante
Fernandes Scarpati. A versao exata do aplicativo
demonstrado nao foi identificada no registro consultado.

| Feedback ou observacao | Vinculo documental | Encaminhamento |
| --- | --- | --- |
| Avaliacao positiva do tutorial opcional | UC15, RF55 e [PR #117](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/117) | Preservar a possibilidade de ignorar o tutorial, avaliada positivamente |
| Representacao das metas de investimento | UC12, RF12, RF13, RF14 e RF20; [PR #120](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/120) | Verificar o ajuste do fluxo de valores guardados e revalidar |
| Diferenciacao das cores e dos icones das categorias | UC03, UC06 e UC09; RF19 e RF39 | Conferir as alteracoes visuais e registrar a versao reavaliada |
| Falhas de cadastro e entrada | UC10, RF01 e RF02; [PR #81](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/81) | Corrigir ou confirmar a correcao e repetir os cenarios de autenticacao |

Os PRs indicados identificam incrementos relacionados,
nao necessariamente os commits que corrigiram o feedback
posterior a demonstracao.

A equipe deve vincular os ajustes resultantes aos
respectivos requisitos, casos de uso, prototipos,
issues, commits e evidencias de revalidacao.

#### Contribuicoes individuais e controle das evidencias

| Atividade | Participacao identificada | Evidencia |
| --- | --- | --- |
| Validacao do escopo original | Natan, Dante e Leonardo, com cliente e representantes | R07 |
| Conducao prevista do consenso sobre as telas | Dante | R07; execucao ainda a comprovar |
| Demonstracao e coleta de feedback | Natan e Dante, com cliente e representante dos estudantes | R09 |
| Conciliacao documental dos wireframes | Evellyn Rocha | Issue #89 e historico de versoes |
| Conciliacao dos incrementos e checklists | Evellyn Rocha | Issue #91 e historico de versoes |
| Reprogramacao documental das tecnicas | Evellyn Rocha | Issue #97 e historico de versoes |

A participacao em uma reuniao nao comprova, por si so,
a execucao individual de todas as tecnicas previstas.

Para as proximas atividades, registrar data, tecnica,
responsavel, participantes, artefato e versao,
resultados, requisitos afetados, alteracoes realizadas
e evidencias de verificacao ou validacao.

Quando uma tecnica nao for executada, registrar o motivo,
a reprogramacao ou a alternativa proposta, sem atribuir
resultados inexistentes a atividade.

### Síntese das atividades de ER { #sintese-atividades-er }

A leitura consolidada abaixo usa os estados **Executada**, **Parcialmente executada**, **Não executada** e **Sem evidência localizada**. A tabela histórica anterior usa outra legenda; a correspondência é: **Registrada** = Executada; **Parcial** = Parcialmente executada; **Não aplicada** = Não executada; **Sem registro** = Sem evidência localizada. **Prevista** era usado na tabela histórica para uma data futura; na síntese, as técnicas correspondentes aparecem como **Não executada** ou **Sem evidência localizada**, conforme a fonte.

| Atividade de ER | Situação | O que foi executado | Evidência | Lacuna principal |
| --- | --- | --- | --- | --- |
| Elicitação e Descoberta | **Parcialmente executada** | Entrevista semiestruturada, workshops de refinamento e priorização e análise de soluções existentes | R01, R03, R05 e R07 | Recrutamento externo, diário financeiro, entrevista contextual e questionário não executados ou sem evidência; não houve observação direta dos hábitos. |
| Análise e Consenso | **Parcialmente executada** | Análise de causa raiz, análise de escopo, viabilidade técnica, riscos, classificação dos requisitos, priorização MoSCoW, avaliação cruzada e validação do MVP | R01, R02, R05, R06, R07 e R08; [Riscos do projeto](riscos.md) | A análise de tarefas dependia do diário e das entrevistas contextuais e não tem execução comprovada; os requisitos acrescentados depois da priorização original não têm registro de repriorização com a cliente. |
| Declaração | **Parcialmente executada** | Requisitos funcionais, não funcionais e regras de negócio; casos de uso UC01 a UC16; checklists em consolidação | [Requisitos Funcionais](requisitos_funcionais.md), [Requisitos Não Funcionais](requisitos_nao_funcionais.md), [Casos de uso](casos_de_uso.md) e seção 5.5 | A declaração dos requisitos e casos de uso existe; a consolidação de checklists e vínculos de alguns requisitos permanece parcial. |
| Representação | **Parcialmente executada** | Wireframes de baixa fidelidade e protótipo navegável no Figma | [Página inicial](index.md#wireframes), Figma e [seção 5.6](#validacao-prototipos) | A representação existe, mas não há ata da validação dos wireframes com data, participantes, versão examinada e feedback; o teste de protótipo com tarefas não foi executado. |
| Verificação e Validação | **Parcialmente executada** | Inspeção com checklist DoR, avaliação cruzada, demonstrações R09 e R10 e revisão do incremento | [Evidências da DoR](evidencias_dor.md), R06, R08, R09, R10 e seção 5.5 | Teste estruturado de protótipo, UAT em aparelho e homologação formal não comprovados. |
| Organização e Atualização | **Parcialmente executada** | Backlog, matriz de rastreabilidade, registro de decisões e históricos de versões | GitHub Projects, seção 5.5, [Registro de decisões](decisoes.md) e históricos | Checklists e evidências de validação ainda parciais; as técnicas não executadas não têm decisão formal de reprogramação, substituição ou retirada. |

Nenhuma das seis atividades foi classificada como integralmente executada: todas mantêm alguma etapa pendente ou evidência parcial.

### Técnicas executadas: evidências e resultados { #tecnicas-executadas-er }

A tabela cobre as técnicas com evidência localizada. Ela não repete os artefatos de apoio da seção 5.4. Os vínculos a requisitos foram limitados ao que as fontes registram; quando a fonte não permite atribuir um requisito, a coluna indica que não houve atribuição.

| Atividade | Técnica e período | Participantes e responsável | Fonte | Resultado | Decisão e requisitos/UC afetados | Impacto no MVP ou incremento |
| --- | --- | --- | --- | --- | --- | --- |
| Elicitação e Descoberta | Entrevista semiestruturada, 29/08/2026 | Leinad Santos França; Natan (condução) e Bruno (perguntas e transcrição) | [R01](atas/posts/r01.md) | Problema, público-alvo, registro manual, semáforo, categorias, histórico e conquistas; recomendação de investimento descartada | Decisões de escopo da R01; RF07, RF15, RF19, RF37 a RF39, RN02, RN03, RF41 e RF44 a RF46 | Definiu o núcleo do produto; não observou hábitos reais. |
| Análise e Consenso | Análise de causa raiz (Ishikawa), data não registrada | Equipe, com revisão da cliente; Erick e Evellyn | [Cenário](cenario.md#14-identificacao-da-oportunidade-ou-problema) | Causas 6M e enquadramento do problema | Sem decisão formal isolada; orientou escopo e riscos | Base do problema; não substitui observação. |
| Elicitação e Descoberta e Análise | Análise de soluções existentes, 17/09/2026 a 08/10/2026 | Equipe; Dante | [R03](atas/posts/r03.md), [R05](atas/posts/r05.md), [R07](atas/posts/r07.md) e [Solução](solucao.md#25-pesquisa-de-mercado-e-analise-competitiva) | Comparação com Minhas Economias, Securo, Monekin e Parsa | Sem decisão D específica; diferenças registradas na Solução, seção 2.5; RF37 a RF39, RF44 a RF46 e RF55 | Orientou o recorte do MVP; não validou uso. |
| Análise e Consenso | Viabilidade técnica e escolha do processo, 04/09/2026 | Integrantes da equipe; Bruno (formulário) e Caio (coordenação técnica) | [R02](atas/posts/r02.md) | DSDM, Kanban e formulário de conhecimentos com respostas parciais | Decisões de processo; sem RF direto | Organizou o desenvolvimento; não é validação de usuário. |
| Análise e Consenso | Análise de riscos, 14/11/2026 | Equipe; Leonardo e Caio | [Riscos do projeto](riscos.md) | Lista de riscos, incluindo o R07 | Sem decisão D; risco R07 e mitigação por recrutamento; sem RF | Manteve o recrutamento como risco aberto. |
| Elicitação e Descoberta | Workshop de refinamento, 17/09/2026 | Leinad; equipe; Natan | [R03](atas/posts/r03.md) | Importação, grupos, gamificação, login, categorias, recorrência e navegação | Decisões da R03; RF21, RF47 a RF50, RF60, CP7, CP8, RF37 a RF39, RF01, RF02, RF07, RF11, RF15, RF19, RF32, RF33, RF43, RF08, RF16, RF34 e RF35 | Ampliou o escopo; parte foi retirada pela D23. |
| Análise e Consenso | Priorização MoSCoW, 25/09/2026 | Leinad e Maria Vitória; Alana não participou (explicação posterior por Natan); Erick e Natan na consolidação | [R05](atas/posts/r05.md), planilha de priorização e [MVP](mvp.md) | Notas de 1 a 4, matriz valor × esforço e MVP | Sem decisão D na R05; MVP priorizado e confirmado na R07 (D09); RF01 a RF56 | Definiu o MVP; não validou uso continuado. |
| Verificação e Validação | Avaliação cruzada, 30/09/2026 e 05/10/2026 | Grupo Cybersetor; Caio, Dante, Evellyn e Erick | [R06](atas/posts/r06.md), [R08](atas/posts/r08.md) e tabela de feedback | Feedback aceito ou rejeitado com justificativa | Ajustes em RF e RNF; sem decisão D específica | Melhorou os requisitos; não substitui teste com usuários. |
| Verificação e Validação | Validação do escopo do MVP, 02/10/2026 | Leinad, Maria Vitória e Alana; Natan (condução), Dante e Leonardo | [R07](atas/posts/r07.md) | Concordância com o recorte; grupos e relatórios fora; offline e local; código aberto; dados mínimos | D09 a D12; CP7, RF21, RF50, RF60, RF59, RNF26, RF01 e RNF32 | Fixou o MVP; não validou telas nem uso. |
| Representação | Prototipação de baixa e média fidelidade, até 31/10/2026 | Bruno; Dante no consenso com as participantes | [Página inicial](index.md#wireframes), Figma e [R07](atas/posts/r07.md) | Wireframes e protótipo navegável | Nenhuma decisão de validação registrada; as telas orientam casos de uso e interface | Representação existe; validação com a cliente não comprovada. |
| Declaração | Casos de uso e checklist, 27/10/2026 a 01/11/2026; consolidação até 30/11/2026 | Equipe; Leonardo | [Casos de uso](casos_de_uso.md) e seção 5.5 | UC01 a UC09 na etapa inicial; UC01 a UC16 e checklists consolidados até 30/11/2026 | Requisitos do MVP; D16 e D24 para categorias; sem decisão D para os demais | Base da implementação; checklists ainda parciais. |
| Verificação e Validação | Demonstrações R09 e R10, 29/11/2026 e 30/11/2026 | Leinad, Maria Vitória, Natan, Dante e Bruno (R10) | [R09](atas/posts/r09.md#feedback-e-encaminhamentos) e [R10](atas/posts/r10.md#guia-da-gravacao-por-caso-de-uso) | Feedback sobre tutorial, metas, cores, ícones, autenticação, alertas, recorrência, calendário, conquistas, notificações e exclusão de conta | D28 e D30 a D33; UC01 a UC16 conforme a tabela de validação | Ajustes e decisões; não é teste estruturado nem homologação. |
| Organização e Atualização | Backlog, matriz e históricos, ao longo do projeto | Equipe; Leonardo; Evellyn nas conciliações | GitHub Projects, seção 5.5 e históricos de versões | Backlog, matriz de rastreabilidade, decisões e históricos | Sem decisão D; rastreabilidade parcial | Rastreabilidade parcial; evidências de validação pendentes. |

### Técnicas não executadas ou sem evidência localizada { #tecnicas-nao-executadas-er }

A tabela individualiza as seis técnicas solicitadas na issue #161. **Nenhuma reprogramação, substituição ou retirada foi aprovada como decisão formal**: as colunas de encaminhamento são propostas pendentes de confirmação com a cliente e a equipe. A proposta de avaliação pós-disponibilização aguarda manifestação da cliente e não altera esta pendência. O cronograma preserva as datas originais e a proposta de reprogramação. **Sem evidência localizada** significa que não foi encontrado registro suficiente para afirmar que a técnica ocorreu; não comprova que ela não ocorreu. **Não executada** é usado apenas quando a fonte documenta a não realização.

| Técnica | Planejamento original | Situação documentada | Dependências e motivo documentado | Limitação decorrente | Encaminhamento proposto |
| --- | --- | --- | --- | --- | --- |
| Recrutamento de participantes externos | 09/11/2026 a 12/11/2026; cliente e representantes dos segmentos; responsável Leonardo | **Sem evidência localizada** | Dependia da cliente e das representantes; não há confirmação de participantes no cronograma nem nas atas; risco R07 aberto | A amostra de cinco estudantes e três representantes de famílias não está comprovada; a validação ficou restrita à cliente e às representantes | Proposta pendente: retomar o recrutamento voluntário após alinhamento com a cliente, com critérios, consentimento e registro nominal ou anonimizado. |
| Diário financeiro | 13/11/2026 a 19/11/2026; cinco estudantes e três representantes, durante sete dias; responsável Leonardo | **Sem evidência localizada** | Dependia do recrutamento; não há instrumento, participantes confirmados ou registros consolidados; o período não cabe integralmente no Timebox 5 | Não há dados sobre frequência, tempo, forma de registro ou dificuldades reais dos participantes | Proposta pendente: aplicar uma versão reduzida após a disponibilização, com dados fictícios, ou registrar a retirada com justificativa e limitação metodológica. |
| Entrevista contextual | 24/11/2026 a 26/11/2026; dois estudantes e um representante, escolhidos entre os participantes do diário; Leonardo e Bruno | **Sem evidência localizada** | Dependia do diário e da seleção de participantes; não há notas de observação ou registro de sessão | Não há observação de como os participantes registram e consultam finanças hoje; a análise de tarefas fica sem insumo empírico | Proposta pendente: realizar com subamostra do diário, se houver, ou retirar com justificativa; a decisão não foi tomada. |
| Análise de tarefas baseada nas observações | 26/11/2026 a 27/11/2026; equipe; responsável Bruno | **Sem evidência localizada** | Dependia dos diários e das entrevistas contextuais; não há evidências de observação para decompor as tarefas | Não há evidência de que a decomposição usada nos casos de uso e protótipos tenha sido validada com observação direta; a documentação não registra a origem detalhada dessa decomposição | Proposta pendente: executar após o diário e a entrevista, ou registrar explicitamente que a decomposição foi baseada em relatos e literatura. |
| Questionário estruturado | Data a definir na repriorização de 13/11/2026 a 19/11/2026; estudantes e famílias recrutados pelas representantes; responsável Leonardo | **Não executada** | As dúvidas foram esclarecidas na reunião de diagnóstico (R01, 29/08/2026); não houve instrumento, amostra ou respostas consolidadas | Não há respostas comparáveis nem perfil quantitativo do público-alvo | Proposta pendente: aplicar um questionário curto na avaliação pós-disponibilização, separado do teste de tarefas e com participação voluntária. |
| Teste de protótipo com tarefas junto à amostra prevista | 30/11/2026 a 03/12/2026; cinco estudantes e três representantes de famílias; condução indicada como Bruno na seção 5.1 e Natan no cronograma; observação de Leonardo | **Não executada** | Não foi localizada evidência da realização do recrutamento previsto; o cronograma afirma que os protótipos foram avaliados somente com as clientes, mas não há ata de validação localizada; a divergência de condução não foi resolvida | Não há taxa de conclusão, erros, comentários por tarefa ou evidência de usabilidade com a amostra prevista | Proposta pendente: executar na avaliação pós-disponibilização, com tarefas e dados fictícios; confirmar o responsável antes do início. |

**Divergência de responsável pelo teste de protótipo:** a seção 5.1 registra Bruno na condução; o cronograma registra Natan. Não foi localizada ata, issue, comentário ou registro de planejamento que confirme um dos dois. A definição de papéis na seção 7.1 não atribui a condução do teste a nenhum dos dois. A divergência permanece pendente de confirmação e não deve ser usada para atribuir autoria da atividade.

### Demonstrações R09 e R10: alcance e limites { #demonstracoes-r09-r10 }

As duas sessões são demonstrações do aplicativo com coleta de feedback. Elas não são teste estruturado de usabilidade nem homologação formal. A tabela seguinte relaciona os feedbacks comprovados a decisões e requisitos; a coluna **Alcance** explicita o limite.

| Sessão | Participantes | Feedback ou resultado | Decisão ou encaminhamento | Requisitos/UC | Alcance |
| --- | --- | --- | --- | --- | --- |
| R09, 29/11/2026 | Leinad, Maria Vitória, Natan e Dante | Maria Vitória avaliou positivamente o tutorial opcional | Preservar a possibilidade de ignorar o tutorial | UC15 e RF55 | Feedback; não é teste com amostra. |
| R09, 29/11/2026 | Leinad, Maria Vitória, Natan e Dante | Dúvidas sobre a representação das metas de investimento | Ajustar o fluxo de valores guardados e revalidar | UC12, RF12, RF13, RF14 e RF20 | Feedback; a correção precisa de revalidação. |
| R09, 29/11/2026 | Leinad, Maria Vitória, Natan e Dante | Pedido de cores distintas e ícones nas categorias | Ajustar a interface e conferir a versão reavaliada | UC03, UC06 e UC09; RF19 e RF39 | Feedback; não comprova usabilidade com usuários externos. |
| R09, 29/11/2026 | Leinad, Maria Vitória, Natan e Dante | Falhas de cadastro e entrada | Corrigir e repetir os cenários de autenticação | UC10, RF01 e RF02 | Falha registrada; a R10 mostra a correção. |
| R09, 29/11/2026 | Leinad, Maria Vitória, Natan e Dante | Tentativa de alerta de limite sem confirmação de recebimento | Verificar o alerta em aparelho | UC05 e UC14; RF37, RF38 e RF58 | Pendente; não comprova o comportamento no aparelho. |
| R10, 30/11/2026 | Leinad, Maria Vitória, Natan, Dante e Bruno | Concordância com a repetição de avisos e com alertas para metas de gasto | Registrar D31 e detalhar a periodicidade | UC05 e UC12; RF37, RF38 e RF58 | Concordância; não é homologação. |
| R10, 30/11/2026 | Leinad, Maria Vitória, Natan, Dante e Bruno | Leinad preferiu o calendário para consultar as receitas do mês; a transcrição não registra a escolha de Maria Vitória nesse trecho | Registrar a preferência no UC03; calendário implementado pelo commit `c5174ef` ([PR #153](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/153)); o PR #139 é apenas correção documental de rastreabilidade | UC03; RF40 | Preferência registrada; implementação presente, sem alternância com lista; aceite formal específico não comprovado. |
| R10, 30/11/2026 | Leinad, Maria Vitória, Natan, Dante e Bruno | Leinad defendeu identificar lançamentos futuros como previstos e considerá-los na projeção do mês | Registrar D32 | UC01, UC02, UC03, UC05, UC09 e UC12; RF07, RF09, RF10, RF15, RF17, RF18 e RF43 | Regra registrada; identificação visual de "Previsto" ainda pendente. |
| R10, 30/11/2026 | Leinad, Maria Vitória, Natan, Dante e Bruno | Concordância com o prazo de até 30 dias para remoção dos dados | Registrar a confirmação e manter a pendência de execução | UC11 e RN04 | Concordância; não comprova a exclusão real. |
| R10, 30/11/2026 | Leinad, Maria Vitória, Natan, Dante e Bruno | Maria Vitória propôs ativar avisos ao criar a primeira meta, com opção de desativar; Leinad concordou | Registrar a proposta da R10; D25 define preferências inicialmente desativadas e D27 trata permissões e sincronização | UC14; RF58 | Proposta registrada; comportamento no aparelho e implementação pendentes. D27 não registra a ativação na primeira meta. |

**D30 não está associada à escolha de calendário.** A D30 trata do resultado do mês, do saldo anterior e do saldo acumulado. A D32 trata de recorrências, datas e lançamentos previstos. A preferência por calendário pertence ao UC03 e foi registrada na R10.

| Conceito | O que as R09 e R10 comprovam | O que não comprovam |
| --- | --- | --- |
| Demonstração do aplicativo | Apresentação de fluxos e telas em sessão registrada, com data e participantes | Teste com amostra, ambiente controlado ou aparelho real. |
| Feedback das clientes | Opiniões e concordâncias registradas nas atas | Aceite formal de todos os fluxos ou da versão final. |
| Aprovação atribuída pela equipe | Leitura da equipe sobre o feedback recebido | Homologação de negócio ou cumprimento dos níveis 2 e 3 do DoD. |
| Teste estruturado de usabilidade | Nada por si só | Tarefas, métricas, erros e amostra prevista. |
| Homologação formal | Nada por si só | Aceite da versão final por commit ou APK. |

A ausência de observação direta limita a compreensão dos hábitos financeiros do público-alvo e a validação da hipótese de utilização continuada. As demonstrações não substituem o diário financeiro, a entrevista contextual ou o teste com usuários externos.

### Proposta de avaliação pós-disponibilização { #avaliacao-pos-disponibilizacao }

A equipe elaborou uma proposta de avaliação pós-disponibilização do UniCash, com acompanhamento longitudinal de quatro semanas, destinada à investigação da hipótese de valor do MVP. A proposta **aguarda manifestação da cliente**. Sua execução está condicionada à confirmação da proposta, ao recrutamento dos participantes e à definição das condições de avaliação. Não há, nesta branch, comprovante da manifestação da cliente; ele será incorporado à documentação quando estiver disponível. A proposta ainda **não foi executada** e é complementar: não substitui o diário financeiro, a entrevista contextual ou o teste de protótipo previsto antes do desenvolvimento. O objetivo é avaliar a hipótese de valor do MVP descrita em [Solução](solucao.md#diferencial-do-produto-e-hipotese-de-valor-do-mvp): registro individual, sem conta e sem internet, com semáforo de limites e conquistas. O público-alvo é o mesmo da hipótese: estudantes universitários e famílias com renda limitada.

| Item | Situação |
| --- | --- |
| Disponibilização do APK | **Registrada na release v1.0.0**; o asset existe, mas isso não comprova envio, instalação, uso ou avaliação. |
| Envio do APK às clientes | **Registrado em [Evidências da DoD](evidencias_dod.md)** em 08/12/2026; não comprova instalação, uso ou avaliação. |
| Retorno das clientes sobre o APK | **Registrado em [Evidências da DoD](evidencias_dod.md)** como feedback de entrega; não comprova a avaliação longitudinal nem a homologação formal por fluxo. |
| Teste informado pela equipe | **Samsung Galaxy S25**, informado pela equipe; data, versão do Android e resultados por fluxo não registrados; sem vídeo ou outro registro do aparelho. |
| Teste gravado em aparelho | **09/12/2026**, **Samsung Galaxy A56**, **Android 16**, APK UniCash v1.0.0; gravação de aproximadamente 3 min 02 s; ações e resultados por fluxo na [tabela da gravação](fluxos_verificacao_dod.md#gravacao-em-android-de-09122026). A gravação cobre apenas os fluxos registrados; não comprova todos os 16 UCs, a avaliação longitudinal ou a homologação formal. O arquivo original não foi disponibilizado publicamente por conter dados de login e notificações. |
| Manifestação da cliente sobre a proposta | **Aguardando retorno.** Não há comprovante disponível; ele será incorporado à documentação quando houver manifestação. |
| Recrutamento dos participantes | **Pendente de execução.** |
| Aplicação dos instrumentos | **Pendente de execução.** |
| Acompanhamento longitudinal | **Pendente de execução.** |
| Resultados da avaliação | **Ainda indisponíveis.** |
| Validação empírica da hipótese de valor | **Ainda não comprovada.** |
| Homologação formal do aplicativo | **Distinta da manifestação sobre a proposta; não comprovada.** |

O teste informado pela equipe em um **Samsung Galaxy S25** e o **teste gravado em 09/12/2026 em um Samsung Galaxy A56 com Android 16**, ambos com o APK UniCash v1.0.0, estão registrados em [Evidências da DoD](evidencias_dod.md) e na [tabela da gravação](fluxos_verificacao_dod.md#gravacao-em-android-de-09122026). A gravação do A56 registra apenas os fluxos e trechos listados; ela não comprova que todos os 16 UCs foram testados no aparelho. O teste do S25 é um relato sem gravação e sem resultados por fluxo. Nenhum dos dois comprova a execução da avaliação longitudinal, o teste estruturado de usabilidade com a amostra prevista, a coleta de resultados ou a homologação formal. O retorno das clientes sobre o APK é feedback de entrega e não substitui a avaliação longitudinal ou a homologação formal por fluxo. O mesmo registro informa que o APK não oferece criptografia própria da base local nem bloqueio de acesso no app; esses limites devem ser considerados na avaliação e não são resolvidos por eventual manifestação favorável sobre a proposta.

**Recrutamento e critérios.** A participação deve ser voluntária, articulada pela cliente e pelas representantes dos segmentos. A referência é de cinco estudantes universitários e três representantes de famílias, admitindo-se pós-graduandos indicados pela cliente. Critérios de inclusão: maioridade, responsabilidade pelo próprio orçamento ou pelo orçamento doméstico, uso atual de planilha, caderno ou aplicativo e disponibilidade para quatro semanas. Critérios de exclusão: integrantes da equipe, pessoas sem disponibilidade para o acompanhamento e pessoas que não possam consentir. A seleção deve registrar como o participante foi convidado, sem constrangimento e sem contrapartida financeira.

**Roteiro de tarefas essenciais.** As tarefas devem usar dados fictícios e ser aplicadas em aparelho ou Expo Go, conforme a versão disponível: (1) abrir o aplicativo sem conta e registrar uma receita e uma despesa fictícias; (2) criar uma categoria e um limite, registrar uma despesa e ler o indicador; (3) criar uma meta e registrar um valor guardado; (4) consultar o resumo e navegar entre meses; (5) usar o modo offline e reabrir o aplicativo; (6) criar uma conta, sincronizar e verificar a restauração em outro aparelho, quando disponível; (7) ativar uma notificação de limite e verificar o comportamento no aparelho, quando o APK permitir. Não solicitar extratos, comprovantes ou dados financeiros reais.

**Teste de tarefas e avaliação longitudinal.** O teste de tarefas com dados fictícios é uma avaliação transversal de compreensão e execução em uma sessão; ele não mede a manutenção de hábitos. A avaliação longitudinal de quatro semanas mede recorrência e retenção. Para preservar a privacidade, a equipe não deve exigir o compartilhamento de valores, extratos ou informações financeiras identificáveis; a recorrência pode ser acompanhada por contagem de dias com registro e por autorrelato, sem leitura dos valores. O uso de dados fictícios no teste não comprova hábitos financeiros reais.

**Questionário curto.** Antes do uso: perfil, forma atual de controle, frequência de registro e expectativas. Depois de cada semana e ao final: facilidade de uso, clareza dos termos, confiança nos dados, utilidade percebida, intenção de continuar, principal dificuldade e sugestão. Usar escala de 1 a 5 e um campo aberto, com identificador anônimo.

**Entrevista de acompanhamento.** Realizar uma entrevista de 20 a 30 minutos ao final das quatro semanas: quais fluxos foram usados, em que momentos, quais barreiras levaram à interrupção, que informações inspiraram confiança ou desconfiança, como o participante percebeu a privacidade e o que mudaria. A entrevista não deve pedir valores, extratos ou identificação de contas reais.

**Indicadores.** A avaliação deve registrar, por participante e por tarefa, conclusão sem ajuda, tempo, erros e pontos de abandono; por semana, dias com registro (contagem de eventos, sem leitura dos valores), semanas ativas e retenção; ao final, proporção de participantes que registraram movimentações em pelo menos cinco dias por semana durante as quatro semanas, facilidade percebida, utilidade, confiança e intenção de continuar. A meta numérica de sucesso ainda deve ser definida com a cliente antes do início; a proposta ainda não tem manifestação da cliente e não estabeleceu um limiar numérico.

| Dimensão | Indicador | Como coletar |
| --- | --- | --- |
| Conclusão | Tarefas concluídas sem ajuda, tempo e erros | Observação do roteiro e registro por tarefa |
| Dificuldades | Pontos de abandono, dúvidas e pedidos de ajuda | Observação, questionário e entrevista |
| Recorrência | Dias com registro por semana, semanas ativas e retenção | Contagem de dias com registro no aplicativo, sem leitura de valores, e autorrelato |
| Percepção | Facilidade, utilidade, confiança e intenção de continuar | Questionário curto e entrevista |
| Privacidade | Desconforto, incidentes e dúvidas sobre dados | Questionário, entrevista e registro de incidentes |

**Cuidados com a privacidade.** A participação exige consentimento informado, explicando finalidade, duração, voluntariedade e possibilidade de retirada. As tarefas usam dados fictícios; não devem ser solicitados extratos bancários, números de conta, senhas ou informações financeiras identificáveis desnecessárias. Esses cuidados valem também para o acompanhamento longitudinal: a equipe não deve solicitar valores ou extratos, apenas a contagem de dias com registro e o autorrelato. Os registros devem usar identificadores anônimos, ficar em local restrito à equipe e ser eliminados após a análise, conforme o RNF32 e a LGPD. Capturas de tela com dados reais não devem ser coletadas.

**Limitações.** A execução depende de recrutamento efetivo, disponibilidade de APK ou Expo Go, verificação das notificações em aparelho, capacidade da equipe e condições de segurança da versão avaliada. A amostra é de conveniência e não permite generalização estatística. Os resultados não substituem a homologação formal nem comprovam, por si sós, a hipótese de uso continuado.

**Situação da proposta e próximos passos.** A equipe elaborou a proposta, que aguarda manifestação da cliente. Não há transcrição, ata ou link de comprovante nesta branch; o comprovante será incorporado quando estiver disponível. A ausência de comprovante decorre da ausência de confirmação até o momento, não de uma rejeição. A proposta não autoriza retirar, substituir ou encerrar automaticamente o diário financeiro, a entrevista contextual, a análise de tarefas ou o teste de protótipo. O próximo passo é obter a manifestação da cliente, recrutar os participantes e definir o cronograma de execução.

### Consistência entre documentos e pendências { #consistencia-er }

| Documento | O que registra | Consistência com esta síntese |
| --- | --- | --- |
| [Engenharia de Requisitos](engenharia_de_requisitos.md) | Processo planejado na seção 5.1 e evidências na seção 5.6 | Recebe a síntese por atividade, as técnicas executadas e as não executadas. |
| [Cronograma](cronograma.md#tecnicas-de-er-previstas-no-processo) | Datas originais, situação e reprogramação proposta | Mantém as datas originais e aponta para esta síntese; a divergência de condução permanece pendente e a afirmação sobre a validação dos protótipos está contextualizada na [seção 5.6](#validacao-prototipos). |
| [Registro de decisões](decisoes.md) | D09 a D12, D16, D20, D23, D24, D27, D28 e D30 a D33 | Não há decisão aprovada sobre reprogramar, substituir ou retirar as técnicas não executadas; as propostas permanecem pendentes. |
| [Solução](solucao.md#base-empirica-da-hipotese) | Hipótese de valor do MVP e ausência de observação direta | A proposta pós-disponibilização foi vinculada e aguarda manifestação da cliente; a execução e a validação empírica permanecem pendentes. |
| [MVP](mvp.md) | Escopo, incrementos e validação por caso de uso | Não foi alterado nesta issue; integração, publicação e homologação permanecem estados distintos. |
| [Evidências da DoD](evidencias_dod.md) | Disponibilização do APK, teste informado em aparelho e envio às clientes em 08/12/2026 | São etapas distintas da manifestação da cliente sobre a proposta, da execução da avaliação e da homologação formal. |
| [Requisitos Funcionais](requisitos_funcionais.md) e [Requisitos Não Funcionais](requisitos_nao_funcionais.md) | RFs, RNFs e regras de negócio | Os identificadores citados foram preservados; não houve criação de requisito novo. |
| [R09](atas/posts/r09.md) e [R10](atas/posts/r10.md) | Demonstrações, feedback e encaminhamentos | São tratadas como demonstração e feedback, não como teste estruturado ou homologação. |

A leitura consolidada é: as técnicas executadas sustentam o problema, o escopo, a priorização, a declaração e a representação inicial; as técnicas de observação direta e o teste com a amostra prevista não foram executados ou não têm evidência localizada. Por isso, a hipótese de uso continuado permanece uma proposta e a homologação formal não está comprovada. A proposta de avaliação pós-disponibilização aguarda manifestação da cliente e não foi executada; seus resultados ainda não existem.

## Histórico de versões

| Versão | Data | Descrição | Autor |
|---|---|---|---|
| 1.0 | 07/09/2026 | Adiciona topico de engenharia de requisitos | Natan França |
| 1.1 | 10/10/2026 | Explicita metodos de declaração de requisitos | Natan França |
| 1.2 | 10/10/2026 | Reestrutura processo de ER conforme issue #5 | Bruno Duarte |
| 1.3 | 12/10/2026 | Atualiza as referências entre seções e esclarece as pendências | Erick Alves |
| 1.4 | 23/10/2026 | Corrige checklist do DoR | Natan França |
| 1.5 | 31/10/2026 | Tema escuro, consulta flutuante, leitura contínua e atas em blog | Bruno Duarte |
| 1.6 | 31/10/2026 | Adiciona links para o Kanban e os backlogs no GitHub Projects | Bruno Duarte |
| 1.7 | 03/11/2026 | Referencia o Registro de decisões e registra a decisão da stack na seção 5.6; inclui o histórico de versões | Bruno Duarte |
| 1.8 | 07/11/2026 | Atualiza a situação dos casos de uso, dos wireframes e da matriz de rastreabilidade nas seções 5.1 e 5.6 (issue #26) | Dante Scarpati |
| 1.9 | 12/11/2026 | Inclui o OG na cadeia da seção 5.5, registra o estado de validação dos vínculos de CP7 e CP8, publica a matriz detalhada inicial por caso de uso e atualiza a situação dos UC01 a UC09 (issue #19) | Erick Alves |
| 1.10 | 13/11/2026 | Atualiza a seção 5.6: inclui a legenda de situações, registra as evidências da investigação do problema e da avaliação cruzada, as perguntas à cliente em reunião de 01/09/2026 (gravação no Teams), a situação do questionário (não aplicado) e a situação e os períodos das atividades previstas (diário financeiro, entrevista contextual, análise de tarefas e teste de protótipo) (issue #18) | Erick Alves |
| 1.11 | 14/11/2026 | Corrige a data da reunião de diagnóstico (R01, 29/08/2026), remove a referência à reunião de 01/09/2026 e retira da seção 5.6 as datas das atividades previstas, mantidas no cronograma (issue #18) | Erick Alves |
| 1.12 | 14/11/2026 | Liga a análise de riscos à nova página de riscos do projeto nas seções 5.1 e 5.6 (issue #17) | Bruno Duarte |
| 1.13 | 30/11/2026 | Retira a pendência de rastreabilidade do RF35 no UC08, resolvida pela nova redação do RF35 na proposta D30 (issue #103) | Dante Scarpati |
| 1.14 | 30/11/2026 | Registra as evidencias dos wireframes e distingue a prototipacao da validacao pela cliente (issue #89) | Evellyn Rocha |
| 1.15 | 30/11/2026 | Concilia evidencias do UC02 e UC06, checklists e feedback da R09 (issue #91) | Evellyn Rocha |
| 1.16 | 30/11/2026 | Registra a reprogramacao das tecnicas de ER e suas dependencias (issue #97) | Evellyn Rocha |
| 1.17 | 30/11/2026 | Concilia a validacao original do MVP, as mudancas posteriores, os resultados das tecnicas de ER, o feedback da R09 e as contribuicoes individuais (issue #85) | Evellyn Rocha |
| 1.18 | 30/11/2026 | Concilia matriz detalhada, cobertura funcional, checklists e evidencias tecnicas (issue #86) | Evellyn Rocha |
| 1.19 | 08/12/2026 | Registra a integração dos 16 UCs à main pelo PR #154 e distingue publicação, homologação e correspondência do APK (issue #160) | Leonardo Ramiro Alves de Oliveira |
| 1.20 | 08/12/2026 | Consolida a execução das técnicas de ER, individualiza as técnicas não executadas, registra o alcance das R09/R10, registra a proposta de avaliação pós-disponibilização ainda aguardando manifestação da cliente, mantém pendente a divergência de condução do teste de protótipo e concilia as evidências do teste gravado no Galaxy A56 e a referência do calendário ao PR #153 (issue #161) | Leonardo Ramiro Alves de Oliveira |
