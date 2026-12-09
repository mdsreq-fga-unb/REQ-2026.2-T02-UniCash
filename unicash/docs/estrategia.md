# 4 - ESTRATÉGIAS DE ENGENHARIA DE SOFTWARE

As decisões desta seção decorrem de três condições descritas nas seções 1 e 2: os requisitos ainda são instáveis, já tendo o escopo sido ampliado uma vez; a cliente é a idealizadora do produto, acessível com frequência, porém sem formação técnica; as necessidades de uso cotidiano também devem ser avaliadas com representantes de estudantes e famílias, conforme o [cenário](cenario.md); e o projeto será conduzido por sete estudantes em um semestre, com disponibilidade limitada pelas demais disciplinas. Como prazo e equipe são fixos, o escopo funcional é a principal variável de ajuste, preservando os critérios de qualidade e os requisitos necessários de segurança e privacidade.

---

## 4.1 Estratégia Priorizada

* **Abordagem de Desenvolvimento de Software:** Híbrida. Os requisitos não estão completamente conhecidos e devem evoluir com o feedback da cliente, o que torna pouco adequado fixar todo o escopo antecipadamente; por outro lado, a ampliação já ocorrida no escopo recomenda alguma estruturação inicial antes do detalhamento. A abordagem híbrida concilia as duas necessidades, calibrando o nível de formalidade conforme o contexto de cada fase (MARSICANO, 2026).
* **Ciclo de vida:** Adaptativo, de natureza iterativa e incremental. O projeto começa exploratório, voltado ao entendimento do negócio, e ganha formalidade à medida que os requisitos se estabilizam. Cada timebox entrega um incremento verificável, mas a natureza do incremento muda com a fase: os Timeboxes 1 a 3 entregaram incrementos de requisitos (requisitos levantados, backlog priorizado, MVP validado, casos de uso e decisões de arquitetura), e não software utilizável; o primeiro incremento de software, o UC01, foi integrado no Timebox 4 ([cronograma](cronograma.md#planejamento-e-fechamento-dos-timeboxes)), ainda sem demonstração registrada à cliente. A partir daí, cada timebox deve terminar com um incremento utilizável demonstrado à cliente. A integração técnica, o encerramento do período e a homologação devem ser registrados separadamente. Assim, uma eventual queda de produtividade custa funcionalidades de menor prioridade, e não o produto inteiro.
* **Processo de Engenharia de Software:** DSDM (*Dynamic Systems Development Method*), processo híbrido/adaptativo que abrange gestão do projeto, governança e envolvimento do negócio, e não apenas práticas de desenvolvimento (MARSICANO, 2026). Seus mecanismos de timeboxing, priorização MoSCoW e participação do negócio orientam a gestão de prazo, recursos e escopo. O Kanban complementa essa estrutura na organização cotidiana do trabalho.
* **Framework de gerenciamento operacional:** Kanban. Para dar visibilidade ao fluxo de trabalho dentro de cada timebox, a equipe adota o Kanban como instrumento operacional: um quadro visual com colunas de status e limites explícitos de trabalho em andamento (WIP), que tornam gargalos e sobrecarga visíveis em tempo real, sem sobrepor os papéis e os mecanismos de priorização já definidos pelo DSDM (ANDERSON, 2010).

Para caber na realidade da equipe, o processo foi calibrado da seguinte forma:

1. **Fases:** Pré-projeto, Viabilidade, Fundamentos, Desenvolvimento Evolutivo, Implantação e Pós-projeto, organizados de forma a acompanhar a evolução do projeto desde a definição inicial até a avaliação e evolução após a implantação (AGILE BUSINESS CONSORTIUM, 2021).
2. **Timeboxes:** Timeboxes de até duas semanas, com 7 a 14 dias conforme o calendário da disciplina ([cronograma](cronograma.md)), aproximadamente seis após o estudo inicial, alinhados às unidades da disciplina. Prazo e equipe permanecem fixos; o escopo alocado a cada timebox é o que se ajusta.
3. **Priorização MoSCoW:** Cada requisito é classificado em *Must have*, *Should have*, *Could have* ou *Won’t have this time*. Os *Must have* delimitam o MVP e são dimensionados para um ritmo conservador; as classes inferiores funcionam como margem de manobra em semanas de sobrecarga (MARSICANO, 2026).
4. **Papéis:** a composição da equipe, os papéis atribuídos e as responsabilidades de cada integrante estão centralizados na [seção 7.1 — Composição da Equipe](interacao.md#71-composição-da-equipe). Essa seção é a referência única para essas informações.

5. **Elicitação:** Por workshops facilitados no início de cada fase, com protótipos evolutivos como principal instrumento de captura, comunicação e validação de requisitos.
6. **Documentação “quanto basta”:** Business case enxuto, definição de arquitetura e protótipos, somados aos artefatos exigidos pela disciplina. As decisões sobre tratamento de dados pessoais e financeiros, controle de acesso e itens do checklist estruturado de segurança e privacidade também devem ser registradas.
7. **Métodos técnicos complementares:** Como o DSDM não prescreve práticas de codificação, a equipe adota testes automatizados sobre as regras de cálculo de saldo, orçamento e metas, integração contínua e revisão obrigatória por *pull request*; métodos e processos são complementares (BECK; ANDRES, 2004; MARSICANO, 2026). A situação de execução dessas práticas, com o que já tem evidência e o que ainda falta, está em [Evidências de construção](cronograma.md#evidencias-de-construcao).
8. **Elementos reduzidos:** As estruturas de governança e patrocínio e o detalhamento do estudo de viabilidade são ajustados ao porte acadêmico, à disponibilidade da equipe e à ausência de orçamento financeiro dedicado. Essa adaptação reduz o volume de cerimônias e documentos, preservando as responsabilidades pelas decisões, pela qualidade e pela proteção dos dados. O tratamento de informações pessoais e financeiras exige considerar as obrigações aplicáveis de proteção de dados, ainda que o produto não execute transações financeiras. A comunicação diária ocorre por sincronização assíncrona escrita, complementada por uma reunião semanal de alinhamento, dada a incompatibilidade de horários.
9. **Análise de riscos:** A lista de riscos prevista para a Viabilidade foi registrada em 14/11/2026, em [Riscos do projeto](riscos.md).

A execução da entrega final está consolidada em [Processo, timeboxes e versão entregue](processo_e_entrega.md): o PR #154 integrou os 16 casos de uso à `main` em 30/11/2026, 22:12 BRT; a release `v1.0.0` foi publicada em 01/12/2026, 09:43 BRT, e a tag aponta para o commit de 01/12/2026, 09:30 BRT; a data de criação ou publicação da tag não está comprovada; um APK foi disponibilizado. A existência da tag ou do APK não substitui a homologação prevista nos níveis 2 e 3 do [DoD](dor_dod.md), nem comprova a correspondência entre o APK, o build EAS e o commit.

---

## 4.2 Quadro Comparativo

Os dois processos considerados pela equipe foram o DSDM e o OpenUP. Ambos organizam o trabalho de forma iterativa e incremental e podem ser adaptados a equipes pequenas. O OpenUP é um processo leve e adaptável; suas fases não implicam, por si só, custo elevado de estruturação em projetos curtos. A comparação considera principalmente como cada processo orienta o controle de prazo, recursos e escopo e a participação do negócio no contexto do UniCash.

| Característica | DSDM | OpenUP |
| :--- | :--- | :--- |
| **Estrutura** | Pré-projeto, Viabilidade, Fundamentos, Desenvolvimento Evolutivo, Implantação e Pós-projeto, com trabalho organizado em timeboxes de aproximadamente duas semanas. | Quatro fases (concepção, elaboração, construção e transição), com iterações internas. |
| **Organização dos requisitos** | Business case, requisitos de negócio e requisitos da solução, todos classificados por MoSCoW. | Visão, casos de uso ou histórias, requisitos técnicos e não funcionais. |
| **Documentação** | Guiada pelo princípio de “quanto basta”: business case, definição de arquitetura e protótipos evolutivos. | Leve e adaptável ao projeto, com artefatos como visão, requisitos e registros de arquitetura, detalhados conforme a necessidade. |
| **Mudanças de requisitos** | Acolhidas com prazo e custo mantidos fixos; o ajuste recai sobre o escopo, por repriorização MoSCoW. | Incorporadas ao planejamento iterativo, considerando prioridades, riscos e impactos na arquitetura, que pode evoluir durante o projeto. |
| **Envolvimento da cliente** | Papéis de negócio explícitos (Embaixador e Visionário) e workshops facilitados; pressupõe participação frequente. | Colaboração contínua com stakeholders na definição de requisitos, nas decisões e na avaliação dos incrementos. |
| **Aprendizado e adaptação** | Exige assimilar fases, papéis, timeboxes e priorização MoSCoW, ajustando sua aplicação ao porte da equipe. | Exige assimilar fases, iterações, papéis e artefatos, selecionando o nível de detalhamento adequado ao projeto. |
| **Ponto de atenção no projeto** | Depende da participação frequente do negócio e da aplicação disciplinada do MoSCoW; seus papéis e artefatos precisam ser dimensionados para a equipe. | Para reproduzir a estratégia pretendida pela equipe, seria necessário explicitar acordos de priorização e ajuste de escopo com prazo e recursos fixos; MoSCoW não é um mecanismo central do processo. |

> **Quadro 3** – Comparação entre DSDM e OpenUP para o contexto do UniCash.  
> **Fonte:** elaborado pela equipe (2026).

---

## 4.3 Justificativa

A equipe optou pelo DSDM pela aderência de seus mecanismos de gestão às condições do UniCash: prazo de um semestre, sete integrantes com disponibilidade limitada, requisitos em evolução e uma cliente acessível para validações frequentes. A decisão se apoia nos seguintes motivos:

1. **Controle de prazo, custo e escopo:** O DSDM orienta a manutenção de prazo e custo fixos, utilizando o escopo como variável de ajuste por meio de timeboxes e da priorização MoSCoW (AGILE BUSINESS CONSORTIUM, 2021). No projeto acadêmico, essa lógica se traduz em respeitar o calendário da disciplina e a capacidade de trabalho disponível, mesmo sem orçamento financeiro dedicado. Se a capacidade prevista diminuir, a equipe renegocia funcionalidades de menor prioridade, preservando uma entrega essencial utilizável e seus critérios de qualidade, segurança e privacidade. A composição fixa da equipe não significa produtividade constante; por isso, o planejamento deve considerar as demais atividades acadêmicas.
2. **Priorização explícita e negociada com a cliente:** As categorias *Must have*, *Should have*, *Could have* e *Won’t have this time* oferecem um vocabulário acessível para discutir o que é indispensável e o que pode ser adiado (MARSICANO, 2026). Os *Must have* definem o núcleo essencial da entrega, enquanto os *Should have* e *Could have* oferecem flexibilidade para acomodar mudanças e semanas de sobrecarga. Essa classificação deve ser revista com a cliente a cada timebox, evitando que a ampliação do escopo comprometa o prazo ou que cortes sejam decididos unilateralmente pela equipe técnica. Requisitos necessários à proteção dos dados e ao atendimento das obrigações aplicáveis integram os critérios mínimos da solução e não devem ser tratados como funcionalidades opcionais.
3. **Envolvimento contínuo do negócio:** Os papéis de negócio explícitos e os workshops favorecem a participação da cliente nas prioridades e na avaliação dos resultados. Como a idealizadora é acessível e não possui formação técnica, protótipos evolutivos e demonstrações facilitam a comunicação. A avaliação das necessidades cotidianas deve envolver também os representantes de estudantes e famílias, sem substituir suas perspectivas pela da idealizadora. O integrante responsável pela interlocução organiza as dúvidas e acompanha os objetivos do produto, mantendo a cliente envolvida nas decisões sobre necessidades e prioridades.
4. **Estrutura proporcional ao contexto:** O DSDM reúne mecanismos úteis para coordenar a equipe, desde que seus papéis, atividades e documentos sejam dimensionados para o semestre. A documentação enxuta deve registrar objetivos, prioridades, decisões de arquitetura e checklist estruturado, incluindo segurança e privacidade. A redução de formalidades administrativas se justifica pelo porte do projeto e pelos recursos disponíveis; o fato de o produto não executar transações financeiras não elimina as responsabilidades associadas ao tratamento de dados pessoais e financeiros.

O OpenUP permanece uma alternativa viável, pois é leve, adaptável, iterativo e adequado a equipes pequenas (KROLL; MACISAAC, 2006). A existência de fases em ambos os processos não constitui um critério suficiente para preferir um deles. No contexto do UniCash, a preferência pelo DSDM decorre principalmente da combinação explícita entre controle de prazo–custo–escopo, priorização MoSCoW e envolvimento do negócio, mecanismos que correspondem às restrições e à disponibilidade da cliente.

**Kanban:** A escolha decorre da mesma restrição de fundo: com prazo e equipe fixos, a equipe precisa de visibilidade contínua sobre o fluxo para redirecionar esforço a tempo de proteger o escopo *Must have*, algo que o ritmo de duas semanas do timebox, por si só, não garante entre uma revisão e outra. Por não prescrever fases, papéis ou vocabulário próprios, o Kanban se soma ao DSDM sem conflito de governança, funcionando como camada de execução dentro da estrutura de fases e prioridades já estabelecida.

### Validação das consequências do uso local

A idealizadora participa das decisões de escopo e prioridades, enquanto os representantes de estudantes e famílias contribuem com a avaliação das necessidades e da experiência de uso dos respectivos segmentos.

A validação deve verificar se os participantes compreendem que:

- O uso individual não exige conta nem conexão.
- O armazenamento exclusivamente local não garante recuperação após perda do aparelho, desinstalação ou limpeza dos dados.
- A sincronização é opcional e a recuperação depende dos registros efetivamente enviados ao servidor.
- O backup por arquivo permanece fora do MVP.

As limitações estão detalhadas na seção 1.6.4 do [MVP](mvp.md), complementada na issue #95.

A equipe deve registrar a versão avaliada, a data, os participantes, as dúvidas identificadas e as decisões resultantes. A validação específica desses riscos permanece pendente de comprovação.

## Histórico de versões

| Versão | Data | Descrição | Autor |
|---|---|---|---|
| 1.0 | 06/09/2026 | Adiciona documentação para entrega 1 | Natan França |
| 1.1 | 28/09/2026 | Correções do professor - Estratégias de ES | Caio Pacheco |
| 1.2 | 30/09/2026 | Adição dos papéis do DSDM | Caio Pacheco |
| 1.3 | 12/10/2026 | Alinha fases do DSDM na estratégia | Leonardo Ramiro |
| 1.4 | 12/10/2026 | Atualiza estratégia | Evellyn Rocha |
| 1.5 | 12/10/2026 | Alinha estrutura do DSDM na estratégia | Leonardo Ramiro |
| 1.6 | 03/11/2026 | Inclui o histórico de versões | Bruno Duarte |
| 1.7 | 07/11/2026 | Explicita a cadência dos timeboxes adotada no cronograma (issue #26) | Dante Scarpati |
| 1.8 | 11/11/2026 | Centraliza a composição e os papéis da equipe na seção de interação | Equipe UniCash |
| 1.9 | 14/11/2026 | Ajusta a afirmação sobre o incremento de cada timebox à execução registrada e liga as práticas técnicas às evidências de construção (issue #17) | Bruno Duarte |
| 1.10 | 15/11/2026 | Registra na seção 4.1 a situação da análise de riscos e os riscos da arquitetura local-first (issue #17) | Bruno Duarte |
| 1.11 | 20/11/2026 | Reduz o item 9 da seção 4.1 ao link para a lista de riscos, sem repetir o conteúdo de Riscos do projeto (issue #17) | Bruno Duarte |
| 1.12 | 29/11/2026 | Distingue integracao tecnica e homologacao (#84) | Evellyn Rocha |
| 1.13 | 30/11/2026 | Distingue os papeis da idealizadora e dos representantes e explicita a validacao dos riscos do uso local (issue #83) | Evellyn Rocha |
| 1.14 | 08/12/2026 | Registra a entrega v1.0.0 e distingue publicação técnica de homologação (issue #160) | Leonardo Ramiro Alves de Oliveira |
