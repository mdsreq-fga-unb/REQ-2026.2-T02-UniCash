---
title: Rastreabilidade 3D
hide:
  - toc
---

# Rastreabilidade 3D

O grafo mostra as relações registradas entre características de produto, casos de uso, requisitos funcionais, requisitos não funcionais e regras de negócio. Ele é gerado automaticamente a cada publicação, a partir das tabelas de requisitos e dos casos de uso, e por isso acompanha a versão vigente da documentação.

!!! info "Como usar"
    - **Arrastar** gira o grafo; **rolar** aproxima ou afasta; **clicar** em um nó centraliza e mostra seus detalhes; **duplo clique** abre a página do item.
    - Use a busca para localizar um código e os filtros para esconder tipos.
    - O modo 2D é mais leve e funciona melhor em celulares.

<div id="grafo" class="grafo" data-fonte="../dados/catalogo.json">
  <div class="grafo-controles">
    <input type="search" class="md-input grafo-busca" placeholder="Localizar (ex.: RF37)" aria-label="Localizar item no grafo">
    <div class="grafo-tipos" role="group" aria-label="Tipos exibidos"></div>
    <label class="grafo-opcao"><input type="checkbox" class="grafo-mvp"> Somente RFs do MVP</label>
    <button type="button" class="md-button grafo-modo">Mudar para 2D</button>
  </div>
  <div class="grafo-area" aria-label="Grafo de rastreabilidade"></div>
  <aside class="grafo-detalhe" aria-live="polite">Clique em um nó para ver os detalhes.</aside>
</div>

<script src="https://unpkg.com/force-graph@1.47.4/dist/force-graph.min.js"></script>
<script src="https://unpkg.com/3d-force-graph@1.73.4/dist/3d-force-graph.min.js"></script>
<script src="../../javascripts/grafo.js"></script>

## Visão geral da cadeia de rastreabilidade

```mermaid
flowchart LR
    OE[Objetivos específicos<br/>OE1–OE4] --> CP[Características de produto<br/>CP1–CP8]
    CP --> RF[Requisitos funcionais]
    UC[Casos de uso<br/>UC01–UC16] --> RF
    RN[Regras de negócio] -. condicionam .-> RF
    RNF[Requisitos não funcionais] -. qualificam .-> RF
    RF --> MVP{{Escopo do MVP}}
```

## Consolidacao apos a revisao dos casos de uso

**Data:** 30/11/2026.

