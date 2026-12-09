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
| Verificação e Validação | Teste de protótipo com tarefas específicas | Cinco estudantes e três representantes de famílias | Roteiro de tarefas, como "registre uma despesa de xerox", "descubra quanto sobrou no mês" e "crie uma meta de reserva" | Bruno (condução) e Leonardo (observação) | Taxa de conclusão, erros e comentários por tarefa; ajustes nos requisitos |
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
| [UC01 — Gerenciar receitas](casos_de_uso.md#uc01-gerenciar-receitas) | [#28](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/28) | RF07, RF08, RF09, RF10 | CP1 → OE1 | Consultar issue de implementacao; cobertura por item a consolidar | [PR #48](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/48), integrado na `develop` | Consultar evidencias tecnicas do [PR #48](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/48) | Apresentado e aprovado. [Evidência por caso de uso](#validacao-uc01). |
| [UC02 — Gerenciar despesas](casos_de_uso.md#uc02-gerenciar-despesas) | [#29](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/29) | RF15, RF16, RF17, RF18 | CP1 → OE1 | Checklist da [#29](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/29) existente; evidências parcialmente consolidadas | [PR #55](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/55) e [PR #73](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/73), integrados na `develop` | [PR #55](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/55): 574 testes aprovados na rodada relatada; integração posterior com categorias no [PR #73](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/73) | Apresentado e aprovado. [Evidência por caso de uso](#validacao-uc02). |
| [UC03 — Consultar resumo financeiro](casos_de_uso.md#uc03-consultar-resumo-financeiro) | [#30](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/30) | RF11, RF40 | CP4 → OE3 | Consultar issue de implementacao; cobertura por item a consolidar | [PR #69](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/69), integrado na `develop` em 24/11/2026 | Consultar evidencias tecnicas do [PR #69](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/69) | Apresentado e aprovado. [Evidência por caso de uso](#validacao-uc03). |
| [UC04 — Gerenciar saldo mensal](casos_de_uso.md#uc04-gerenciar-saldo-mensal) | [#31](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/31) | RF34, RF35 | CP4 → OE3 | Consultar issue de implementacao; cobertura por item a consolidar | [PR #68](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/68), integrado na `develop` | Consultar evidencias tecnicas do [PR #68](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/68) | Apresentado e aprovado. [Evidência por caso de uso](#validacao-uc04). |
| [UC05 — Monitorar limites de gastos](casos_de_uso.md#uc05-monitorar-limites-de-gastos) | [#32](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/32) | RF37, RF38 | CP3 → OE2 | Consultar issue de implementacao; cobertura por item a consolidar | [PR #118](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/118), integrado na `develop` | Consultar evidencias tecnicas do [PR #118](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/118) | Apresentado e aprovado. Recebimento do alerta em aparelho ainda por verificar. [Evidência por caso de uso](#validacao-uc05). |
| [UC06 — Gerenciar categorias](casos_de_uso.md#uc06-gerenciar-categorias) | [#43](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/43) | RF19; RF65, RF66 e RF67 (propostos) | CP2 → OE2 | Checklist da [#43](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/43) parcial; issue fechada; pendências de validação não equivalem a itens concluídos | [PR #58](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/58) + [PR #73](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/73), integrados à `develop` no merge [9e373e9](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/9e373e9); Complementado pelo [PR #76](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/76), integrado em 22/11/2026; migrations 001–007, categorias/despesas, sincronização e tombstones | `mobile/tests/service/categorias.test.ts`, `tests/db/schema.test.ts`, `tests/db/migrations.test.ts`, `tests/service/sync.test.ts`, `tests/rules/firestore.rules.test.ts` — 1.153 testes/63 suítes, 90 de migrations e 57 de Rules; CI [44703149839](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/actions/runs/44703149839) 2/2 e pós-merge [44704829462](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/actions/runs/44704829462) 2/2; [PR #76](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/76): 1.242 testes em 68 suítes e 70 testes de Security Rules relatados no PR #76; smoke local em Expo Go Android, sem comprovacao de autenticacao e sincronizacao real | Apresentado e aprovado. A #43 ainda registra a situação anterior da homologação. [Evidência por caso de uso](#validacao-uc06). |
| [UC07 — Consultar evolução mensal](casos_de_uso.md#uc07-consultar-evolucao-mensal) | [#44](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/44) | RF68 (proposto) | CP4 → OE3 | Consultar issue de implementacao; cobertura por item a consolidar | [PR #122](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/122), integrado na `develop` | Consultar evidencias tecnicas do [PR #122](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/122) | Apresentado e aprovado. [Evidência por caso de uso](#validacao-uc07). |
| [UC08 — Gerenciar saldo inicial](casos_de_uso.md#uc08-gerenciar-saldo-inicial) | [#45](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/45) | RF35 (proposto, inclui saldo inicial e mes de referencia conforme D30) | CP4 → OE3 | Consultar issue de implementacao; cobertura por item a consolidar | [PR #119](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/119), integrado na `develop` | Consultar evidencias tecnicas do [PR #119](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/119) | Apresentado e aprovado. [Evidência por caso de uso](#validacao-uc08). |
| [UC09 — Monitorar consumo por categoria](casos_de_uso.md#uc09-monitorar-consumo-por-categoria) | [#46](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/46) | RF39 | CP3 → OE2 | Consultar issue de implementacao; cobertura por item a consolidar | [PR #80](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/80), integrado na `develop` | Consultar evidencias tecnicas do [PR #80](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/80) | Apresentado e aprovado. [Evidência por caso de uso](#validacao-uc09). |
| [UC10 — Autenticar usuário](casos_de_uso.md#uc10-autenticar-usuario) | [Backlog](https://github.com/orgs/mdsreq-fga-unb/projects/130) | RF01, RF02, RF06, RF31 | CP5 → OE1 | pendente de consolidacao | [PR #81](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/81), integrado na `develop` | Consultar evidencias do [PR #81](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/81) | Apresentado e aprovado. [Evidência por caso de uso](#validacao-uc10). |
| [UC11 — Gerenciar perfil](casos_de_uso.md#uc11-gerenciar-perfil) | [Backlog](https://github.com/orgs/mdsreq-fga-unb/projects/130) | RF03, RF04, RF05 | CP5 → OE1 | pendente de consolidacao | [PR #135](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/135), integrado na `develop`; [PR #137](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/137), integrado no merge `14e98b7` | Consultar evidencias do [PR #135](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/135) | Apresentado e aprovado. [Evidência por caso de uso](#validacao-uc11). |
| [UC12 — Gerenciar metas financeiras](casos_de_uso.md#uc12-gerenciar-metas-financeiras) | [Backlog](https://github.com/orgs/mdsreq-fga-unb/projects/130) | RF12, RF13, RF14, RF20, RF36 | CP3 → OE2 | pendente de consolidacao | [PR #120](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/120), integrado na `develop` | Consultar evidencias do [PR #120](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/120) | Apresentado e aprovado. [Evidência por caso de uso](#validacao-uc12). |
| [UC13 — Acompanhar conquistas e pontuação](casos_de_uso.md#uc13-acompanhar-conquistas-e-pontuacao) | [Backlog](https://github.com/orgs/mdsreq-fga-unb/projects/130) | RF44, RF45, RF46 | CP8 → OE4 (pendente de confirmacao pela cliente) | pendente de consolidacao | [PR #132](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/132), integrado na `develop` | Consultar evidencias do [PR #132](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/132) | Apresentado e aprovado. [Evidência por caso de uso](#validacao-uc13). |
| [UC14 — Configurar notificações](casos_de_uso.md#uc14-configurar-notificacoes) | [Backlog](https://github.com/orgs/mdsreq-fga-unb/projects/130) | RF58 | CP6 → OE1 | pendente de consolidacao | [PR #127](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/127), integrado na `develop` | Consultar evidencias do [PR #127](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/127) | Avaliação em aparelho e aceite das clientes pendentes. [Evidência por caso de uso](#validacao-uc14). |
| [UC15 — Consultar tutorial inicial](casos_de_uso.md#uc15-consultar-tutorial-inicial) | [Backlog](https://github.com/orgs/mdsreq-fga-unb/projects/130) | RF55 | CP6 → OE1 | pendente de consolidacao | [PR #117](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/117), integrado na `develop` | Consultar evidencias do [PR #117](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/117) | Apresentado e aprovado. [Evidência por caso de uso](#validacao-uc15). |
| [UC16 — Acompanhar sincronização](casos_de_uso.md#uc16-acompanhar-sincronizacao) | [Backlog](https://github.com/orgs/mdsreq-fga-unb/projects/130) | RF62, RF59 | CP6 → OE1; CP1 → OE1 | pendente de consolidacao | [PR #121](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/121), integrado na `develop` | Consultar evidencias do [PR #121](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/121) | Apresentado e aprovado. Sincronização real ainda por comprovar. [Evidência por caso de uso](#validacao-uc16). |

**Cobertura documental dos RFs do MVP:** Os UC10 a UC16 passaram a documentar conta, perfil, metas, gamificacao, notificacoes, tutorial e sincronizacao. A cobertura deve ser conferida pelos requisitos funcionais declarados em cada caso de uso. Os vínculos explícitos de RF32, RF33, RF41, RF42 e RF61 foram conciliados na subseção [Rastreabilidade detalhada](#rastreabilidade-166); RF32 e RF33 passaram a principais nos UC01 e UC02, e RF41/RF42 permanecem com cobertura parcial. A existência de um fluxo relacionado não comprova a cobertura integral do requisito.

**Pendências de rastreabilidade registradas:**

- O RF68 foi formalizado como proposta na CP4, com origem documental no UC07, RN12 e issue #44. A implementacao possui evidencia no PR #122. A prioridade no MVP e o aceite da proposta devem ser confirmados pela equipe e pela cliente.
- Os checklists existentes nas issues e os criterios publicados nos casos de uso podem ser reutilizados. A correspondencia individual entre item, fluxo, requisito e evidencia permanece em consolidacao.
- Existem evidências de testes técnicos nos PRs de implementação. A homologação e o aceite da cliente devem ser comprovados separadamente.

### Conciliação das issues de implementação

Consulta realizada em 30/11/2026 (issue #91).

| Caso de uso | Evidência | Encaminhamento |
| --- | --- | --- |
| UC02 | [#29](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/29) fechada; PRs #55 e #73 integrados | Consolidar o checklist com as evidências de cada item, sem presumir aceite |
| UC06 | [#43](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/43) fechada; PRs #58 e #76 integrados | Comprovar o recálculo de indicadores e alertas (UC05/UC09), o login para sincronização (UC10), a publicação das Rules e a sincronização no Firestore real, a migração nativa com inspeção de `user_version` e atualizar o registro de aprovação na #43, detalhando a faixa percentual da #71 se aplicável |
| UC05 e UC09 | PRs #118 e #80 integrados | Verificar os cenários de integração com UC02 e UC06 |
| UC10 e UC16 | PRs #81 e #121 integrados | Comprovar autenticação e sincronização real; considerar as falhas da R09 |
| UC12 e UC15 | [R09](atas/posts/r09.md) | Registrar feedback, ajustes e resultados da revalidação |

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

### Conciliação de datas, versões e estados (issue #166) { #conciliacao-166 }

Esta seção confronta registros produzidos em momentos diferentes. A data da fonte não é a data do fato: uma página pode registrar corretamente o estado de 30/11/2026 e continuar desatualizada em 08/12/2026. O objetivo é identificar a situação vigente sem apagar o histórico.

**Estados usados.**

| Estado | O que significa | O que não significa |
| --- | --- | --- |
| Planejamento | A atividade, a data ou o escopo foram previstos. | Execução ou entrega. |
| Implementação | Há código ou incremento produzido. | Integração, publicação ou aceite. |
| Integração à `develop` | O incremento foi mesclado na branch de desenvolvimento. | Presença na `main` ou em release. |
| Integração à `main` | O incremento está presente na branch principal por ancestralidade de commits. | Release, APK correspondente ou homologação. |
| Teste automatizado | Há execução registrada de teste. | Teste em aparelho, UAT ou homologação. |
| Demonstração | O fluxo foi apresentado e recebeu feedback. | Teste estruturado ou aceite formal. |
| Publicação de release | Existe tag/release publicada. | Correspondência entre APK, build e commit. |
| Disponibilização do APK | Existe asset de APK. | Envio, instalação, uso ou aceite. |
| Homologação formal | Há aceite registrado dos fluxos e da versão avaliada. | Aprovação atribuída pela equipe ou feedback em demonstração. |

O GitHub Pages é construído a partir da branch `docs` pelo workflow `.github/workflows/deploy-pages.yml`. O site não atualiza automaticamente o corpo de issues ou PRs; por isso, uma página pode registrar o estado vigente enquanto a issue correspondente ainda descreve o estado anterior. A data e a versão de cada fonte devem ser lidas em conjunto com esta matriz.

**Matriz de informações históricas e vigentes.**

| Fonte | Registro anterior | Data ou versão | Evidência posterior | Commit ou PR | Situação vigente | Pendência |
| --- | --- | --- | --- | --- | --- | --- |
| [MVP](mvp.md#recorte-executavel) | Integração à branch principal e entrega do APK com CI verde pendentes. | 1.27, 08/12/2026 | PR #154 integrou os 16 UCs à `main` em 30/11/2026, 22:12 BRT; release `v1.0.0` publicada em 01/12/2026, 09:43 BRT. | `33607d70`, tag `694a995`, [PR #177](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/177) | Integração à `main` e release existem; homologação e correspondência do APK não estão comprovadas. | Conciliar a redação com o PR #177 e o PR #180; registrar a correspondência APK–EAS–commit. |
| [MVP](mvp.md#recorte-executavel) | Os cartões e as issues seriam fechados automaticamente pela automação do quadro. | 1.27, 08/12/2026 | O script do quadro movimenta cartões; o fechamento de issue é evento distinto e precisa ser comprovado no histórico do item. | [PR #177](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/177) | A automação não deve ser usada como prova de fechamento, implementação ou homologação. | Corrigir o texto do MVP; não tratar Done como conclusão. |
| [Engenharia de Requisitos](#situacao-da-validacao-por-caso-de-uso) | 15 dos 16 UCs apresentados e aprovados. | 1.18, 30/11/2026 | R09/R10 registram feedback; a aprovação é atribuição da equipe; o UC14 segue sem aceite. | R09, R10 e [PR #177](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/177) | Feedback positivo e aprovação atribuída; homologação formal não comprovada. | Conciliar com o PR #177; registrar evidência de UAT e aceite. |
| [Issue #151](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/151) | Exclusão de conta e limpeza local não implementadas na `develop`. | Corpo original, 03/12/2026 | PR #137 integrado à `develop` em 30/11/2026 e à `main` pelo PR #154; testes oficiais 8/8; execução `48196828464` removeu 2 pedidos, sem falhas. | [PR #137](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/137), [PR #154](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/154), `8a26cb26` | Código local e processamento remoto comprovados para dois pedidos; D29/D35, prazos, backups e homologação pendentes. | Atualizar a issue; validar prazos e mensagens; registrar a evidência operacional. |
| [Issue #144](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/144) | Decidir entre lista e calendário; lista provisória. | Corpo original, 03/12/2026 | R10 registra preferência de Leinad pelo calendário; calendário integrado em `c5174ef`; 32 testes de resumo aprovados. | `c5174ef`, [PR #139](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/139) | Calendário implementado; Maria Vitória não se manifestou no trecho; validação com as duas participantes pendente. | Atualizar a issue; manter aberta apenas pela validação. |
| [Issue #143](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/143) | Validar a D30 e implementar o saldo acumulado. | Corpo original, 03/12/2026 | R10 considerou claros os nomes e confirmou o alerta de saldo negativo; implementação de saldo acumulado e rótulos ainda pendente. | R10; PR #180 (matriz da #162) | D30 parcialmente confirmada; implementação anterior à decisão. | Atualizar a issue; implementar #143 e registrar os cenários de teste. |
| [Issue #140](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/140) | Identificar lançamentos previstos; decisão pendente. | Corpo original, 03/12/2026 | D32 e R10 confirmam que o lançamento futuro entra na soma e deve ser identificado como “Previsto”; implementação ainda ausente. | R10; D32 | Regra registrada; identificação visual pendente. | Implementar #140; atualizar issue e testes. |
| [Issues #146 e #157](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/146) | Alertas de metas e repetição por nova travessia pendentes. | Corpo original, 03/12/2026 | R10 confirmou a repetição e os alertas de metas; a implementação continua parcial. | R10; D31 | Repetição e metas confirmadas; código não implementado; mês sem receitas, 100% e textos seguem pendentes. | Implementar #146 e #157; não declarar a D31 integralmente homologada. |
| [Issue #147](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/147) | UC05 usa configuração própria, não a preferência “limite”. | Corpo original, 03/12/2026 | A #162 confirmou o uso de `preferencias_alertas_por_tipo`; a R10 registrou ativação na primeira meta, sem detalhamento. | R10; D25/D27 | Preferência do UC14 não consumida; ativação e sincronização não implementadas. | Atualizar #147; detalhar e implementar os comportamentos pendentes. |
| [Issue #142](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/142) | Sincronização real não comprovada; Rules não publicadas. | Registro anterior a 08/12/2026 | Commit `72766a7` registra publicação das Rules, envio/restauração em seis UCs e convergência entre dois aparelhos. | `72766a7` | Sincronização real registrada conforme relato da equipe; preferências, isolamento entre contas e exclusão não estão cobertos. | Manter o alcance delimitado; não confundir com homologação. |
| [PR #180 / issue #162](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/180) | Matriz de conciliação funcional em preparação. | 08/12/2026 | O PR #180 tem 1 commit e 3 arquivos; permanece aberto. | `10f42d6` | Conciliação documental disponível, mas não integrada à `docs`. | Integrar e conciliar com #177/#178/#179. |
| [PR #177](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/177) | Processo, timeboxes e versão entregue ainda não consolidados no site. | 1.27 reservada | O PR altera 8 arquivos e adiciona `processo_e_entrega.md`; permanece aberto. | `a57c1c3` | Consolidação existe no PR, não na base. | Integrar e renumerar a versão 1.27 do MVP, que colide com a #142. |
| Release e APK | APK disponível na release `v1.0.0`; CI verde no commit `396a840`; Mobile Release cancelada. | 01/12/2026 | O asset do APK existe; não há correspondência comprovada entre APK, build EAS e commit da tag. A `main` `8a26cb2` altera apenas workflows operacionais, não o APK publicado. | Tag `694a995`; CI `396a840`; `8a26cb2` | Disponibilização existe; correspondência e homologação não comprovadas. | Registrar vínculo APK–EAS–commit (#170). |
| `develop` e `main` | Incrementos integrados à `develop` ao longo de novembro; 16 UCs integrados à `main`. | 30/11/2026 | `main` atual `8a26cb2`; tag `694a995`; `mobile/` permanece idêntico à tag; a `main` incorporou apenas mudanças operacionais de CI/workflow da exclusão. | PR #154, `b0c20cd`, `8a26cb2` | Integração à `main` concluída; código móvel não mudou; infraestrutura operacional evoluiu depois da release. | Homologação, correspondência do APK e validações de fluxo pendentes. |
| GitHub Pages e GitHub | O site publica a branch `docs`; as issues permanecem em estado próprio. | Workflow `deploy-pages.yml` | O deploy roda em push para `docs`; issues não são atualizadas automaticamente pelo site. | `.github/workflows/deploy-pages.yml` | Página e issue podem divergir legitimamente por data. | Atualizar issues separadamente; indicar a data/versão nas fontes. |

**Workflow de exclusão de conta em 08/12/2026 (09/12 UTC).** O workflow "Processar exclusões de conta" teve 11 execuções registradas. As execuções 1 a 7, entre 02/12 e 08/12/2026, falharam na etapa "Autenticar no Google Cloud". As execuções 8 e 9, de 08/12/2026, 21h BRT (09/12 UTC), passaram da autenticação e falharam no processamento com `Falha no processamento: 403`. A execução 10 (`48196435389`, commit `b0c20cd`) concluiu o diagnóstico sem remover contas. A execução 11 (`48196828464`, commit `8a26cb26`) processou a fila com sucesso: o job `147938707574` registrou "Pedidos encontrados: 2, removidos: 2, vencidos na execução: 0, falhas: 0". Isso comprova o processamento de dois pedidos no ambiente real; não comprova, por si só, o cumprimento integral dos prazos da RN04, a política de backups, a validação das mensagens da D35 ou a homologação pela cliente.

### Rastreabilidade detalhada dos RF32, RF33, RF41, RF42 e RF61 { #rastreabilidade-166 }

Os cinco RFs já aparecem no catálogo e em casos de uso, mas os vínculos explícitos estavam incompletos. A análise abaixo distingue vínculo documental, implementação, teste e cobertura integral. A matriz funcional da #162, no [PR #180](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/180), não é duplicada aqui.

| RF | Vínculo principal | Fluxos e critérios | Implementação | Testes | Cobertura | Lacuna |
| --- | --- | --- | --- | --- | --- | --- |
| **RF32** | UC01 e UC02, fluxo A e FA07. | Registrar receita/despesa com intervalo, unidade (dias, meses ou anos) e término opcional; gerar ocorrências individuais (RN19). | `registrarReceita`/`registrarDespesa`, `criarSerie` e `gerarOcorrencias`; horizonte de 12 meses quando não há término. | `tests/service/receita/recorrencia.test.ts`, `tests/service/despesas.recorrencia.test.ts`, `tests/service/receita/serie.test.ts` e `tests/service/despesas.recorrencia-editar-excluir.test.ts`. | **Implementado e testado**; vínculo principal explícito. | Homologação da regra e validação em aparelho; o limite de 3.700 ocorrências é regra implementada, não validada pela cliente. |
| **RF33** | UC01 e UC02, fluxo C e FA08. | Editar apenas a ocorrência selecionada; preservar as demais; oferecer “esta”, “esta e as próximas” e “todas” (RN19). | `editarReceita`/`editarDespesa` com `EscopoSerie`; testes separam ocorrência única, próximas e série inteira. | `tests/service/despesas.recorrencia-editar-excluir.test.ts`, `tests/service/receita/serie.test.ts`, `tests/service/serie.mudancaData.test.ts` e `tests/service/receita/edicaoSerie.extras.test.ts`. | **Implementado e testado**; vínculo principal explícito. | Homologação da regra e validação dos casos de série com ocorrências alteradas; D32 ainda tem pontos não discutidos. |
| **RF41** | UC03, requisito relacionado. | Gráfico de barras com total de despesas por categoria, valores como rótulos e categorias na legenda, no período selecionado. | `GastosPorCategoria` oferece variante de relatório com barras horizontais e uma variante de pizza; o resumo usa a pizza e também o relatório. | Não há teste específico de `GastosPorCategoria`; `Resumo.test.tsx` cobre o resumo, não a forma do gráfico. | **Cobertura parcial.** Há gráfico e valores por categoria, mas o tipo e a legenda não correspondem integralmente à redação; a pizza não é gráfico de barras. | Alinhar o gráfico ao RF41 ou registrar decisão de alteração; criar teste específico. |
| **RF42** | UC03, requisito relacionado. | Percentual de participação de cada categoria no total de despesas; não apresentar percentual sem despesas; não ajustar a soma a 100% (RN21). | `GastosPorCategoria` calcula `proporcao = gasto / totalExibido`, com uma casa decimal; inclui “Sem categoria ativa” e, na pizza, agrupa categorias próprias em “Outras”. | Não há teste específico do percentual; o teste do resumo não valida a fórmula. | **Cobertura parcial.** A fórmula existe, mas não há teste dedicado e o agrupamento “Outras” altera a apresentação por categoria. | Criar teste de fórmula, despesas sem categoria e estado sem despesas; decidir sobre “Outras”. |
| **RF61** | Transversal: UC01 a UC09, UC12 a UC15; UC10, UC11 e UC16 condicionais. | Funcionalidades financeiras individuais sem conta, com dados locais; conta apenas para sincronização/restauração. | Base SQLite local; `firebaseConfigurado` é opcional; UC10/UC11/UC16 tratam conta, limpeza e sincronização inativa. | `tests/db/metas.proprietario-uc10.test.ts` (metas sem conta), `tests/features/sincronizacao/service.test.ts` (base local sem sessão), `tests/features/notificacoes/preferencias.test.ts` (preferência local) e testes de UCs locais. | **Cobertura transversal parcial.** A arquitetura e vários fluxos são locais; não há um teste ponta a ponta de todos os UCs sem conta. | Executar roteiro integrado sem conta e offline; verificar separação de bases e limites de sincronização. |

**Vínculos do RF61 por caso de uso.**

| UC | Uso sem conta | Evidência ou limite |
| --- | --- | --- |
| UC01 e UC02 | Sim | Serviços locais e testes de recorrência/despesas; sem teste dedicado “sem conta” para todos os fluxos. |
| UC03 e UC04 | Sim | Cálculos locais; testes de resumo e saldo. |
| UC05 e UC06 | Sim | Alertas e categorias locais; testes de alertas e categorias. |
| UC07, UC08 e UC09 | Sim | Evolução, saldo inicial e consumo calculados localmente; testes correspondentes. |
| UC12 e UC13 | Sim | Metas sem conta testadas; conquistas calculadas localmente. |
| UC14 | Sim | Preferências locais testadas; sincronização das preferências não implementada. |
| UC15 | Sim | Tutorial funciona offline; não foi localizado teste específico de ausência de conta. |
| UC10 | Condicional | Conta opcional; a ausência de sessão não impede os fluxos locais. |
| UC11 | Condicional | Limpeza local sem conta implementada e testada. |
| UC16 | Condicional | Estado de sincronização inativa sem conta; envio dependente de conta. |

**Leitura:** RF32 e RF33 passam a ser requisitos principais dos UC01 e UC02. RF41 e RF42 permanecem relacionados ao UC03, com cobertura parcial e sem teste específico. RF61 é transversal, com cobertura documental e arquitetural, mas sem um teste integrado de todos os UCs sem conta. Nenhum dos cinco deve ser declarado integralmente homologado apenas pela existência do vínculo.

### Propagação das decisões (D24 a D36) { #propagacao-decisoes-166 }

A matriz funcional da #162, no PR #180, registra o comportamento por RF. Esta tabela concentra a propagação entre decisão, requisito, caso de uso, checklist, teste, protótipo e implementação.

| Decisão | Validação e motivo | RF, RN e RNF | UC e fluxo/critério | Checklist e teste | Protótipo | Implementação e versão | Issue/PR | Pendência |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **D24** (20/11/2026) — faixa de 1% a 100% e proteção das categorias padrão | Decisão da equipe; homologação da cliente pendente. | RF19, RF65–RF67; RN13, RN14. | UC06; limites e categorias padrão. | #71; testes de categorias e migrations. | Sem evidência de atualização do protótipo. | Implementada na `v1.0.0`/`main`. | #71 | Homologação da cliente. |
| **D25** (26/11/2026) — preferências do RF58 | Decisão da equipe; R10 acrescentou ativação na primeira meta, sem detalhamento. | RF37, RF38, RF46, RF58; RN03. | UC05, UC13 e UC14. | #147; `preferencias.test.ts`. | Tela do Perfil; atualização para ativação na primeira meta não localizada. | Preferências implementadas; ativação e consumo pelo UC05 pendentes. | #147 | Detalhar e implementar ativação, permissão e sincronização. |
| **D26** (27/11/2026) — edição independente de e-mail e senha | Proposta; alinhamento com UC11 pendente. | RF04; RNF14. | UC11; edição de perfil. | Issue #110; testes de conta. | Tela de perfil; sem evidência de atualização específica. | Implementação de perfil existe; independência das operações não comprovada. | #110 | Validar com a equipe e a cliente. |
| **D27** (27/11/2026) — abrangência e sincronização das preferências | Proposta; R10 confirmou apenas o alerta de saldo sempre ligado. | RF58, RF62; RN18. | UC14 e UC16. | #147; `preferencias.test.ts`. | Tela de preferências; sem evidência de sincronização. | Preferências locais; `estado_sync` pendente sem envio/restauração. | #147 | Implementar sincronização e restauração. |
| **D28** (30/11/2026) — selos e pontuação | Proposta; R10 preferiu níveis bronze/prata/ouro, sem critérios. | RF44–RF46; RNF22. | UC13. | #149; `Conquistas.test.tsx`, `MANUAL-UC13.md`. | Níveis simbólicos implementados; critérios não definidos. | Implementação existe na `v1.0.0`/`main`. | #149 | Validar critérios e aceite. |
| **D29** (27/11/2026) — limpeza local e exclusão | Proposta; R10 aceitou 30 dias. | RF05; RN04, RN06; RNF17, RNF34. | UC10 e UC11. | #151; `remocao-conta.test.ts` 8/8; execução `48196828464`. | Telas de perfil/conta; mensagens implementadas. | Código local e processamento remoto de 2 pedidos comprovados; prazos da RN04, backups e homologação pendentes. | #151 | Backups, prazos e validação. |
| **D30** (30/11/2026) — resultado, saldo anterior, acumulado e inicial | Nomes e alerta confirmados na R10; cálculo completo não homologado. | RF34, RF35; RN15–RN18. | UC03, UC04 e UC08. | #143; `saldo.test.ts`, `ResumoFinanceiro.test.tsx`. | Sem evidência de atualização do protótipo. | Comportamento anterior à D30 na `v1.0.0`/`main`; saldo acumulado ausente. | #143 | Implementar e testar os seis cenários. |
| **D31** (30/11/2026) — limites, indicadores e alertas | Parcial; R10 confirmou repetição e alertas de metas. | RF37–RF39; RN02, RN03, RN14. | UC05, UC09 e UC12. | #146, #157, #145; `alertas-uc05.test.ts`. | Sem evidência de atualização do protótipo. | Categorias implementadas; metas, travessia e percentual com uma casa pendentes. | #146, #157, #145 | Validar mês sem receitas, 100% e textos. |
| **D32** (30/11/2026) — datas, séries e previstos | Parcial; R10 confirmou último dia do mês e lançamentos previstos. | RF07, RF09, RF10, RF15, RF17, RF18, RF32, RF33, RF43; RN12, RN19. | UC01, UC02, UC03, UC05, UC09 e UC12. | #140; testes de recorrência e séries. | Sem evidência de atualização do protótipo. | Datas e séries implementadas; marcação “Previsto” ausente. | #140 | Implementar identificação e validar 29/02 e edição de séries. |
| **D33** (30/11/2026) — metas financeiras | Meta ampla e duas formas de valor guardado confirmadas na R10; situações/prazo não discutidos. | RF12–RF14, RF20, RF36; RN22. | UC12. | #158; `metas.calculadoras.test.ts` e testes de metas. | Sem evidência de atualização do protótipo. | Meta ainda exige categoria; valor guardado aceita total/aporte. | #158 | Implementar meta ampla e validar situações. |
| **D34** (30/11/2026) — e-mail, senha e ligações | Proposta; R10 demonstrou, mas não registrou concordância. | RF01, RF31; RN23; RNF32. | UC10. | Testes de conta e autenticação. | Telas de conta; sem evidência de atualização do protótipo. | Implementação conforme a proposta na `v1.0.0`/`main`. | Sem issue de código específica | Validação da cliente. |
| **D35** (30/11/2026) — estados e mensagens da exclusão | Proposta; R10 aceitou o prazo. | RF05; RN04; RNF32. | UC10 e UC11. | #151; testes de remoção e regras; execução `48196828464`. | Mensagens implementadas; sem evidência de atualização do protótipo. | Código local e processamento remoto de 2 pedidos comprovados; estados, mensagens e homologação pendentes. | #151 | Validar mensagens, prazos e estados. |
| **D36** (30/11/2026) — estados e mensagens da sincronização | Proposta; sem validação integral. | RF59, RF61, RF62; RN06, RN07. | UC10, UC14 e UC16. | #152; testes de sincronização. | Tela de sincronização; “inativa” pendente. | Estados implementados; sem conta ainda mostra “Pendente”. | #152 | Ajustar tela e validar mensagens. |

A matriz não declara todos os artefatos conciliados. Onde não foi localizada atualização do protótipo, do checklist ou do teste, a lacuna permanece explícita.

### Catálogo, grafo e páginas geradas { #catalogo-grafo-166 }

O hook `hooks/rastreabilidade.py` lê a tabela de RFs, os cabeçalhos `## UCxx`, as linhas `**Requisitos funcionais:**` e `**Funcionais:**`, as seções `### RNxx` e a tabela de priorização do MVP. A partir disso, gera uma página por item em `consulta/`, os dados do catálogo, o grafo e as relações nos dois sentidos. A linha `**Funcionais:**` separa principais e relacionados pelo marcador `Relacionados:`.

Com a correção documental:

- RF32 e RF33 passam a ser principais nos UC01 e UC02;
- RF41 e RF42 permanecem relacionados ao UC03, com cobertura parcial;
- RF61 aparece como relacionado nos UCs locais e condicionais;
- as páginas `consulta/rf/RF32`, `RF33`, `RF41`, `RF42` e `RF61` devem listar os vínculos;
- o grafo deve refletir as mesmas relações.

Não foi necessário alterar o hook: os vínculos são extraídos dos documentos de origem. Se a extração falhar, a correção deve ser feita primeiro nos documentos; uma alteração de hook exigiria teste de regressão específico.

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
| RF32 | CP1, R03 | UC01 e UC02, principal | Vínculo consolidado; implementação e testes verificados na [rastreabilidade detalhada](#rastreabilidade-166). |
| RF33 | CP1, R03 | UC01 e UC02, principal | Vínculo consolidado; escopos de edição e testes verificados na [rastreabilidade detalhada](#rastreabilidade-166). |
| RF41 | CP4, R01 e D21 | UC03, relacionado | Cobertura parcial; gráfico e teste específico pendentes ([detalhe](#rastreabilidade-166)). |
| RF42 | CP4, R04 e D21 | UC03, relacionado | Cobertura parcial; fórmula e estado sem despesas sem teste dedicado ([detalhe](#rastreabilidade-166)). |
| RF61 | CP5, D10, D12 e D20 | UC01 a UC09, UC12 a UC15; UC10, UC11 e UC16 condicionais | Cobertura transversal parcial; roteiro integrado sem conta pendente ([detalhe](#rastreabilidade-166)). |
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

A equipe confirmou a aprovação de 15 dos 16 casos de uso com base nos feedbacks positivos de Leinad Santos França e Maria Vitória durante as demonstrações registradas nas atas [R09](atas/posts/r09.md#feedback-e-encaminhamentos) (29/11/2026) e [R10](atas/posts/r10.md#guia-da-gravacao-por-caso-de-uso) (30/11/2026). A tabela abaixo reúne os trechos localizados nas atas e a confirmação da equipe por caso de uso.

Todos os 16 casos de uso estão integrados à branch `main`, incluindo o UC14 (Configurar notificações), cujo teste de aceitação pelas clientes (UAT) em aparelho ficou pendente. A coluna de commits identifica os incrementos no repositório. As atas não identificam a versão ou o commit exibido em cada sessão. O recrutamento de estudantes e representantes de famílias para o teste estruturado não ocorreu.

| Caso de uso | Commit do incremento | Evidência | Situação |
| --- | --- | --- | --- |
| <span id="validacao-uc01"></span>UC01 — Receitas | [`1bc4f74`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/1bc4f74) | [R09](atas/posts/r09.md#feedback-e-encaminhamentos) · 11:09–13:22, demonstração da recorrência e avaliação positiva das opções. O [DoD técnico de 16/11](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/28#issuecomment-6851833585) registra os níveis 2 e 3 como pendentes. | Apresentado e aprovado. |
| <span id="validacao-uc02"></span>UC02 — Despesas | [`9365fc2`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/9365fc2) | [R09](atas/posts/r09.md#feedback-e-encaminhamentos) · 14:19–15:58 e 17:48–21:42, recorrência, edição e filtros. Maria Vitória elogiou a seleção de mais de uma classificação. | Apresentado e aprovado. |
| <span id="validacao-uc03"></span>UC03 — Resumo financeiro | [`e0ae6a2`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/e0ae6a2) | [R09](atas/posts/r09.md#feedback-e-encaminhamentos) · 32:43 e 34:41–35:01, sugestões de cores e ícones. [R10](atas/posts/r10.md#guia-da-gravacao-por-caso-de-uso) · 11:22–12:27 e 26:13–27:32, ajustes demonstrados e preferência de Leinad pelo calendário. | Apresentado e aprovado. |
| <span id="validacao-uc04"></span>UC04 — Saldo mensal | [`272c0de`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/272c0de) | [R09](atas/posts/r09.md#feedback-e-encaminhamentos) · 24:37–27:05, a equipe simulou gastos acima da receita a pedido de Leinad e mostrou o aviso de saldo negativo. | Apresentado e aprovado. |
| <span id="validacao-uc05"></span>UC05 — Limites de gastos | [`1a7de90`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/1a7de90) | [R09](atas/posts/r09.md#feedback-e-encaminhamentos) · 27:06–29:50, tentativa de alerta sem confirmação de recebimento. [R10](atas/posts/r10.md#guia-da-gravacao-por-caso-de-uso) · 01:59–05:51, concordância sobre alertas para metas de gasto. | Apresentado e aprovado. Recebimento do alerta em aparelho ainda por verificar. |
| <span id="validacao-uc06"></span>UC06 — Categorias | [`8d44d97`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/8d44d97) | [R09](atas/posts/r09.md#feedback-e-encaminhamentos) · 33:08–33:51 e 35:09, cadastro, limite e uso em despesa. [R10](atas/posts/r10.md#guia-da-gravacao-por-caso-de-uso) · 26:13–27:32, ícones padrão e atalho. | Apresentado e aprovado. A #43 ainda registra a situação anterior da homologação. |
| <span id="validacao-uc07"></span>UC07 — Evolução mensal | [`184cc0b`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/184cc0b) | [R09](atas/posts/r09.md#feedback-e-encaminhamentos) · 13:34–14:19, a equipe apresentou a evolução mensal. | Apresentado e aprovado. |
| <span id="validacao-uc08"></span>UC08 — Saldo inicial | [`004d575`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/004d575) | [R10](atas/posts/r10.md#guia-da-gravacao-por-caso-de-uso) · 34:50–35:18, cadastro e reflexo no saldo do mês anterior. | Apresentado e aprovado. |
| <span id="validacao-uc09"></span>UC09 — Consumo por categoria | [`8994933`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/8994933) | [R09](atas/posts/r09.md#feedback-e-encaminhamentos) · 30:23–31:48, Leinad elogiou os valores e percentuais no gráfico. | Apresentado e aprovado. |
| <span id="validacao-uc10"></span>UC10 — Autenticação | [`504cfe0`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/504cfe0) | [R09](atas/posts/r09.md#feedback-e-encaminhamentos) · 35:24–37:36, cadastro e entrada falharam. [R10](atas/posts/r10.md#guia-da-gravacao-por-caso-de-uso) · 29:50–34:36, cadastro, verificação de e-mail e recuperação de senha demonstrados. | Apresentado e aprovado. |
| <span id="validacao-uc11"></span>UC11 — Perfil | [`29d635f`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/29d635f), [`14e98b7`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/14e98b7) | [R10 — Perfil e conta](atas/posts/r10.md#perfil-uc11) · 30:23–30:32, saída da conta demonstrada pelo Perfil; 32:29–32:42, indicação do caminho para trocar a senha; 41:13–41:55, Leinad concordou com o prazo de até 30 dias para remover os dados do servidor. | Apresentado e aprovado. |
| <span id="validacao-uc12"></span>UC12 — Metas financeiras | [`11f917b`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/11f917b), [`90dba6c`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/90dba6c) | [R09](atas/posts/r09.md#feedback-e-encaminhamentos) · 23:24–23:36 e 37:57–38:02, dúvidas sobre investimento. [R10](atas/posts/r10.md#guia-da-gravacao-por-caso-de-uso) · 19:33–21:21 e 28:16–30:24, aporte manual e progresso demonstrados. | Apresentado e aprovado. |
| <span id="validacao-uc13"></span>UC13 — Conquistas e pontuação | [`6059256`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/6059256) | [R09](atas/posts/r09.md#feedback-e-encaminhamentos) · 00:57–01:32, avaliação positiva da proposta de selos. [R10](atas/posts/r10.md#guia-da-gravacao-por-caso-de-uso) · 21:24–24:49, 28:16–30:24 e 37:47–39:39, discussão sobre recompensas simbólicas e níveis e demonstração do selo de primeira meta concluída. | Apresentado e aprovado. |
| <span id="validacao-uc14"></span>UC14 — Notificações | [`e555f85`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/e555f85) | [R09](atas/posts/r09.md#feedback-e-encaminhamentos) · 27:06–29:50, controles apresentados. [R10](atas/posts/r10.md#guia-da-gravacao-por-caso-de-uso) · 39:42–41:11, concordância sobre ativar avisos na criação de metas com opção de desativar. | Avaliação em aparelho e aceite das clientes pendentes. |
| <span id="validacao-uc15"></span>UC15 — Tutorial inicial | [`d22d3d3`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/d22d3d3) | [R09](atas/posts/r09.md#feedback-e-encaminhamentos) · 03:34–04:22, avaliação positiva do tutorial opcional. [R10](atas/posts/r10.md#guia-da-gravacao-por-caso-de-uso) · 32:02–32:29, opção de pular demonstrada. | Apresentado e aprovado. |
| <span id="validacao-uc16"></span>UC16 — Sincronização | [`ed92b6b`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/commit/ed92b6b) | [R09](atas/posts/r09.md#feedback-e-encaminhamentos) · 17:48–21:42, lista de pendências apresentada e acesso em outro aparelho explicado. | Apresentado e aprovado. Sincronização real ainda por comprovar. |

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
| 1.21 | 08/12/2026 | Registra a conciliação de datas e estados, a rastreabilidade detalhada de RF32, RF33, RF41, RF42 e RF61, a propagação das decisões D24 a D36 e o funcionamento do catálogo e do grafo (issue #166) | Leonardo Ramiro Alves de Oliveira |

> **Ordenação das versões:** as versões 1.19 e 1.20 estão reservadas aos PRs #177 e #178, ainda abertos. A entrada 1.21 da issue #166 foi numerada depois delas para evitar colisão; a ordem final depende da integração dos PRs.
