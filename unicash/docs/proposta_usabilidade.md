# Proposta de melhorias de usabilidade

!!! warning "Proposta em avaliação"
    As mudanças descritas aqui estão no [PR #190](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/190) e **ainda não foram aprovadas pela equipe**. Nenhum requisito desta página entra no catálogo de [Requisitos Funcionais](requisitos_funcionais.md) ou de [Requisitos Não Funcionais](requisitos_nao_funcionais.md) antes dessa aprovação e da validação com as clientes.

Esta página registra como os requisitos de usabilidade da proposta surgiram, como foram elicitados e como estão sendo verificados e validados. Ela segue as atividades de Engenharia de Requisitos descritas em [Engenharia de requisitos](engenharia_de_requisitos.md).

## 1. Origem

A proposta tem duas fontes:

- **Feedback das clientes nas reuniões R09 e R10.** Na [R09](atas/posts/r09.md), Maria Vitória sugeriu cores mais variadas e ícones para distinguir as categorias, e avaliou bem a opção de consultar o tutorial sem percorrê-lo no primeiro acesso. Na [R10](atas/posts/r10.md), as participantes avaliaram a interface como prática e fácil de usar. Esse retorno indicou que a direção visual estava certa e que valia refinar a apresentação, sem mudar regras de negócio.
- **Auditoria de usabilidade feita pela equipe.** Depois das reuniões, a equipe auditou o código da `develop` (commit `14e98b7`) contra heurísticas de usabilidade, as diretrizes de interface do iOS e do Android e a WCAG 2.1 AA. A auditoria deu nota 11/20 e listou 15 problemas, ordenados por gravidade.

Os requisitos abaixo são, portanto, **derivados pela equipe** a partir dessas fontes. As clientes não pediram cada item; por isso a validação com elas é obrigatória antes da adoção.

## 2. Descoberta

A descoberta usou duas técnicas:

| Técnica | Como foi feita | Resultado |
|---|---|---|
| Análise de feedback | Releitura das transcrições da R09 e da R10, com foco em comentários sobre interface, tutorial e categorias. | Pontos de partida: cores e ícones nas categorias, tutorial opcional, interface considerada prática. |
| Avaliação heurística e auditoria de acessibilidade | Revisão tela a tela, medição de contraste e de alvos de toque, e leitura do código dos componentes. | 15 problemas, de P0 (impede ou desvia a tarefa) a P3 (acabamento). |

Principais problemas encontrados:

| Gravidade | Problema |
|---|---|
| P0 | Na autenticação, o único botão preenchido era "Continuar sem conta", acima do formulário. A ação principal da tela ficava em segundo plano. |
| P0 | O modo sem conta aparecia no Perfil como se fosse um usuário, sem explicar onde ficam os dados. |
| P1 | O Resumo empilhava até 10 blocos, com "Gastos por categoria" repetido, e o saldo aparecia depois do gráfico. |
| P1 | A cor de ação era usada também em textos informativos, e o usuário não distinguia o que era tocável. |
| P1 | A barra inferior tinha rótulos de 9 pt e ícones sem estado ativo. |
| P1 | Bordas de campos com contraste de 1,33:1, abaixo do mínimo da WCAG 1.4.11. |
| P2 | Movimentações abria com cinco faixas de filtro antes do primeiro item; Metas tinha dois botões "Nova meta". |
| P2 | Nenhum gesto (deslizar, toque longo) e nenhum retorno tátil, nem forma de desfazer uma exclusão. |
| P3 | Escala tipográfica com 20 tamanhos e espaçamentos fora de uma grade. |

## 3. Elicitação e especificação

Cada problema virou um requisito candidato, com o princípio de usabilidade que o justifica. Os identificadores `PU` são provisórios e só ganham número no catálogo depois da aprovação.

| ID | Requisito candidato | Tipo | Problema de origem | Princípio |
|---|---|---|---|---|
| PU01 | O primeiro acesso deve apresentar uma tela de boas-vindas com uma ação principal ("Criar conta") e o uso sem conta como opção explicada. | Funcional | Hierarquia invertida na autenticação | Hierarquia visual, revelação progressiva |
| PU02 | O Resumo deve destacar o saldo do mês antes dos gráficos e manter "Nova despesa" e "Nova receita" fixas na zona do polegar. | Funcional | Resumo sobrecarregado | Lei de Fitts, hierarquia visual |
| PU03 | O usuário deve poder guardar valor em uma meta a partir do Resumo e do cartão da meta, com valores rápidos. | Funcional | Quatro passos para a ação mais repetida do UC12 | Eficiência de uso |
| PU04 | Criar, editar e excluir lançamentos e metas deve mostrar confirmação com opção de desfazer por alguns segundos. | Funcional | Exclusão sem recuperação | Prevenção e recuperação de erros |
| PU05 | As listas devem aceitar deslizar para editar ou excluir e toque longo para ver opções, com as mesmas ações acessíveis a leitores de tela. | Funcional | Nenhum gesto | Eficiência, acessibilidade |
| PU06 | Movimentações deve agrupar os lançamentos por dia e oferecer um único botão de lançamento. | Funcional | Lista contínua e ações duplicadas | Região comum, consistência |
| PU07 | Todo texto deve ter contraste mínimo de 4,5:1, e bordas de controles de 3:1 (WCAG 2.1 AA). | Não funcional | Bordas a 1,33:1 | Acessibilidade |
| PU08 | Os alvos de toque devem ter no mínimo 44 × 44 pt, e as animações devem respeitar a opção "Reduzir movimento" do sistema. | Não funcional | 8 alvos abaixo de 44 pt; sem suporte a redução de movimento | Acessibilidade |
| PU09 | A cor de ação deve ficar restrita a elementos tocáveis e estados ativos; receita, despesa e erro têm cores próprias. | Não funcional | Cor de ação usada em texto informativo | Consistência, affordance |

## 4. Verificação

A verificação confere se os requisitos candidatos estão implementados como especificados. Situação em 10/12/2026:

| Verificação | Situação |
|---|---|
| Testes automatizados (Jest) | 2269 testes passando na branch do PR #190. |
| Tipagem e lint | `tsc --noEmit` e `expo lint` sem erros. |
| Contraste (PU07, PU09) | Pares de cor calculados e documentados no tema do app; todos os pares de texto passam no AA, e as bordas de campo têm 4,76:1. |
| Antes e depois | Prints de 9 telas, com os mesmos dados de exemplo, na descrição do PR #190. |
| Revisão de código | Pendente: aguarda revisor da equipe no PR #190. |
| Teste em aparelho | Feito no iPhone pelo Expo Go. Ajuste encontrado e corrigido: o botão "Lançar" tinha a mesma cor de "Registrar despesa" no estado vazio de Movimentações (PU06). Falta repetir no Android e com "Reduzir movimento" ligado (PU08). |

## 5. Validação

A validação confere se os requisitos atendem às necessidades das clientes. Ela ainda não foi feita, e a proposta só é adotada se passar pelas duas etapas abaixo.

1. **Aprovação da equipe.** A equipe revisa o PR #190 e decide, item por item, o que entra. A decisão vai para o [Registro de decisões](decisoes.md).
2. **Validação com as clientes.** Em uma reunião de demonstração, as clientes usam a versão com as mudanças nas tarefas principais: registrar uma despesa, consultar o Resumo, guardar dinheiro numa meta e desfazer uma exclusão. Os critérios de aceite são:
    - as clientes concluem cada tarefa sem ajuda da equipe;
    - nenhuma mudança é avaliada como pior que a versão atual;
    - os comentários ficam registrados em ata, com marcação de tempo, como na R09 e na R10.

Só depois dessas etapas os requisitos aprovados recebem identificadores definitivos e entram no catálogo, com a rastreabilidade para os casos de uso afetados.