**Issue:** [#116](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/116).

A tabela consolida os vínculos declarados nas
[especificacoes dos casos de uso](../casos_de_uso.md).
Os requisitos relacionados não equivalem a
requisitos integralmente atendidos pelo UC.

| UC | RFs principais | RFs relacionados | RNFs citados | RNs |
| --- | --- | --- | --- | --- |
| UC01 | RF07, RF08, RF09, RF10 | RF11, RF34, RF39, RF59, RF62, RF32, RF33 | RNF03, RNF04, RNF05, RNF07, RNF08, RNF14, RNF26, RNF35, RNF27, RNF33, RNF36, RNF38 | RN06, RN07, RN08, RN09, RN10, RN11, RN12, RN13, RN19, RN20 |
| UC02 | RF15, RF16, RF17, RF18 | RF19, RF34, RF37, RF38, RF39, RF59, RF62, RF32, RF33 | RNF03, RNF04, RNF05, RNF08, RNF14, RNF26, RNF27, RNF33, RNF35, RNF36, RNF38 | RN06, RN07, RN08, RN09, RN10, RN11, RN12, RN13, RN19, RN20 |
| UC03 | RF11, RF40 | RF07, RF12, RF15, RF34, RF41, RF42, RF55, RF68 | RNF07, RNF08, RNF20, RNF29, RNF33, RNF34, RNF38 | RN06, RN07, RN09, RN12 |
| UC04 | RF34, RF35 | RF07, RF15, RF11, RF17, RF18 | RNF07, RNF08, RNF29, RNF38 | RN06, RN07, RN15, RN16, RN17, RN18 |
| UC05 | RF37, RF38 | RF39, RF19, RF12, RF36, RF15, RF58, RF34 | RNF07, RNF08, RNF29, RNF38 | RN03, RN06, RN07, RN13, RN14 |
| UC06 | RF19, RF65, RF66, RF67 | RF15, RF16, RF37, RF38, RF39, RF59, RF62 | RNF03, RNF04, RNF05, RNF14, RNF35, RNF36 | RN06, RN07, RN09, RN11, RN13, RN14 |
| UC07 | RF68 | RF07, RF15, RF11, RF55 | RNF07, RNF08, RNF20, RNF34, RNF38 | RN06, RN07, RN12 |
| UC08 | RF35 | RF34, RF11 | RNF05, RNF14, RNF35 | RN06, RN07, RN16 |
| UC09 | RF39 | RF19, RF12, RF15, RF34, RF37, RF38 | RNF07, RNF08, RNF29, RNF38, RNF33 | RN02, RN06, RN07, RN13, RN14 |
| UC10 | RF01, RF02, RF06, RF31 | RF03, RF04, RF05, RF59, RF61, RF62 | RNF01, RNF02, RNF04, RNF14, RNF19, RNF26, RNF30, RNF32, RNF33, RNF34, RNF36, RNF38, RNF40 | RN06, RN23 |
| UC11 | RF03, RF04, RF05 | RF01, RF02, RF06, RF31, RF62 | RNF01, RNF02, RNF03, RNF04, RNF05, RNF14, RNF16, RNF32, RNF34, RNF38 | RN01, RN04, RN06, RN11, RN23 |
| UC12 | RF12, RF13, RF14, RF20, RF36 | RF37, RF38, RF40, RF44, RF45, RF55, RF58, RF62 | RNF03, RNF04, RNF05, RNF07, RNF14, RNF29, RNF34, RNF35, RNF38 | RN03, RN06, RN07, RN09, RN10, RN11, RN12, RN14, RN21, RN22 |
| UC13 | RF44, RF45, RF46 | RF12, RF13, RF14, RF20, RF36, RF30, RF57, RF58, RF62 | RNF03, RNF34, RNF38, RNF22 | RN06, RN07 |
| UC14 | RF58 | RF37, RF38, RF46, RF62 | RNF03, RNF14, RNF34, RNF38 | RN03, RN06, RN07, RN18 |
| UC15 | RF55 | RF07, RF15, RF12, RF40, RF61 | RNF20, RNF34, RNF38 | RN06 |
| UC16 | RF62, RF59 | RF07, RF15, RF01, RF02, RF06, RF61 | RNF02, RNF03, RNF04, RNF14, RNF19, RNF20, RNF26, RNF30, RNF34, RNF35, RNF36, RNF38, RNF40 | RN06, RN07 |

Os RNFs condicionais, incluindo RNF22 no UC13,
devem ser interpretados conforme as condicoes
das especificacoes originais.

Os RNFs gerais continuam aplicáveis conforme
o catálogo de requisitos não funcionais.

### Impactos das revisoes anteriores

| Issue | Artefatos afetados | Impacto |
| --- | --- | --- |
| #99 | Diagrama e UC03/UC04 | Relacao include entre resumo e saldo mensal |
| #100 | UC01, UC02, UC06, UC10, UC11 e UC12 | Delimitacao das operações e responsabilidades |
| #101 | UC01 a UC16 | Fluxos principais, alternativos e exceções |
| #102 | UC01 a UC16 | Pre-condicoes e pos-condicoes |
| #105 | UC02, UC05, UC06 e UC09 | Exclusao de categorias e integridade dos dados |
| #107 | UC12 e UC13 | Metas, conquistas, pontuação e recalculos |
| #110 | UC11 e D26 | Independencia das operações de perfil |
| #111 | UC16, RF59, RF62 e RN06 | Sincronizacao, conta e dados locais |
| [#114](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/114) | UC14, D27, RF58 e RN18 | Estado inicial e abrangência das notificações, preferências do aplicativo, permissões do aparelho, alerta de saldo negativo e tratamento das preferências na sincronização e restauração. |
| #115 | UC15 e RF55 | Tutorial opcional e tratamento dos dados |
| #86 | RF35, RF68 e matriz de ER | Conciliação da cobertura funcional |
| #175 | UC01 a UC16, RNFs e rastreabilidade | Revisão da delimitação dos objetivos, organização dos fluxos, referências às regras e análise de consistência documental |

### Historias de usuario e criterios de aceitacao

As histórias e os critérios existentes devem
preservar o objetivo do usuário e refletir
as operações descritas nos casos de uso.

| UC | Objetivo a preservar | Critério ou verificação afetada |
| --- | --- | --- |
| UC01 | Gerenciar receitas | Cadastro, edicao, exclusão e recorrência |
| UC02 | Gerenciar despesas | Categoria, recorrência e exclusão |
| UC03 | Consultar resumo | Mês selecionado, totais e ausência de dados |
| UC04 | Consultar saldo mensal | Resultado mensal distinto do saldo acumulado |
| UC05 | Monitorar limites | Percentual, alerta e categoria excluida |
| UC06 | Gerenciar categorias | CA105-01 a CA105-12 |
| UC07 | Consultar evolução | Seis meses, valores zerados e funcionamento local |
| UC08 | Consultar, registrar ou alterar saldo inicial | Consulta sem alteração, valor negativo, mês de referência e recálculo |
| UC09 | Monitorar consumo | Categoria atual e consistencia dos totais |
| UC10 | Acessar conta opcional | Confirmacao de e-mail e falhas de autenticação |
| UC11 | Gerenciar perfil | Operacoes independentes e exclusão de conta |
| UC12 | Gerenciar metas | Progresso, prazo e regras de investimento |
| UC13 | Consultar conquistas e pontuação | CA107-01 a CA107-22; concessão e recálculo automáticos |
| UC14 | Configurar notificações | Preferências, permissoes e persistência |
| UC15 | Consultar tutorial | Pular, retomar e distinguir dados demonstrativos |
| UC16 | Consultar estado e pendências ou solicitar sincronização | Envio manual e automático, falhas, restauração e isolamento |

Esta tabela constitui uma revisão documental
dos objetivos e critérios afetados. Nao substitui
as histórias existentes no backlog nem comprova
sua atualizacao no GitHub Project.

### Plano de testes de regressão dos fluxos revisados

**Status: planejado, sem execução comprovada nesta revisão.**
Os cenários abaixo constituem um plano de testes para verificação futura dos fluxos principais, alternativos e de exceção. Não representam resultados de testes executados, aprovação dos cenários ou evidência de homologação.

| UC | Fluxo principal | Alternativo | Exceção |
| --- | --- | --- | --- |
| UC01 | Registrar, consultar, editar e excluir receita | Operação offline | Valor inválido |
| UC02 | Registrar, consultar, editar e excluir despesa | Operação offline | Falha ao persistir |
| UC03 | Consultar resumo | Mês sem dados | Falha de consulta |
| UC04 | Calcular saldo | Ausência de lançamentos | Falha de cálculo |
| UC05 | Monitorar limite | Categoria sem consumo | Falha de persistência |
| UC06 | Gerenciar categoria | Exclusao confirmada | Rollback local |
| UC07 | Consultar gráfico | Mês sem lançamentos | Falha de consulta |
| UC08 | Consultar e registrar saldo inicial | Alteração de saldo inicial existente | Entrada inválida |
| UC09 | Consultar consumo | Categoria sem gastos | Falha de consulta |
| UC10 | Autenticar | Modo sem conta | Credenciais invalidas |
| UC11 | Alterar perfil | Cancelar operação | Falha de reautenticacao |
| UC12 | Gerenciar meta | Meta de gasto | Falha ao salvar |
| UC13 | Consultar conquistas e pontuação | Consultar detalhes de um selo | Falha na leitura local |
| UC14 | Alterar preferências | Permissao negada | Falha ao persistir |
| UC15 | Concluir tutorial | Pular tutorial | Falha durante etapa |
| UC16 | Sincronizar | Operacao offline | Falha parcial |

Os testes devem registrar pre-condicoes,
dados de entrada, resultado esperado, resultado
observado, versão e evidência de execução.

Consultar a
[matriz de Engenharia de Requisitos](../engenharia_de_requisitos.md#matriz-detalhada-por-caso-de-uso)
para os PRs e testes técnicos ja registrados.

### Decisoes e escopo

| Decisao | Impacto a verificar |
| --- | --- |
| D24 | Categorias e limites percentuais |
| D25 | Preferências de notificação |
| D26 | Operacoes independentes de perfil |
| D27 | Recuperacao de metas |
| D28 | Conquistas e pontuação |
| D29 | Exclusao de conta e dados remotos |
| D30 | Saldo anterior, inicial e acumulado |
| D31 | Indicadores e alertas |
| D33 | Regras de metas financeiras |
| D34 | Conta opcional e autenticação |

Consultar o [registro de decisões](../decisoes.md)
para as justificativas, participantes e situacoes
de validação de cada decisão.

As propostas não devem ser tratadas como
decisões homologadas sem evidência correspondente.

O diagrama preserva UC01 a UC16.
A relacao include UC03 para UC04 deve permanecer
coerente com as especificacoes.

A formalizacao do RF68 como proposta não altera
automaticamente a priorização do MVP.

Grupos, classificação coletiva e funcionalidades
fora do MVP não devem ser considerados entregues
pela existência de vínculos no grafo.

Consultar o [escopo do MVP](../mvp.md)
para a priorização vigente.

### Interpretacao dos estados

| Estado | Evidência necessaria |
| --- | --- |
| Definido | Requisito ou especificacao documentada |
| Implementado | Incremento de codigo identificado |
| Integrado | Merge na branch de integracao |
| Testado | Resultado de teste associado a versão e cenario |
| Validado | Registro de validação com as partes interessadas |

Os estados não são equivalentes.
A integracao não comprova todos os cenários
de teste, e a aprovacao técnica não comprova
o aceite da cliente.

A [matriz detalhada por caso de uso](../engenharia_de_requisitos.md#matriz-detalhada-por-caso-de-uso) vincula cada caso à sua [evidência de validação](../engenharia_de_requisitos.md#situacao-da-validacao-por-caso-de-uso). Os trechos das demonstrações estão na [R09](../atas/posts/r09.md#feedback-e-encaminhamentos) e na [R10](../atas/posts/r10.md#guia-da-gravacao-por-caso-de-uso).


## Revisão dos casos de uso — Issue #175

**Data:** 08/12/2026.

**Responsável:** Evellyn Rocha.

A revisão contempla a análise dos objetivos dos 16 casos de uso, a reorganização documental dos fluxos, a explicitação de regras de negócio e a atualização da rastreabilidade.

### Impactos no MVP e na implementação

- Foram preservados os identificadores UC01 a UC16.
- Não houve alteração no código da aplicação.
- Não houve alteração na priorização do MVP.
- A eventual divisão formal dos casos de uso deverá considerar os impactos no backlog, nos protótipos, no diagrama e nos testes existentes.

### Verificação e pendências

- A comparação das regras de negócio declaradas com a matriz apresentou correspondência nos 16 casos de uso.
- Os cenários de regressão permanecem planejados, sem evidência de execução nesta revisão.
- A conferência integral dos RFs, RNFs e critérios de aceitação permanece pendente.
- A separação formal dos objetivos independentes deverá ser submetida à validação.
