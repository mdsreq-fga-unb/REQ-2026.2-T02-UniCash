# Casos de Uso

## Visão geral

O diagrama representa o escopo funcional documentado do UniCash, abrangendo os 16 casos de uso especificados, incluindo funcionalidades locais e funcionalidades condicionadas ao uso de conta. A representação usa notação UML convencional: o ator é um boneco, os casos de uso são elipses, a fronteira do sistema é um retângulo e as linhas contínuas são associações entre o ator e os casos de uso. Não há relações formais de «include» ou «extend» entre os UCs nesta versão.

<figure class="diagrama-casos-de-uso">
  <a class="glightbox" href="../assets/diagramas/casos-de-uso.svg" data-gallery="uml" data-title="Diagrama UML de casos de uso do UniCash">
    <img src="../assets/diagramas/casos-de-uso.svg" alt="Diagrama UML de casos de uso do UniCash: o ator Usuário está associado aos 16 casos de uso UC01 a UC16 dentro da fronteira Sistema UniCash." loading="lazy">
  </a>
  <figcaption>Diagrama UML dos 16 casos de uso do UniCash. Clique na imagem; na visualização, clique na figura para ampliar. Fonte: <a href="../assets/diagramas/casos-de-uso.puml">PlantUML</a> · <a href="../assets/diagramas/casos-de-uso.svg">SVG</a>.</figcaption>
</figure>

**Fonte e reprodução.** O SVG é gerado localmente a partir do arquivo PlantUML `unicash/docs/assets/diagramas/casos-de-uso.puml`, com PlantUML 1.2026.10 e Java 21.0.13.1. A partir de `unicash/`, o comando utilizado é `java -jar plantuml.jar -tsvg -charset UTF-8 docs/assets/diagramas/casos-de-uso.puml`; em seguida, `python scripts/ajustar_rotulo_ator.py` mascara o rótulo do ator para que as associações não atravessem o texto. O site publica o SVG versionado; não há geração remota em tempo de acesso.

**Leitura do diagrama.** As cores apenas organizam visualmente os grupos: azul para registro e organização; verde para consultas, acompanhamento e monitoramento automático; laranja para preferências e ajuda; lilás para conta e sincronização condicional. Elas não representam subsistemas, atores ou relações UML. O acesso ao tutorial por atalho, as dependências de cálculo e as condições de conta permanecem nas especificações textuais.

### Revisão dos relacionamentos

Os relacionamentos foram reavaliados pelos objetivos, pelos fluxos, pelas pré-condições e pelos resultados observáveis. Uma transição de tela, um cálculo compartilhado ou uma dependência de dados não foram tratados como «include» ou «extend».

| Casos de uso | Tipo anterior | Objetivos envolvidos | Evidência e problema | Decisão | Justificativa | Onde a dependência ou navegação permanece | Dependência da #175 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| UC03 e UC04 | «include» de UC03 para UC04 | Consultar o resumo financeiro e gerenciar o saldo mensal | O UC03 apresenta resultado, saldo anterior e saldo acumulado nos passos 3 e 4; o UC04 tem fluxo próprio de consulta do saldo, com objetivo e resultado específicos. A apresentação dos valores no resumo não executa necessariamente todo o UC04. | **Remover a inclusão.** | O UC03 reutiliza cálculos e exibe os valores de saldo, mas não executa obrigatoriamente o comportamento completo do UC04. Há sobreposição de objetivo e de apresentação que precisa ser delimitada pela #175. | Passos 3 e 4 do UC03; fluxo do UC04; D30, RF34, RF35 e RN15 a RN18. | **Sim.** Reavaliar a delimitação de UC03/UC04. |
| UC15 e UC03 | «extend» de UC15 para UC03 | Consultar o resumo e consultar o tutorial | O FA02 do UC03 oferece um atalho para o tutorial no estado vazio. O resumo continua disponível se o usuário não abrir o tutorial. | **Remover a extensão.** | O atalho é navegação opcional para outro caso de uso; não insere comportamento condicional no objetivo da consulta do resumo. | FA02 do UC03, que mantém o atalho textual. | Não direta; a #175 pode rever o fluxo do UC03. |
| UC15 e UC07 | «extend» de UC15 para UC07 | Consultar a evolução mensal e consultar o tutorial | O FA02 do UC07 oferece o mesmo atalho no estado vazio. A consulta da evolução não depende do tutorial para atingir seu objetivo. | **Remover a extensão.** | A abertura do tutorial é navegação opcional; não há ponto de extensão nem comportamento inserido no fluxo da evolução. | FA02 do UC07, que mantém o atalho textual. | Não direta; a #175 pode rever o fluxo do UC07. |
| UC04 e UC01 | «include» removida anteriormente | Gerenciar saldo e gerenciar receitas | O cálculo do saldo lê receitas existentes; não exige executar o cadastro, a edição ou a exclusão de receitas. | **Manter removida.** | Dependência de dados não é inclusão UML. | Fluxo do UC04 e RN15/RN16. | Não. |
| UC04 e UC02 | «include» removida anteriormente | Gerenciar saldo e gerenciar despesas | O cálculo do saldo lê despesas existentes; não exige executar o cadastro, a edição ou a exclusão de despesas. | **Manter removida.** | Dependência de dados não é inclusão UML. | Fluxo do UC04 e RN15/RN16. | Não. |
| UC05 e UC09 | «include» removida anteriormente | Monitorar limites e monitorar consumo | O UC05 avalia consumo e emite alertas; o UC09 apresenta o consumo ao usuário. O cálculo é compartilhado, mas a emissão não exige a consulta completa do UC09. | **Manter removida.** | Compartilhamento de cálculo não é inclusão UML. | UC05, UC09 e RN02/RN03/RN14. | Não direta. |
| UC07 e UC03 | «extend» removida anteriormente | Consultar evolução e consultar resumo | O mês selecionado na evolução permanece alinhado ao resumo, mas a evolução tem objetivo e fluxo próprios. | **Manter removida.** | O alinhamento de período e a localização na interface não caracterizam extensão. | Alinhamento do mês com o UC03 (FA05/FA07) e fluxo do UC07. | Não. |
| UC08 e UC04 | «extend» removida anteriormente | Gerenciar saldo inicial e gerenciar saldo mensal | O saldo inicial fornece referência de cálculo para o saldo anterior e o acumulado. | **Manter removida.** | Dependência de dados e regra de cálculo não é extensão UML. | UC08, UC04 e RN16. | Não. |
| UC05 e UC02 | «extend» removida anteriormente | Monitorar limites e gerenciar despesas | Alterações de despesas disparam a avaliação automática dos limites. | **Manter removida.** | Disparo automático e dependência de dados não são extensão UML. | Fluxo do UC05 e regras da RN03. | Não. |
| UC05 e UC06 | «extend» removida anteriormente | Monitorar limites e gerenciar categorias | Categorias e limites fornecem dados para o monitoramento. | **Manter removida.** | Dependência de dados não é extensão UML. | UC06 e RN13/RN14. | Não. |
| UC11 e UC10 | «include» removida anteriormente | Gerenciar perfil e autenticar usuário | As operações de conta exigem sessão ativa; a consulta local do perfil não. A autenticação é condição de acesso, não execução obrigatória do fluxo de perfil. | **Manter removida.** | Condição de acesso não é inclusão UML. | UC11, UC10 e RNF02. | Não. |

**Decisão sobre UC03 e UC04.** A inclusão foi removida porque o UC03 não executa necessariamente todo o comportamento do UC04. A revisão publicada no PR #182 (commit `f72c659`) mantém o saldo no objetivo do UC03 e define o objetivo do UC04 como consultar o saldo mensal, tratando cálculos e alertas como comportamentos internos. A sobreposição de objetivos permanece; a inclusão não foi restaurada porque o UC03 não executa os alertas e os demais fluxos internos do UC04. A apresentação dos valores de saldo e o compartilhamento de cálculos permanecem documentados no UC03 e no UC04. A eventual redefinição dos objetivos ou a divisão dos casos de uso depende da #175; nenhum dos dois UCs foi reestruturado nesta issue.

**Decisão sobre UC15.** As duas extensões foram removidas. O acesso ao tutorial no estado vazio do UC03 e do UC07 permanece como atalho textual no FA02. A revisão publicada no PR #182 (commit `f72c659`) descreve a abertura no primeiro acesso, no menu de ajuda e no atalho do estado vazio como formas de iniciar a consulta do tutorial, confirmando que o atalho é navegação opcional. A oferta automática do tutorial no primeiro acesso não foi convertida em relação UML.

A revisão anterior (versão 1.23) mantinha a inclusão UC03 → UC04 e registrava as extensões de UC15 para UC03 e UC07. Esta revisão substitui essas decisões com base na comparação dos objetivos e dos fluxos, sem reestruturar os UCs. As dependências de dados, os disparos automáticos, as condições de acesso e a navegação entre telas permanecem descritos nas especificações individuais, sem serem representados como relações de inclusão ou extensão.

### Revisão dos atores e associações

O Usuário é o único ator externo representado. O Firebase, o SQLite, o relógio, o serviço de notificações e os demais componentes internos não foram representados como atores. O UC05 e o UC13 têm comportamentos automáticos, mas o Usuário permanece associado porque inicia operações, consulta resultados ou recebe os avisos. Os UCs de conta são condicionais e continuam associados ao Usuário; isso não exige autenticação para os demais UCs.

| UC | Ator principal | Objetivo | Interação direta ou automática | Associação UML | Condição de conta | Conexão | Justificativa |
| --- | --- | --- | --- | --- | --- | --- | --- |
| UC01 | Usuário | Gerenciar receitas | Direta | Usuário — UC01 | Opcional | Offline | Registro, consulta, edição e exclusão locais. |
| UC02 | Usuário | Gerenciar despesas | Direta | Usuário — UC02 | Opcional | Offline | Registro, consulta, edição e exclusão locais. |
| UC03 | Usuário | Consultar resumo financeiro | Direta | Usuário — UC03 | Opcional | Offline | Consulta local do resumo e dos saldos. |
| UC04 | Usuário | Gerenciar saldo mensal | Direta | Usuário — UC04 | Opcional | Offline | Consulta do resultado, saldo anterior e acumulado. |
| UC05 | Usuário | Monitorar limites de gastos | Direta na origem; avaliação e alertas automáticos | Usuário — UC05 | Opcional | Offline | O usuário registra despesas/categorias e recebe os alertas; o sistema avalia o consumo. |
| UC06 | Usuário | Gerenciar categorias | Direta | Usuário — UC06 | Opcional | Offline | Categorias e limites locais. |
| UC07 | Usuário | Consultar evolução mensal | Direta | Usuário — UC07 | Opcional | Offline | Consulta local dos meses. |
| UC08 | Usuário | Gerenciar saldo inicial | Direta | Usuário — UC08 | Opcional | Offline | Registro local do saldo inicial e da referência. |
| UC09 | Usuário | Monitorar consumo por categoria | Direta | Usuário — UC09 | Opcional | Offline | Consulta dos indicadores de consumo. |
| UC10 | Usuário | Autenticar usuário | Direta | Usuário — UC10 | Conta necessária para autenticação; opcional para o produto | Conexão para cadastro, entrada, recuperação e confirmação; encerramento offline | Cadastro, entrada, recuperação e sessão. |
| UC11 | Usuário | Gerenciar perfil | Direta | Usuário — UC11 | Consulta local sem conta (D20); edição e exclusão com sessão | Remoto para edição e exclusão; consulta e limpeza local offline | Perfil, exclusão e limpeza da base local. |
| UC12 | Usuário | Gerenciar metas financeiras | Direta | Usuário — UC12 | Opcional | Offline | Metas e progresso locais. |
| UC13 | Usuário | Acompanhar conquistas e pontuação | Direta na consulta; avaliação e notificações automáticas | Usuário — UC13 | Opcional | Offline | Consulta de selos/pontos e recebimento de avisos. |
| UC14 | Usuário | Configurar notificações | Direta | Usuário — UC14 | Opcional | Offline para a preferência local; sincronização condicional | Preferências locais e condição de permissão do aparelho. |
| UC15 | Usuário | Consultar tutorial inicial | Direta ou oferta automática no primeiro acesso | Usuário — UC15 | Opcional | Offline | Consulta e reabertura do tutorial. |
| UC16 | Usuário | Acompanhar sincronização | Direta | Usuário — UC16 | Estado local sem conta; envio/restauração com conta | Consulta offline; envio dependente de conexão | Estado de sincronização e ações condicionais. |

O diagrama não representa o Sistema UniCash como ator. As associações indicam a participação do Usuário no objetivo de cada UC, não uma exigência de conta para todos os fluxos. As dependências de dados, os disparos automáticos e as condições de conexão permanecem nas especificações.

O diagrama apresenta o escopo funcional. As demonstrações, o feedback e a situação do aceite dos 16 casos de uso estão registrados na [matriz de rastreabilidade](engenharia_de_requisitos.md#situacao-da-validacao-por-caso-de-uso).

As marcações de tempo das demonstrações e dos feedbacks estão no [guia das reuniões R09 e R10](atas/posts/r10.md#guia-da-gravacao-por-caso-de-uso).

### Compatibilidade com a revisão publicada da #175

A revisão da #175 publicada no [PR #182](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/182), no commit `f72c659` (HEAD `fdcd054`), foi confrontada com o modelo em 08/12/2026. A conferência confirmou que os 16 UCs, seus identificadores e nomes foram preservados; UC03, UC04, UC05, UC07 e UC15 mantêm objetivos e fluxos compatíveis com as decisões desta issue. A revisão também explicita os comportamentos automáticos de UC05, UC13 e UC16, que permanecem internos ao sistema e não criam atores externos. O PR #182 permanece aberto e com conflitos com a base; esta é uma verificação contra uma proposta publicada, não contra uma versão definitivamente integrada. O diagrama Mermaid antigo permanece no PR #182 e não foi usado para restaurar relações.

A #175 continua aberta e sem revisão integrada na base. O diagrama preserva os 16 UCs e corrige apenas a notação e as relações cuja inadequação já está demonstrada. A delimitação e a eventual reestruturação dos UCs, com atenção inicial a UC01/UC02 e à sobreposição entre UC03 e UC04, deverão ser reconferidas após a integração. Este diagrama não deve ser tratado como definitivo enquanto essa dependência permanecer.

<div class="pagina-casos-de-uso" markdown="1">

## UC01 - Gerenciar receitas

- **Ator principal:** Usuário.
- **Valor:** manter o registro fiel das entradas de dinheiro, para que totais, saldo e indicadores reflitam a realidade.
- **Requisitos funcionais:** RF07, RF08, RF09, RF10.

### Delimitação e objetivos do ator

**Objetivo geral:** Manter o registro das receitas pessoais.

As operacoes abaixo possuem objetivos especificos e podem ser escolhidas separadamente, respeitando suas pre-condicoes.

| Objetivo especifico do ator | Fluxo | Condicao de entrada | Resultado esperado |
|---|---|---|---|
| Registrar receita | A | Dados validos | Receita registrada e valores recalculados |
| Consultar receitas | B | Base local disponivel | Receitas apresentadas sem alterar dados |
| Editar receita | C | Receita existente do usuario | Receita atualizada e valores recalculados |
| Excluir receita | D | Receita existente e confirmacao | Receita excluida e valores recalculados |

**Justificativa do agrupamento:** As operacoes compartilham a mesma entidade financeira e suas regras de integridade.

Esta delimitacao complementa os fluxos e as pre e pos-condicoes existentes, que permanecem como especificacao detalhada das operacoes.

### Pré-condições

- A base local está disponível (RN06).
- O usuário abriu o aplicativo. A conexão só é necessária para sincronizar, não para operar localmente.

#### Condições específicas por operação

- **Registrar (A):** não exige a existência de receitas anteriores.
- **Filtrar (B):** pode ser realizado mesmo quando não existem receitas registradas ou resultados para o período selecionado (FA04).
- **Detalhar (B), editar (C) ou excluir (D):** exige a seleção de uma receita existente e pertencente ao usuário.

### Pós-condições

- **Condições de sincronização:** a gravação local independe de conta, sessão ou conexão. O envio remoto segue a RN06, o RF62 e o UC16. Somente registros elegíveis do UID autorizado integram a fila de envio. Sem sessão válida, sem conexão ou com envio automático pausado, as alterações elegíveis permanecem pendentes. Dados da base sem conta não são enviados sem adoção autorizada.

- **Registro (A):** a receita e suas ocorrências, quando recorrente, ficam gravadas na base local. Os totais, saldos e indicadores afetados são recalculados.
- **Consulta (B):** nenhum dado financeiro é alterado. O sistema apresenta os registros correspondentes ao filtro ou informa que não existem resultados.
- **Edição (C):** os dados alterados ficam gravados na base local, respeitando o alcance selecionado quando houver recorrência. Os totais, saldos e indicadores dos períodos afetados são recalculados.
- **Exclusão (D):** a receita ou as ocorrências abrangidas pela operação deixam de aparecer na lista. Os totais, saldos, indicadores e alertas afetados são recalculados, e os marcadores de exclusão são preservados para sincronização (RN07, RN11).
- **Operação offline:** as alterações são preservadas localmente e seguem as condições de sincronização do UC16 (RN06, RF62).
- **Cancelamento:** a edição descartada ou a exclusão não confirmada não altera os registros (FA05, FA08).
- **Falha na validação, persistência local ou recálculo:** nenhuma alteração parcial permanece nos registros ou saldos afetados (EX01, EX03, RN11, RNF05).
- **Falha na sincronização:** a operação concluída localmente é preservada e o registro permanece pendente de sincronização (EX04).

### Fluxo principal

1. O usuário acessa a área de receitas.
2. O sistema lista as receitas do mês corrente, da data mais recente para a mais antiga (RN12), mostrando data completa (dia, mês e ano), título e valor. Se não houver registros, segue o FA04. Em caso de falha na leitura, segue a EX08.
3. O usuário pode concluir a consulta da lista ou escolher uma operação: **registrar** (A), **filtrar ou detalhar** (B), **editar** (C) ou **excluir** (D).
4. Caso o usuário escolha uma operação, o sistema inicia o fluxo correspondente.

#### A - Registrar receita (RF07)

1. O usuário aciona "Nova receita".
2. O sistema apresenta o formulário com valor, data, título, descrição (opcional) e a opção de recorrência (RN19).
3. O usuário preenche os campos. Caso selecione a opção de recorrência, segue o FA07. Após concluir o preenchimento, solicita o registro.
4. O sistema valida no aparelho, antes da gravação na base local: data, título e valor são obrigatórios (RN08); o valor respeita a RN09; título e descrição respeitam a RN10. Se houver recorrência, o intervalo deve ser maior que zero e a data de término, quando informada, deve ser igual ou posterior à data de início (RN19). Caso existam dados inválidos, segue a EX01.
5. O sistema persiste a receita na base local. Se houver recorrência, as ocorrências são geradas conforme a periodicidade e cada uma é registrada individualmente (RN19, regras de funcionamento da recorrência). Em caso de falha na gravação, segue a EX03.
6. Na mesma operação, o sistema recalcula totais, saldo e indicadores afetados, considerando o mês correspondente à data da receita, inclusive quando futura (RN12). O registro só é confirmado após a conclusão bem-sucedida da gravação e do recálculo (RNF35). Em caso de falha, segue a EX03.
7. O sistema encaminha a receita para sincronização conforme as condições do UC16 (RN06, RF62). Caso existam registros elegíveis, e-mail confirmado e sessão válida e envio automático habilitado, mas não haja conexão, segue o FA01. Em caso de falha na sincronização, segue a EX04. Os conflitos são tratados conforme a regra de funcionamento EX05 e o UC16.
8. O sistema atualiza a lista de receitas, apresentando o novo registro quando sua data pertence ao período exibido. A operação de registro é concluída.

#### B - Filtrar e detalhar (RF08)

1. O usuário informa uma data única ou um período. Caso deseje consultar ou detalhar receitas sem aplicar um filtro, segue o FA03.
2. O sistema valida o filtro, verificando se a data inicial é menor ou igual à final (EX02), e apresenta as receitas correspondentes, ordenadas conforme a RN12. Se não houver registros, segue o FA04. Em caso de falha na leitura, segue a EX08.
3. Caso deseje detalhar uma receita, o usuário seleciona um registro e o sistema exibe todos os seus dados. Se a receita estiver indisponível, segue a EX06; se pertencer a outro usuário, segue a EX07; em caso de falha na leitura, segue a EX08. Caso não deseje detalhar uma receita, a consulta é concluída com a apresentação da lista.

#### C - Editar receita (RF09)

1. O usuário seleciona a receita e aciona "Editar". Se a receita estiver indisponível, segue a EX06. Se pertencer a outro usuário, segue a EX07.
2. O sistema apresenta o formulário preenchido com os dados atuais. Em caso de falha na leitura, segue a EX08.
3. O usuário altera um ou mais campos, qualquer um deles (RN20), inclusive a recorrência, e solicita o salvamento. Se a receita pertence a uma série recorrente, segue o FA08 para definir o alcance da alteração. Caso desista da edição, segue o FA05.
4. O sistema valida os dados (RN08, RN09, RN10) e, se houver recorrência, o intervalo e a data de término (RN19). Em caso de dados inválidos, segue a EX01.
5. O sistema persiste a alteração localmente e recalcula, na mesma operação, todos os totais, saldos e indicadores afetados, inclusive os meses de origem e de destino quando a data muda de mês (RN07, RN12). Em caso de falha na gravação ou no recálculo, segue a EX03.
6. O sistema encaminha a alteração para sincronização conforme as condições do UC16 (RN06, RF62). Caso existam registros elegíveis, e-mail confirmado e sessão válida e envio automático habilitado, mas não haja conexão, segue o FA01. Em caso de falha na sincronização, segue a EX04. Os conflitos são tratados conforme a regra de funcionamento EX05 e o UC16.
7. O sistema confirma a edição local e atualiza a lista de receitas. A operação é concluída.

#### D - Excluir receita (RF10)

1. O usuário seleciona a receita e aciona "Excluir". Se a receita estiver indisponível, segue a EX06. Se pertencer a outro usuário, segue a EX07.
2. Se a receita pertence a uma série recorrente, segue o FA08 para definir o alcance da exclusão. O sistema solicita confirmação explícita, informando o alcance escolhido, quando aplicável (RN11).
3. O usuário confirma a exclusão. Caso não confirme, segue o FA05.
4. O sistema exclui a receita ou as ocorrências abrangidas pela operação, preserva os marcadores de exclusão e, na mesma operação, recalcula totais, saldo, indicadores e alertas afetados (RN07, RN11). Em caso de falha, segue a EX03.
5. O sistema encaminha a exclusão para sincronização conforme as condições do UC16 (RN06, RF62). Caso existam registros elegíveis, e-mail confirmado e sessão válida e envio automático habilitado, mas não haja conexão, segue o FA01. Em caso de falha na sincronização, segue a EX04. Os conflitos são tratados conforme a regra de funcionamento EX05 e o UC16.
6. O sistema informa que a receita foi excluída e atualiza a lista. A exclusão é definitiva (RN11). A operação é concluída.

### Fluxos alternativos

#### FA01 - Operação offline

**Origem:** A7, C6 ou D5.

**Condição:** a operação local foi concluída, existem registros elegíveis, e-mail confirmado e sessão válida e envio automático habilitado, mas não há conexão disponível.

1. O sistema preserva a operação realizada na base local (RN06).
2. O sistema mantém a alteração pendente de sincronização conforme as condições do UC16 (RF62).
3. O usuário continua utilizando o aplicativo sem depender da conexão.

**Continuidade:** A8, C7 ou D6, sem aguardar o restabelecimento da conexão. O envio posterior segue as condições do UC16.

#### FA03 - Consulta sem filtro

**Origem:** B1.

**Condição:** o usuário deseja consultar ou detalhar receitas sem informar uma data única ou um período.

1. O sistema mantém a apresentação das receitas do mês corrente (RN12).
2. Se não houver registros, segue o FA04.
3. O usuário consulta a lista apresentada.

**Continuidade:** B3, caso deseje detalhar uma receita. Caso contrário, a consulta é concluída sem alteração dos dados financeiros.

#### FA04 - Nenhum registro

**Origem:** passo 2 do fluxo principal, B2 ou FA03.

**Condição:** não existem receitas no período apresentado.

1. O sistema exibe "Nenhum registro".
2. O sistema sugere alterar o filtro.
3. O usuário pode informar outro período, escolher outra operação ou encerrar a consulta.

**Continuidade:** B1, caso deseje alterar o filtro, ou passo 3 do fluxo principal, caso deseje escolher outra operação. Se não desejar realizar outra ação, a consulta é concluída.

#### FA05 - Cancelamento

**Origem:** C3, D3 ou FA08.

**Condição:** o usuário desiste da edição, cancela a seleção do alcance de uma operação recorrente ou não confirma a exclusão.

1. O usuário cancela a operação.
2. O sistema descarta as alterações ainda não gravadas ou interrompe a exclusão antes de sua realização.
3. O sistema preserva os registros, totais, saldos e indicadores existentes.
4. O sistema apresenta novamente a lista de receitas.

**Continuidade:** passo 3 do fluxo principal. A operação cancelada é encerrada sem alteração dos dados financeiros.

#### FA07 - Configuração de receita recorrente

**Origem:** A3.

**Condição:** o usuário seleciona a opção de recorrência durante o preenchimento do formulário.

1. O sistema apresenta os campos para informar o intervalo, a unidade de periodicidade (dias, meses ou anos) e, opcionalmente, a data de término (RN19).
2. O usuário informa o intervalo, seleciona a unidade e, se desejar, informa a data de término.
3. O sistema incorpora os dados da recorrência ao formulário da receita.

**Continuidade:** A3, para concluir o preenchimento e solicitar o registro, sem repetir a configuração já realizada. Os dados são validados em A4 e as ocorrências são geradas em A5.

#### FA08 - Edição ou exclusão de receita recorrente

**Origem:** C3 ou D2.

**Condição:** a receita selecionada pertence a uma série recorrente.

1. O sistema apresenta as opções de alcance da operação:
   - **Só esta:** altera ou exclui apenas a ocorrência selecionada.
   - **Esta e as próximas:** aplica a operação a partir da ocorrência selecionada, inclusive.
   - **Todas:** aplica a operação a toda a série.
2. O usuário seleciona o alcance desejado. Caso cancele a seleção, segue o FA05.
3. O sistema considera o alcance escolhido para a operação solicitada.

**Continuidade:** C4, quando se tratar de edição, ou D2, para apresentação da confirmação explícita da exclusão, sem repetir a seleção do alcance.

A alteração ou exclusão e o recálculo dos totais, saldos e indicadores dos meses afetados são realizados na mesma operação, em C5 ou D4, conforme a RN11 e a RN19.

### Exceções

Cada exceção indica a condição de acionamento, o ponto de origem, o tratamento, o resultado e a continuidade, quando aplicável.

#### EX01 - Dados inválidos

**Origem:** A4 ou C4.

**Condição:** um ou mais dados informados não atendem às regras de validação.

1. O sistema interrompe o registro ou a edição antes da gravação.
2. O sistema identifica os campos inválidos e apresenta o motivo ao lado de cada campo (RN08, RN09, RN10, RN19, RNF04, RNF14).
3. O sistema preserva os dados digitados para permitir a correção.

**Mensagens:**

- Data não informada: "Informe a data da receita."
- Título não informado ou só com espaços: "Informe o título da receita."
- Título com mais de 80 caracteres: "O título deve ter até 80 caracteres."
- Valor não informado: "Informe o valor da receita."
- Valor menor ou igual a zero ou com mais de duas casas decimais: "O valor deve ser maior que zero, com no máximo duas casas decimais."
- Valor acima do limite: "O valor máximo permitido é R$ 999.999.999,99."
- Descrição com mais de 255 caracteres: "A descrição deve ter até 255 caracteres."
- Intervalo da recorrência menor ou igual a zero: "O intervalo da recorrência deve ser maior que zero."
- Término anterior ao início: "A data de término deve ser igual ou posterior à data de início."

**Resultado:** nenhum dado financeiro é gravado ou alterado.

**Continuidade:** A3 ou C3, com os dados digitados preservados.

#### EX02 - Período inválido

**Origem:** B2.

**Condição:** a data inicial é posterior à data final.

1. O sistema interrompe a aplicação do filtro.
2. O sistema informa: "A data inicial deve ser anterior ou igual à data final."
3. O sistema preserva as datas digitadas para permitir a correção.

**Resultado:** o filtro inválido não é aplicado e nenhum dado financeiro é alterado.

**Continuidade:** B1.

#### EX03 - Falha na persistência local ou no recálculo

**Origem:** A5, A6, C5 ou D4.

**Condição:** ocorre uma falha durante a gravação local ou o recálculo dos dados afetados.

1. O sistema interrompe a operação.
2. O sistema garante que nenhum registro ou saldo permaneça parcialmente alterado (RN11, RNF05).
3. O sistema não confirma a operação.
4. O sistema informa: "Não foi possível salvar. Nenhuma alteração foi feita. Tente novamente."

**Resultado:** os registros, totais e saldos anteriores são preservados.

**Continuidade:** A3 ou C3, com os dados digitados preservados. No fluxo D, retorna ao passo 2 do fluxo principal.

#### EX04 - Falha na sincronização

**Origem:** A7, C6 ou D5.

**Condição:** a operação foi concluída localmente, mas ocorre uma falha na sincronização.

1. O sistema interrompe a tentativa de sincronização afetada.
2. O sistema preserva a operação concluída na base local.
3. O sistema mantém o registro pendente de sincronização.
4. O sistema realiza nova tentativa conforme as condições do UC16.

**Resultado:** a operação local permanece válida, embora a sincronização não tenha sido concluída.

**Continuidade:** A8, C7 ou D6, sem aguardar a conclusão da sincronização.

#### EX06 - Receita inexistente ou já excluída

**Origem:** B3, C1 ou D1.

**Condição:** a receita selecionada não está mais disponível.

1. O sistema interrompe a consulta, edição ou exclusão da receita selecionada.
2. O sistema informa: "Esta receita não está mais disponível."
3. O sistema atualiza a lista de receitas.

**Resultado:** a operação solicitada não é realizada.

**Continuidade:** passo 2 do fluxo principal.

#### EX07 - Acesso a receita de outro usuário

**Origem:** B3, C1 ou D1.

**Condição:** a receita selecionada não pertence ao usuário.

1. O sistema nega o acesso à receita (RNF03).
2. O sistema informa: "Você não tem acesso a esta receita."
3. O sistema retorna à lista de receitas.

**Resultado:** nenhum dado da receita é disponibilizado ou alterado pela operação solicitada.

**Continuidade:** passo 2 do fluxo principal.

#### EX08 - Falha na leitura local

**Origem:** passo 2 do fluxo principal, B2, B3 ou C2.

**Condição:** ocorre uma falha durante a leitura dos registros na base local.

1. O sistema interrompe o carregamento dos dados afetados.
2. O sistema informa: "Não foi possível carregar as receitas. Tente novamente."
3. O sistema oferece a ação "Tentar novamente".

**Resultado:** a leitura não é concluída, sem alteração dos dados financeiros existentes.

**Continuidade:** passo 1 do fluxo principal, caso o usuário solicite uma nova tentativa. Caso contrário, a operação de leitura permanece interrompida.

### Regras de funcionamento aplicáveis aos fluxos

- **EX05 - Conflito de sincronização (reclassificado como regra de funcionamento):** o sistema resolve alterações conflitantes conforme a RN07 e o UC16. Em caso de edição contra exclusão, a exclusão prevalece. Os dados afetados são atualizados conforme o resultado da resolução. Aplica-se à sincronização iniciada em A7, C6 ou D5, sem impedir a conclusão da operação local.

As condições abaixo representam regras de funcionamento do sistema, e não sequências alternativas de interação.

- **FA02 - Data futura (reclassificado como regra de funcionamento):** o sistema aceita a data futura e contabiliza a receita no mês correspondente à data informada (RN12). A receita é prevista até a sua data e passa a ser realizada nela; a lista a identifica como "Previsto" ([D32](decisoes.md#d32)). Aplica-se aos passos A4, A6, C4 e C5.
- **FA06 - Edição que muda a data de mês (reclassificado como regra de funcionamento):** quando a edição altera o mês da receita, o sistema recalcula os totais, saldos e indicadores dos meses de origem e de destino (RN07, RN12). Aplica-se ao passo C5.
- **Geração de receitas recorrentes:** o sistema gera as ocorrências conforme a periodicidade informada, respeitando a data de início e, quando informada, a data de término. Cada ocorrência entra individualmente nos totais, saldos e indicadores (RN19).
- **Recorrência sem data de término:** o sistema gera as ocorrências até 12 meses à frente e completa a geração sempre que o aplicativo é aberto (RN19).
- **Identificação das ocorrências:** cada ocorrência tem identificador derivado da série e da data, de modo que a geração não duplica ocorrências, inclusive depois de restaurar os dados da nuvem (RN19, RNF26).
- **Alcance das operações recorrentes:** a edição ou exclusão respeita o alcance selecionado pelo usuário no FA08, com recálculo dos meses afetados na mesma operação (RN11, RN19).
- **Dia inexistente no mês:** em recorrências mensais, a ocorrência cai no último dia do mês quando o dia de início não existe nele e volta ao dia original nos meses em que ele existe. Em recorrências anuais, 29 de fevereiro cai em 28 de fevereiro nos anos não bissextos (RN19). Aplica-se a A5 e C5.
- **Edição de série com ocorrências alteradas individualmente:** a alteração de valor, título ou descrição com alcance "esta e as próximas" ou "todas" substitui esses dados nas ocorrências abrangidas, inclusive nas alteradas individualmente. A alteração da data ou da repetição refaz a série no trecho abrangido, sem preservar as alterações e exclusões individuais anteriores nesse trecho (RN19). Aplica-se a C5, após o FA08.

### Requisitos e regras associados

- **Funcionais:** RF07, RF08, RF09, RF10. Relacionados: RF11, RF34, RF39 (recálculo), RF59, RF62, RF32, RF33.
- **Não funcionais específicos:** RNF03, RNF04, RNF05, RNF07, RNF08, RNF14, RNF26, RNF35, RNF27, RNF33, RNF36, RNF38.
- **Regras de negócio:** RN06, RN07, RN08, RN09, RN10, RN11, RN12, RN13, RN19, RN20.

----

## UC02 - Gerenciar despesas

- **Ator principal:** Usuário.
- **Valor:** registrar e classificar os gastos, base de todos os totais, limites e alertas.
- **Requisitos funcionais:** RF15, RF16, RF17, RF18.

### Delimitação e objetivos do ator

**Objetivo geral:** Manter o registro das despesas pessoais.

As operacoes abaixo possuem objetivos especificos e podem ser escolhidas separadamente, respeitando suas pre-condicoes.

| Objetivo especifico do ator | Fluxo | Condicao de entrada | Resultado esperado |
|---|---|---|---|
| Registrar despesa | A | Dados validos | Despesa registrada e indicadores recalculados |
| Consultar despesas | B | Base local disponivel | Despesas apresentadas sem alterar dados |
| Editar despesa | C | Despesa existente do usuario | Despesa atualizada e indicadores recalculados |
| Excluir despesa | D | Despesa existente e confirmacao | Despesa excluida e indicadores recalculados |

**Justificativa do agrupamento:** As operacoes compartilham a entidade despesa, suas categorias e regras de integridade.

Esta delimitacao complementa os fluxos e as pre e pos-condicoes existentes, que permanecem como especificacao detalhada das operacoes.

### Pré-condições

- A base local está disponível (RN06).
- As categorias padrão existem: Casa, Alimentação, Mobilidade, Estudos, Saúde, Lazer e Reserva financeira (RN13). As categorias são gerenciadas no UC06.

#### Condições específicas por operação

- **Registrar (A):** não exige a existência de despesas anteriores. A associação a uma categoria é opcional (FA01, RN13).
- **Filtrar (B):** pode ser realizado mesmo quando não existem despesas registradas ou resultados para os filtros selecionados (FA04).
- **Detalhar (B), editar (C) ou excluir (D):** exige a seleção de uma despesa existente e pertencente ao usuário.

### Pós-condições

- **Condições de sincronização:** a gravação local independe de conta, sessão ou conexão. O envio remoto segue a RN06, o RF62 e o UC16. Somente registros elegíveis do UID autorizado integram a fila de envio. Sem sessão válida, sem conexão ou com envio automático pausado, as alterações elegíveis permanecem pendentes. Dados da base sem conta não são enviados sem adoção autorizada.

- **Registro (A):** a despesa e suas ocorrências, quando recorrente, ficam gravadas na base local. Os saldos, totais, indicadores de limite e alertas afetados são recalculados.
- **Consulta (B):** nenhum dado financeiro é alterado. O sistema apresenta os registros correspondentes aos filtros ou informa que não existem resultados.
- **Edição (C):** os dados alterados ficam gravados na base local, respeitando o alcance selecionado quando houver recorrência. Os saldos, totais, limites e alertas dos meses e categorias afetados são recalculados.
- **Exclusão (D):** a despesa ou as ocorrências abrangidas pela operação deixam de aparecer na lista. Os saldos, totais, indicadores e alertas afetados são recalculados, e os marcadores de exclusão são preservados para sincronização (RN07, RN11).
- **Operação offline:** as alterações são preservadas localmente e seguem as condições de sincronização do UC16 (RN06, RF62).
- **Cancelamento:** a edição descartada ou a exclusão não confirmada não altera os registros (FA05, FA08).
- **Falha na validação, persistência local ou recálculo:** nenhuma alteração parcial permanece nas despesas, saldos, indicadores ou alertas afetados (EX01, EX02, RN11, RNF05).
- **Falha na sincronização:** a operação concluída localmente é preservada e o registro permanece pendente de sincronização (EX03).

### Fluxo principal

1. O usuário acessa a área de despesas.
2. O sistema lista as despesas do mês corrente, da mais recente para a mais antiga (RN12), em tabela com data, título, valor e categoria. Se não houver registros, segue o FA04. Em caso de falha na leitura, segue a EX09.
3. O usuário pode concluir a consulta da lista ou escolher uma operação: **registrar** (A), **filtrar ou detalhar** (B), **editar** (C) ou **excluir** (D).
4. Caso o usuário escolha uma operação, o sistema inicia o fluxo correspondente.

#### A - Registrar despesa (RF15)

1. O usuário aciona "Nova despesa".
2. O sistema apresenta o formulário com valor, data, título, descrição (opcional), categoria (opcional), classificações opcionais (fixa ou variável, essencial ou não essencial, RN13) e a opção de recorrência (RN19).
3. O usuário preenche os campos. Caso não selecione uma categoria, segue o FA01. Caso selecione a opção de recorrência, segue o FA07. Após concluir o preenchimento, solicita o registro.
4. O sistema valida no aparelho, antes da gravação na base local, os dados conforme a RN08, a RN09 e a RN10. Se houver recorrência, valida o intervalo, que deve ser maior que zero, e a data de término, quando informada, que deve ser igual ou posterior à data de início (RN19). Em caso de dados inválidos, segue a EX01.
5. O sistema persiste a despesa localmente. Se houver recorrência, as ocorrências são geradas conforme a periodicidade e cada uma é registrada individualmente (RN19, regras de funcionamento da recorrência). Em caso de falha na gravação, segue a EX02.
6. Na mesma operação, o sistema recalcula totais, saldo, indicadores de limite e alertas afetados (UC04, UC05 e UC09), considerando o mês correspondente à data da despesa, inclusive quando futura (RN12). O registro só é confirmado após a conclusão bem-sucedida da gravação e do recálculo (RNF35). Em caso de falha, segue a EX02.
7. O sistema encaminha a despesa para sincronização conforme as condições do UC16 (RN06, RF62). Caso existam registros elegíveis, e-mail confirmado e sessão válida e envio automático habilitado, mas não haja conexão, segue o FA02. Em caso de falha na sincronização, segue a EX03. Conflitos e categorias excluídas são tratados conforme a RN07, a RN13 e o UC16, observando as regras de funcionamento EX04 e EX08.
8. O sistema atualiza a lista de despesas, apresentando o novo registro quando corresponder ao período e aos filtros exibidos. A operação de registro é concluída.

#### B - Filtrar e detalhar (RF16)

1. O usuário informa os filtros desejados por data única, período e/ou categoria. Caso não deseje aplicar filtros, segue o FA09.
2. O sistema valida os filtros e apresenta os resultados ordenados conforme a RN12. Se o período for inválido, segue a EX07. Se não houver registros correspondentes, segue o FA04. Em caso de falha na leitura, segue a EX09.
3. Caso deseje detalhar uma despesa, o usuário seleciona um registro e o sistema exibe seus detalhes. Se a despesa estiver indisponível, segue a EX05. Se pertencer a outro usuário, segue a EX06. Em caso de falha na leitura, segue a EX09. Caso não deseje detalhar uma despesa, a consulta é concluída com a apresentação da lista.

#### C - Editar despesa (RF17)

1. O usuário seleciona a despesa e aciona "Editar". Se a despesa estiver indisponível, segue a EX05. Se pertencer a outro usuário, segue a EX06.
2. O sistema apresenta o formulário preenchido com os dados atuais. Em caso de falha na leitura, segue a EX09. O usuário altera os campos desejados, podendo alterar qualquer um deles (RN20), e solicita o salvamento. Caso deixe a despesa sem categoria, segue o FA01. Se a despesa pertence a uma série recorrente, segue o FA08 para definir o alcance da alteração. Caso desista da edição, segue o FA05.
3. O sistema valida os dados no cliente (RN08, RN09, RN10, RNF04) e, se houver recorrência, o intervalo e a data de término (RN19). Em caso de dados inválidos, segue a EX01. O sistema persiste a alteração localmente e recalcula, na mesma operação, saldo, totais, limites e alertas dos meses e categorias de origem e destino (RN07, RN12). Em caso de falha na gravação ou no recálculo, segue a EX02.
4. O sistema encaminha a alteração para sincronização conforme as condições do UC16 (RN06, RF62), com validação nas Security Rules (RNF04). Caso existam registros elegíveis, e-mail confirmado e sessão válida e envio automático habilitado, mas não haja conexão, segue o FA02. Em caso de falha na sincronização, segue a EX03. Conflitos e categorias excluídas são tratados conforme a RN07, a RN13 e o UC16, observando as regras de funcionamento EX04 e EX08. O sistema confirma a edição local e atualiza a lista. A operação é concluída.

#### D - Excluir despesa (RF18)

1. O usuário seleciona a despesa e aciona "Excluir". Se a despesa estiver indisponível, segue a EX05. Se pertencer a outro usuário, segue a EX06.
2. Se a despesa pertence a uma série recorrente, segue o FA08 para definir o alcance da exclusão. O sistema solicita confirmação explícita, informando o alcance escolhido, quando aplicável (RN11). O usuário confirma a exclusão. Caso não confirme, segue o FA05.
3. O sistema exclui a despesa ou as ocorrências abrangidas pela operação, preserva os marcadores de exclusão e recalcula, na mesma operação, saldo, totais, indicadores e alertas afetados (RN07, RN11). Em caso de falha, segue a EX02.
4. O sistema encaminha a exclusão para sincronização conforme as condições do UC16 (RN06, RF62). Caso existam registros elegíveis, e-mail confirmado e sessão válida e envio automático habilitado, mas não haja conexão, segue o FA02. Em caso de falha na sincronização, segue a EX03. Os conflitos são tratados conforme a regra de funcionamento EX04 e o UC16. O sistema informa que a despesa foi excluída e atualiza a lista. A exclusão é definitiva (RN11). A operação é concluída.

### Fluxos alternativos

#### FA01 - Registro ou edição sem categoria

**Origem:** A3 ou C2.

**Condição:** o usuário opta por não associar a despesa a uma categoria.

1. O usuário deixa o campo de categoria sem preenchimento ou remove a associação existente durante a edição.
2. O sistema permite a continuidade da operação sem exigir a seleção de uma categoria (RN13).
3. O sistema mantém a despesa sem categoria no formulário. A classificação como "Sem categoria" será aplicada após a validação e a gravação, conforme a RN13.

**Continuidade:** A3 ou C2, para concluir o preenchimento e solicitar o salvamento, sem repetir a escolha já realizada. A gravação ocorre em A5 ou C3.

#### FA02 - Operação offline

**Origem:** A7, C4 ou D4.

**Condição:** a operação local foi concluída, existem registros elegíveis, e-mail confirmado e sessão válida e envio automático habilitado, mas não há conexão disponível.

1. O sistema preserva a operação realizada na base local (RN06).
2. O sistema mantém a alteração pendente de sincronização conforme as condições do UC16 (RF62).
3. O usuário continua utilizando o aplicativo sem depender da conexão.

**Continuidade:** A8 ou conclusão dos passos C4 ou D4, sem aguardar o restabelecimento da conexão. O envio posterior segue as condições do UC16.

#### FA04 - Consulta sem resultados

**Origem:** passo 2 do fluxo principal, B2 ou FA09.

**Condição:** não existem despesas no período apresentado ou correspondentes aos filtros selecionados.

1. O sistema exibe "Nenhum registro".
2. O sistema sugere alterar os filtros.
3. O usuário pode modificar os filtros, escolher outra operação ou encerrar a consulta.

**Continuidade:** B1, caso deseje alterar os filtros, ou passo 3 do fluxo principal, caso deseje escolher outra operação. Caso contrário, a consulta é concluída sem alteração dos dados financeiros.

#### FA05 - Cancelamento

**Origem:** C2, D2 ou FA08.

**Condição:** o usuário desiste da edição, cancela a seleção do alcance de uma operação recorrente ou não confirma a exclusão.

1. O usuário cancela a operação.
2. O sistema descarta as alterações ainda não gravadas ou interrompe a exclusão antes de sua realização.
3. O sistema preserva as despesas, saldos, totais, indicadores e alertas existentes.
4. O sistema apresenta novamente a lista de despesas.

**Continuidade:** passo 3 do fluxo principal. A operação cancelada é encerrada sem alteração dos dados financeiros.

#### FA07 - Configuração de despesa recorrente

**Origem:** A3.

**Condição:** o usuário seleciona a opção de recorrência durante o preenchimento do formulário.

1. O sistema apresenta os campos para informar o intervalo, a unidade de periodicidade (dias, meses ou anos) e, opcionalmente, a data de término (RN19).
2. O usuário informa o intervalo, seleciona a unidade e, se desejar, informa a data de término.
3. O sistema incorpora os dados da recorrência ao formulário da despesa.

**Continuidade:** A3, para concluir o preenchimento e solicitar o registro, sem repetir a configuração já realizada. Os dados são validados em A4 e as ocorrências são geradas em A5.

#### FA08 - Edição ou exclusão de despesa recorrente

**Origem:** C2 ou D2.

**Condição:** a despesa selecionada pertence a uma série recorrente.

1. O sistema apresenta as opções de alcance da operação:
   - **Só esta:** altera ou exclui apenas a ocorrência selecionada.
   - **Esta e as próximas:** aplica a operação a partir da ocorrência selecionada, inclusive.
   - **Todas:** aplica a operação a toda a série.
2. O usuário seleciona o alcance desejado. Caso cancele a seleção, segue o FA05.
3. O sistema considera o alcance escolhido para a operação solicitada.

**Continuidade:** C3, quando se tratar de edição, ou D2, para apresentação da confirmação explícita da exclusão, sem repetir a seleção do alcance.

A alteração ou exclusão e o recálculo dos saldos, totais, indicadores, limites e alertas dos meses e categorias afetados são realizados na mesma operação, em C3 ou D3, conforme a RN11 e a RN19.

#### FA09 - Consulta sem filtros

**Origem:** B1.

**Condição:** o usuário deseja consultar ou detalhar despesas sem aplicar filtros adicionais.

1. O sistema mantém a apresentação das despesas do mês corrente, conforme a RN12.
2. Se não houver registros, segue o FA04.
3. O usuário consulta a lista apresentada.

**Continuidade:** B3, caso deseje detalhar uma despesa. Caso contrário, a consulta é concluída sem alteração dos dados financeiros.

### Exceções

Cada exceção indica a condição de acionamento, o ponto de origem, o tratamento, o resultado e a continuidade, quando aplicável.

#### EX01 - Dados inválidos

**Origem:** A4 ou C3.

**Condição:** um ou mais dados informados não atendem às regras de validação.

1. O sistema interrompe o registro ou a edição antes da gravação.
2. O sistema identifica os campos inválidos e apresenta o motivo ao lado de cada campo (RN08, RN09, RN10, RN19, RNF04, RNF14).
3. O sistema preserva os dados digitados para permitir a correção.

**Mensagens:**

- Data não informada: "Informe a data da despesa."
- Data inválida: "Informe uma data válida no formato DD/MM/AAAA."
- Título não informado ou só com espaços: "Informe o título da despesa."
- Título com mais de 80 caracteres: "O título deve ter até 80 caracteres."
- Valor não informado: "Informe o valor da despesa."
- Valor menor ou igual a zero ou com mais de duas casas decimais: "O valor deve ser maior que zero, com no máximo duas casas decimais."
- Valor acima do limite: "O valor máximo permitido é R$ 999.999.999,99."
- Descrição com mais de 255 caracteres: "A descrição deve ter até 255 caracteres."
- Intervalo da recorrência menor ou igual a zero: "O intervalo da recorrência deve ser maior que zero."
- Data de término inválida: "Informe a data de término no formato DD/MM/AAAA."
- Término anterior ao início: "A data de término deve ser igual ou posterior à data de início."
- Série com mais de 3.700 ocorrências até o término ou, quando ele estiver em branco, até o horizonte de 12 meses: "A recorrência gera ocorrências demais. Antecipe a data de término ou aumente o intervalo."

**Resultado:** nenhum dado financeiro é gravado ou alterado.

**Continuidade:** A3 ou C2, com os dados digitados preservados.

#### EX02 - Falha na gravação ou no recálculo

**Origem:** A5, A6, C3 ou D3.

**Condição:** ocorre uma falha durante a gravação local ou o recálculo dos dados afetados.

1. O sistema interrompe a operação.
2. O sistema garante que nenhuma alteração parcial permaneça na despesa, no saldo, nos indicadores ou nos alertas (RN11, RNF05).
3. O sistema não confirma a operação.
4. O sistema informa: "Não foi possível salvar. Nenhuma alteração foi feita. Tente novamente."

**Resultado:** os registros e valores anteriores são preservados.

**Continuidade:** A3 ou C2, com os dados digitados preservados. No fluxo D, retorna ao passo 2 do fluxo principal.

#### EX03 - Falha na sincronização

**Origem:** A7, C4 ou D4.

**Condição:** a operação foi concluída localmente, mas ocorre uma falha na sincronização.

1. O sistema interrompe a tentativa de sincronização do registro afetado.
2. O sistema preserva a operação concluída na base local.
3. O sistema mantém o registro pendente de sincronização.
4. O sistema realiza nova tentativa conforme as condições do UC16.

**Resultado:** a operação local permanece válida, embora a sincronização não tenha sido concluída.

**Continuidade:** A8 ou conclusão dos passos C4 ou D4, sem aguardar a conclusão da sincronização.

#### EX05 - Despesa inexistente ou já excluída

**Origem:** B3, C1 ou D1.

**Condição:** a despesa selecionada não está mais disponível.

1. O sistema interrompe a consulta, edição ou exclusão da despesa selecionada.
2. O sistema informa: "Esta despesa não está mais disponível."
3. O sistema atualiza a lista de despesas.

**Resultado:** a operação solicitada não é realizada.

**Continuidade:** passo 2 do fluxo principal.

#### EX06 - Acesso a dados de outro usuário

**Origem:** B3, C1 ou D1.

**Condição:** a despesa selecionada não pertence ao usuário.

1. O sistema nega o acesso à despesa (RNF03).
2. O sistema informa: "Você não tem acesso a esta despesa."
3. O sistema retorna à lista de despesas.

**Resultado:** nenhum dado da despesa é disponibilizado ou alterado pela operação solicitada.

**Continuidade:** passo 2 do fluxo principal.

#### EX07 - Período inválido

**Origem:** B2.

**Condição:** a data inicial é posterior à data final.

1. O sistema interrompe a aplicação do filtro.
2. O sistema informa: "A data inicial deve ser anterior ou igual à data final."
3. O sistema preserva as datas digitadas para permitir a correção.

**Resultado:** o filtro inválido não é aplicado e nenhum dado financeiro é alterado.

**Continuidade:** B1.

#### EX09 - Falha na leitura local

**Origem:** passo 2 do fluxo principal, B2, B3 ou C2.

**Condição:** ocorre uma falha durante a leitura dos registros na base local.

1. O sistema interrompe o carregamento dos dados afetados.
2. O sistema informa: "Não foi possível carregar as despesas. Tente novamente."
3. O sistema oferece a ação "Tentar novamente".

**Resultado:** a leitura não é concluída, sem alteração dos dados financeiros existentes.

**Continuidade:** passo 1 do fluxo principal, caso o usuário solicite uma nova tentativa. Caso contrário, a operação de leitura permanece interrompida.

### Regras de funcionamento aplicáveis aos fluxos

- **EX08 - Despesa associada a categoria excluída (reclassificado como regra de funcionamento):** durante a sincronização, o sistema preserva a despesa recebida cuja categoria foi excluída, remove a associação e apresenta o registro como "Sem categoria", conforme a RN07 e a RN13. A sincronização prossegue conforme o UC16. Aplica-se à sincronização, incluindo aquela iniciada em A7 ou C4.

- **EX04 - Conflito de sincronização (reclassificado como regra de funcionamento):** o sistema resolve alterações conflitantes conforme a RN07 e o UC16. Em caso de edição contra exclusão, a exclusão prevalece. A lista de despesas reflete os dados resultantes da resolução. Aplica-se à sincronização iniciada em A7, C4 ou D4.

As condições abaixo representam regras de funcionamento do sistema, e não sequências alternativas de interação.

- **FA03 - Data futura (reclassificado como regra de funcionamento):** o sistema aceita a data futura e contabiliza a despesa no mês correspondente à data informada (RN12). A despesa é prevista até a sua data e passa a ser realizada nela; a lista a identifica como "Previsto". A despesa prevista entra no consumo dos limites e pode gerar alertas no mês da sua data ([D32](decisoes.md#d32)). Aplica-se aos passos A4, A6 e C3.
- **FA06 - Mudança de categoria na edição (reclassificado como regra de funcionamento):** quando a edição altera a categoria da despesa, o sistema recalcula o consumo da categoria antiga e da nova, incluindo os indicadores e alertas afetados. Aplica-se ao passo C3.
- **Despesa sem categoria:** a despesa permanece registrada como "Sem categoria" e fica fora do cálculo dos limites por categoria (RN13).
- **Geração de despesas recorrentes:** o sistema gera as ocorrências conforme a periodicidade informada, respeitando a data de início e, quando informada, a data de término. Cada ocorrência entra individualmente nos totais, saldos, limites e alertas (RN19).
- **Recorrência sem data de término:** o sistema gera as ocorrências até 12 meses à frente e completa a geração sempre que o aplicativo é aberto (RN19).
- **Identificação das ocorrências:** cada ocorrência tem identificador derivado da série e da data, de modo que a geração não duplica ocorrências, inclusive depois de restaurar os dados da nuvem (RN19, RNF26).
- **Limite de ocorrências:** a validação rejeita séries com mais de 3.700 ocorrências até o término ou, quando ele estiver em branco, até o horizonte de 12 meses, conforme a EX01.
- **Alcance das operações recorrentes:** a edição ou exclusão respeita o alcance selecionado pelo usuário no FA08, com recálculo dos meses e categorias afetados na mesma operação (RN11, RN19).
- **Dia inexistente no mês:** em recorrências mensais, a ocorrência cai no último dia do mês quando o dia de início não existe nele e volta ao dia original nos meses em que ele existe. Em recorrências anuais, 29 de fevereiro cai em 28 de fevereiro nos anos não bissextos (RN19). Aplica-se a A5 e C3.
- **Edição de série com ocorrências alteradas individualmente:** a alteração de valor, título ou descrição com alcance "esta e as próximas" ou "todas" substitui esses dados nas ocorrências abrangidas, inclusive nas alteradas individualmente. A alteração da data ou da repetição refaz a série no trecho abrangido, sem preservar as alterações e exclusões individuais anteriores nesse trecho (RN19). Aplica-se a C3, após o FA08.

### Efeito da exclusao de categorias nas despesas

Conforme a RN13 e o UC06, a exclusao de uma categoria
propria preserva as despesas vinculadas, inclusive
as de meses anteriores e as previstas para meses futuros.

Os valores, datas, titulos e demais atributos financeiros
permanecem inalterados. A associacao removida passa a
ser apresentada como "Sem categoria".

As despesas continuam compondo os totais mensais e
o saldo financeiro. Consultas historicas refletem a
classificacao atual, e nao uma fotografia das categorias
existentes na data original do lancamento.

Detalhamento proposto na issue #105, sujeito a validacao
com as partes interessadas.

### Requisitos e regras associados

- **Funcionais:** RF15, RF16, RF17, RF18. Relacionados: RF19 (UC06), RF34, RF37, RF38, RF39, RF59, RF62, RF32, RF33.
- **Não funcionais específicos:** RNF03, RNF04, RNF05, RNF08, RNF14, RNF26, RNF27, RNF33, RNF35, RNF36, RNF38.
- **Regras de negócio:** RN06, RN07, RN08, RN09, RN10, RN11, RN12, RN13, RN19, RN20.

### Implementação técnica e evidências da UC02

A base principal é o SQLite. A tabela `despesas` guarda o identificador textual, o título, o valor em centavos inteiros, a data no formato `AAAA-MM-DD`, a descrição, a categoria e as classificações opcionais, o vínculo com a série e os campos de sincronização. A tabela `recorrencias` guarda as séries com `tipo = 'despesa'`. Cada ocorrência usa um identificador derivado da série e da data. O cadastro, a edição e a exclusão de ocorrências são gravados em transação local. As consultas por período e categoria excluem registros marcados como excluídos e calculam o total a partir da mesma lista retornada.

Com uma conta autenticada, o serviço envia pendências ao Firestore. Uma falha de rede interrompe a fila e mantém os registros pendentes no aparelho. Uma rejeição por `permission-denied` mantém o registro rejeitado pendente e permite processar registros independentes (EX03). O Firestore guarda o marcador de exclusão no identificador da despesa, com `excluido_em` e `atualizado_em`. O SQLite preserva os dados do lançamento marcado para exclusão, e as consultas e a geração de recorrências respeitam o marcador.

Com a [integração do UC06](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/73), o seletor e o filtro usam o catálogo local de categorias ativas, incluindo as sete padrão e as próprias. A semeadura converte os identificadores provisórios das categorias padrão para os IDs do catálogo. Ao restaurar ou aplicar uma edição remota com categoria indisponível, o serviço registra `categoria_id = NULL` e o app exibe **Sem categoria** (EX08).

O [PR #55](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/55) da [issue #29](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/29) foi aprovado e integrado. O [CI do commit aprovado `7ac15918`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/actions/runs/44637511345) passou em lint, typecheck, testes, build e regras do Firestore no emulador. O [checklist](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/blob/develop/mobile/tests/CHECKLIST-UC02.md) e a [matriz de rastreabilidade](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/blob/develop/mobile/tests/RASTREABILIDADE-UC02.md) detalham as evidências automatizadas.

A prova manual de persistência local, precisão e encerramento forçado segue pendente. A prova de sincronização e restauração pelo app depende da [autenticação, issue #61](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/61). A validação integrada de saldo, limites e indicadores depende do [UC04](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/31), [UC05](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/32) e [UC09](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/46).

---


## UC03 - Consultar resumo financeiro

- **Ator principal:** Usuário.
- **Valor:** dar uma visão rápida de quanto entrou e saiu em cada dia e mês.
- **Requisitos funcionais:** RF11, RF40.

### Pré-condições

- A base local está disponível (RN06).
- O usuário abriu o aplicativo.
- A consulta não exige a existência de receitas, despesas ou outros lançamentos financeiros (FA01, FA02).

### Pós-condições

- **Consulta:** o sistema apresenta o resultado do mês, o saldo anterior e o saldo acumulado (UC04), os totais de receitas e despesas, as receitas por dia e o progresso das metas do período selecionado, sem alterar os dados financeiros.
- **Mês sem receitas:** o total de receitas apresentado é igual a zero (FA01).
- **Ausência de lançamentos:** o sistema apresenta o estado vazio com atalho para o tutorial (FA02).
- **Consulta offline:** os valores são calculados a partir dos dados locais (FA03).
- **Alteração do período:** os valores apresentados correspondem ao mês selecionado (FA06), incluindo lançamentos futuros quando aplicável (FA04).
- **Recálculo:** o resumo é atualizado ao reabrir ou retornar à tela após alterações nos lançamentos (FA05).
- **Falha na leitura ou no cálculo:** o sistema informa a falha e oferece nova tentativa, sem alterar os dados financeiros (EX01).

### Fluxo principal

1. O usuário abre o aplicativo ou acessa o resumo financeiro.
2. O sistema assume o mês corrente como período padrão (RN12).
3. O sistema calcula, a partir dos lançamentos da base local, o total de receitas por dia e do mês (RF11); o resultado do mês, o saldo anterior e o saldo acumulado (UC04), o total de despesas e o progresso das metas do período (RF40). Na ausência de receitas, aplica a regra de funcionamento FA01. Na ausência de conexão, aplica a regra de funcionamento FA03. Em caso de falha na leitura ou no cálculo, segue a EX01.
4. O sistema apresenta o resultado do mês, o saldo anterior e o saldo acumulado, quando disponíveis (UC04), o total de receitas, o total de despesas e o progresso das metas do período selecionado (RF40) e o total de receitas de cada dia que tem lançamento (RF11). Caso não existam lançamentos no período, segue o FA02.
5. O usuário consulta as informações apresentadas, concluindo o objetivo do caso de uso. Caso deseje consultar outro mês, segue o FA06.

### Fluxos alternativos

#### FA02 - Sem nenhum lançamento

**Origem:** passo 4 do fluxo principal ou passo 3 do FA06.

**Condição:** não existem lançamentos financeiros no período selecionado.

1. O sistema apresenta o estado vazio e disponibiliza um atalho para o tutorial (RF55).
2. O usuário consulta o estado apresentado.
3. Caso deseje acessar o tutorial, o usuário aciona o atalho e o sistema inicia o UC15.

**Continuidade:** caso não acesse o tutorial, o usuário pode concluir a consulta ou selecionar outro mês, seguindo o FA06. Caso acesse o tutorial, a interação prossegue conforme o UC15.

#### FA06 - Consultar outro mês

**Origem:** passo 5 do fluxo principal ou FA02.

**Condição:** o usuário deseja consultar um período diferente daquele apresentado.

1. O usuário seleciona outro mês pelo seletor.
2. O sistema recalcula os valores a partir dos dados locais do mês escolhido, aplicando as regras de funcionamento FA01, FA03 e FA04, quando pertinentes. Em caso de falha na leitura ou no cálculo, segue a EX01.
3. O sistema apresenta o resultado do mês, o saldo anterior e o saldo acumulado, quando disponíveis, os totais de receitas e despesas, as receitas por dia e o progresso das metas do mês selecionado. Caso não existam lançamentos, segue o FA02.
4. O usuário consulta as informações apresentadas.

**Continuidade:** a consulta é concluída quando o usuário obtém as informações do período desejado. Caso selecione outro mês, o FA06 é executado novamente.

### Exceções

#### EX01 - Falha na leitura ou no cálculo

**Origem:** passo 3 do fluxo principal ou passo 2 do FA06.

**Condição:** ocorre uma falha durante a leitura dos lançamentos ou o cálculo dos valores do período.

1. O sistema interrompe o carregamento dos valores afetados.
2. O sistema informa: "Não foi possível calcular os totais. Tente novamente."
3. O sistema oferece a ação "Tentar novamente".

**Resultado:** a consulta não é concluída e os dados financeiros existentes permanecem inalterados.

**Continuidade:** caso o usuário solicite uma nova tentativa, retorna ao passo 2 do fluxo principal ou ao passo 2 do FA06, conforme a origem da falha. Caso contrário, a consulta permanece interrompida.

### Regras de funcionamento aplicáveis aos fluxos

As condições abaixo representam regras de funcionamento do sistema, e não sequências alternativas de interação.

- **FA01 - Mês sem receitas (reclassificado como regra de funcionamento):** quando não existem receitas no mês selecionado, o sistema apresenta o total de receitas igual a zero. Aplica-se ao passo 3 do fluxo principal e ao passo 2 do FA06.
- **FA03 - Consulta offline (reclassificado como regra de funcionamento):** a ausência de conexão não impede a consulta do resumo financeiro. O sistema calcula os valores a partir dos lançamentos da base local (RN06). Aplica-se ao passo 3 do fluxo principal e ao passo 2 do FA06.
- **FA04 - Mês futuro (reclassificado como regra de funcionamento):** o sistema inclui os lançamentos de data futura no mês correspondente à data registrada (RN12). Esses lançamentos são previstos até a sua data, e o resumo os identifica como "Previsto" ([D32](decisoes.md#d32)). Aplica-se ao cálculo dos valores do período selecionado.
- **FA05 - Lançamento alterado ou excluído (reclassificado como regra de funcionamento):** após alterações ou exclusões de lançamentos, o sistema recalcula o resumo financeiro ao reabrir ou retornar à tela (UC01, UC02). Aplica-se aos cálculos realizados no fluxo principal e no FA06.
- **Apresentação das receitas por dia:** na [R10](atas/posts/r10.md), a cliente preferiu o calendário para consultar as receitas do mês. O aplicativo ainda apresenta uma lista por dia, adotada de forma provisória ([issue #144](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/144)). Aplica-se ao passo 4 do fluxo principal e ao passo 3 do FA06.

### Requisitos e regras associados

- **Funcionais:** RF11, RF40. Relacionados: RF07, RF12, RF15, RF34, RF41, RF42, RF55, RF68 (UC07).
- **Não funcionais específicos:** RNF07, RNF08, RNF20, RNF29, RNF33, RNF34, RNF38.
- **Regras de negócio:** RN06, RN07, RN09, RN12.

### Implementação técnica e evidências do UC03

| Funcionalidade | Evidência | Situação |
| --- | --- | --- |
| Totais, seletor mensal, receitas por dia e consulta local | [PR #69](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/69) | Integrado na develop |
| Tutorial no estado vazio (RF55) | [PR #117](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/117) | Implementação posterior ao placeholder original |
| Progresso das metas (RF40) | [PR #120](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/120) | Cálculo real integrado posteriormente |
| Evolução mensal (UC07) | [PR #122](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/122) | Integrada ao resumo |
| Lista ou calendário | PR #69 | Lista provisória; decisão da cliente sem registro localizado |

O PR #69 relatou 74 suítes e 1325 testes aprovados. Esses resultados correspondem ao incremento original, e não comprovam a validação integral da especificação atual. As atas [R09](atas/posts/r09.md) e [R10](atas/posts/r10.md) registram demonstrações e feedback do UC03. A equipe confirmou a aprovação do UC03 pelas clientes. A adequação às propostas D30 e D32 é acompanhada separadamente.

---



## UC04 - Gerenciar saldo mensal

- **Ator principal:** Usuário.
- **Valor:** saber o resultado de cada mês e quanto dinheiro se acumulou até ele.
- **Requisitos funcionais:** RF34, RF35 (exibição do saldo anterior).

### Pré-condições

- O usuário abriu a área de resumo.
- A base local está disponível (RN06).
- A consulta não exige a existência de lançamentos ou de saldo inicial (FA01, FA02, FA03).

### Pós-condições

- **Consulta:** o sistema apresenta o resultado do mês selecionado com o indicador correspondente, o saldo anterior e o saldo acumulado, quando disponíveis (RN15, RN16, RN17).
- **Mês sem lançamentos:** o resultado do mês é apresentado como R$ 0,00, e o saldo acumulado é igual ao saldo anterior, quando disponível (FA01).
- **Ausência de saldo anterior:** o sistema informa que não há dados disponíveis para essa referência (FA02, FA03).
- **Recálculo:** após a criação, edição ou exclusão de lançamentos, o saldo é atualizado conforme as regras vigentes (FA05).
- **Alerta de saldo negativo:** quando o resultado do mês atende às condições da RN18, o sistema apresenta o alerta dentro do aplicativo.
- **Falha no cálculo:** o sistema informa que não foi possível calcular o saldo (EX01).
- **Falha na emissão do alerta:** os lançamentos e o saldo não são corrompidos (EX03).

### Fluxo principal

1. O usuário acessa o resumo financeiro.
2. O sistema identifica o mês de referência, considerando o mês corrente por padrão ou o período selecionado no UC03.
3. O sistema obtém o **saldo anterior** (RN16): o saldo acumulado no fim do mês anterior ou, no mês de referência do saldo inicial, o valor informado. Quando não houver saldo anterior disponível, aplica as regras de funcionamento FA02 e FA03, conforme a situação. Em caso de falha na leitura, segue a EX01.
4. O sistema soma as receitas e as despesas do mês a partir dos dados locais (RN06, FA04). Em caso de dados inconsistentes, segue a EX02. Em caso de falha na leitura ou no cálculo, segue a EX01.
5. O sistema calcula o **resultado do mês**: total de receitas − total de despesas (RN15). O saldo anterior não entra nesse cálculo. Em seguida, calcula o **saldo acumulado**: saldo anterior + resultado do mês (RN16). Caso não existam lançamentos, aplica a regra de funcionamento FA01. Em caso de falha no cálculo, segue a EX01.
6. O sistema apresenta o resultado do mês com o indicador de cor e texto (RF34, RN17, RNF38), o saldo anterior (RF35) e o saldo acumulado (RF34), quando disponíveis. Caso não existam receitas, aplica a regra de funcionamento FA07.
7. O usuário consulta as informações apresentadas, concluindo o objetivo de consulta do saldo mensal.

### Fluxos alternativos

#### FA09 - Apresentação do alerta de saldo negativo

**Origem:** após o cálculo do saldo decorrente de criação, edição ou exclusão de lançamentos, conforme a regra de funcionamento FA05.

**Condição:** o resultado do mês passa de maior ou igual a zero para negativo (RN18).

1. O sistema identifica a transição do resultado do mês de não negativo para negativo.
2. O sistema registra o alerta correspondente à transição, respeitando a RN18 e as garantias de persistência da operação que originou o recálculo. Em caso de falha, segue a EX03.
3. O sistema apresenta o alerta de saldo negativo dentro do aplicativo, independentemente das preferências configuráveis do RF58 e da permissão de notificações do aparelho (FA08).
4. O usuário visualiza o alerta e pode continuar consultando as informações financeiras.

**Continuidade:** o usuário pode continuar a consulta do saldo mensal ou retornar à interação que originou o recálculo. A emissão de um novo alerta depende de uma nova transição válida, conforme a regra de funcionamento FA06.

### Exceções

#### EX01 - Falha na leitura ou no cálculo

**Origem:** passos 3, 4 ou 5 do fluxo principal, ou durante o recálculo previsto na regra de funcionamento FA05.

**Condição:** ocorre uma falha na leitura dos dados locais ou no cálculo do saldo.

1. O sistema interrompe o cálculo afetado.
2. O sistema informa que não foi possível calcular o saldo.
3. O sistema preserva os dados financeiros existentes, respeitando as garantias de falha da operação que originou o cálculo.

**Resultado:** o cálculo não é concluído e nenhum resultado inconsistente é apresentado como válido.

**Continuidade:** em uma nova tentativa de consulta, retorna ao passo 2 do fluxo principal. Quando a falha ocorre durante uma operação de criação, edição ou exclusão, o tratamento segue as exceções do UC01 ou do UC02, conforme a origem.

#### EX02 - Dados inconsistentes

**Origem:** passo 4 do fluxo principal ou durante o recálculo previsto na regra de funcionamento FA05.

**Condição:** o sistema identifica inconsistências nos dados utilizados para determinar o saldo.

1. O sistema identifica a inconsistência.
2. O sistema recalcula os valores a partir dos lançamentos e do saldo inicial, respeitando as regras de resolução e recálculo da RN07.
3. O sistema determina novamente o saldo anterior, os totais, o resultado e o saldo acumulado do mês, conforme a RN15 e a RN16.
4. Caso não seja possível concluir o recálculo, segue a EX01.

**Resultado:** quando o recálculo é bem-sucedido, os valores refletem os dados financeiros válidos.

**Continuidade:** passo 6 do fluxo principal, após a conclusão bem-sucedida do recálculo, ou retorno à operação que originou a atualização.

#### EX03 - Falha ao registrar ou emitir o alerta

**Origem:** passos 2 ou 3 do FA09.

**Condição:** ocorre uma falha na gravação, apresentação ou envio do alerta de saldo negativo.

1. O sistema identifica a falha e interrompe a etapa afetada.
2. Caso a falha ocorra durante a gravação local do lançamento e do alerta na mesma transação, o sistema reverte a operação, preservando os dados anteriores e permitindo nova tentativa.
3. Caso a gravação local tenha sido concluída e a falha ocorra no envio do alerta, o sistema preserva o alerta pendente para reenvio com o mesmo identificador.
4. Caso a falha ocorra na apresentação do alerta, o sistema preserva os lançamentos e o saldo já calculado.

**Resultado:** a falha não corrompe os lançamentos nem o saldo e não provoca duplicidade de alertas.

**Continuidade:** em caso de falha na gravação local, segue o tratamento de falha da operação de origem (UC01 ou UC02). Nos demais casos, o usuário pode continuar consultando os dados financeiros, e o envio pendente segue as condições do UC16.

### Regras de funcionamento aplicáveis aos fluxos

As condições abaixo representam regras de cálculo, apresentação ou funcionamento do sistema, e não sequências alternativas de interação. Os identificadores originais são preservados para manter a rastreabilidade dos testes.

- **FA01 - Mês sem lançamentos (reclassificado como regra de funcionamento):** o resultado do mês é R$ 0,00, e o saldo anterior e o saldo acumulado, iguais entre si, continuam exibidos, quando disponíveis (RN15, RN16). Aplica-se aos passos 5 e 6 do fluxo principal.
- **FA02 - Mês anterior ao mês de referência do saldo inicial (reclassificado como regra de funcionamento):** o sistema apresenta o resultado do mês e informa que não há dados de saldo anterior nem de saldo acumulado. Os lançamentos desse mês não entram nos saldos dos meses seguintes, conforme a RN16. Aplica-se aos passos 3, 5 e 6 do fluxo principal.
- **FA03 - Sem saldo inicial e sem lançamentos em meses anteriores (reclassificado como regra de funcionamento):** o sistema informa que não há dados de saldo anterior, e o saldo acumulado corresponde ao resultado do mês (RN16). Aplica-se aos passos 3 e 5 do fluxo principal.
- **FA04 - Consulta offline (reclassificado como regra de funcionamento):** o saldo é calculado localmente, sem depender de conexão (RN06). Aplica-se aos passos 3, 4 e 5 do fluxo principal.
- **FA05 - Lançamento criado, editado ou excluído (reclassificado como regra de funcionamento):** o saldo é recalculado após alterações nos lançamentos (UC01, UC02). O recálculo segue as regras dos passos 3, 4 e 5 do fluxo principal e, quando houver transição válida para saldo negativo, aciona o FA09.
- **FA06 - Resultado do mês volta a zero ou positivo e fica negativo de novo (reclassificado como regra de funcionamento):** uma nova transição do resultado do mês de não negativo para negativo permite a emissão de um novo alerta (RN18). A permanência do resultado negativo não caracteriza uma nova transição. Aplica-se ao FA09.
- **FA07 - Mês sem receitas (reclassificado como regra de funcionamento):** o indicador de cor é preto (RN17). Aplica-se ao passo 6 do fluxo principal.
- **Alteração do saldo inicial:** quando o UC08 registra ou altera o saldo inicial, o saldo anterior e o saldo acumulado são recalculados conforme a RN16. O resultado de cada mês, o indicador e os alertas já emitidos não são alterados ([D30](decisoes.md#d30)). Aplica-se aos passos 3 e 5 do fluxo principal.
- **FA08 - Preferências de notificação (reclassificado como regra de funcionamento):** o alerta de saldo negativo permanece ativo dentro do aplicativo, mesmo quando os tipos configuráveis do RF58 estiverem desativados ou a permissão de notificações do aparelho estiver negada. Na [R10](atas/posts/r10.md), as participantes confirmaram que esse alerta fica sempre ligado (RN18, UC14). Aplica-se ao passo 3 do FA09.

### Requisitos e regras associados

- **Funcionais:** RF34, RF35. Relacionados: RF07, RF15, RF11, RF17, RF18.
- **Não funcionais específicos:** RNF07, RNF08, RNF29, RNF38.
- **Regras de negócio:** RN06, RN07, RN15, RN16, RN17, RN18.

### Implementação e verificação do UC04

**Situação em relação à proposta D30:** a implementação descrita nesta seção é anterior à [D30](decisoes.md#d30). O aplicativo apresenta o resultado do mês com o rótulo "Saldo do mês", calcula o saldo anterior como o resultado do mês anterior, exceto no mês de referência do saldo inicial, e ainda não apresenta o saldo acumulado. Nos meses anteriores ao mês de referência, apresenta resultado igual a zero. O alerta de saldo negativo já usa o resultado do mês. A adequação fica pendente da validação da proposta.

O painel de saldo é integrado ao resumo do UC03 e usa lançamentos do UC01 e do UC02. Os valores são calculados em centavos no SQLite. O saldo inicial local é a referência provisória para a integração com o UC08. Os limites de gasto pertencem ao UC05. A apresentação percentual segue a [RN21](requisitos_funcionais.md#rn21-precisao-dos-valores-monetarios-rnf07).

Cada passagem de saldo não negativo para negativo recebe um número de transição único no mês. O cálculo considera receitas e despesas antes e depois da operação, inclusive na primeira despesa do mês. O lançamento e o alerta são gravados na mesma transação. Uma falha na gravação local reverte a operação e permite nova tentativa. Uma falha no envio mantém o alerta pendente para reenvio com o mesmo ID. O painel apresenta um aviso por vez, com competência e contador de avisos pendentes.

#### Rastreabilidade dos testes

| Fluxo e regra | Caso válido | Caso inválido ou exceção | Valores-limite e bordas | Teste |
| --- | --- | --- | --- | --- |
| Principal, FA01 e FA05 · RF34, RN07 e RN15 | Receita menos despesa e recálculo após edição, mudança de mês ou exclusão | Lançamento excluído fica fora do total | Mês vazio, virada de ano e valores em centavos | `tests/service/saldo.test.ts` |
| Principal, FA02 e FA03 · RF35 e RN16 | Saldo anterior e saldo inicial no mês de referência | Data ou valor inicial inválido é rejeitado. O serviço, sem totais fornecidos pela tela, ignora lançamentos anteriores à referência | Saldo anterior ausente, zero, positivo ou negativo | `tests/unit/saldo.test.ts`, `tests/service/saldo.test.ts`, `tests/screens/ResumoFinanceiro.test.tsx` |
| FA04 · RN06 e RN07 | Consulta local no SQLite | Perda de rede mantém o alerta pendente | Retomada e reenvio com o mesmo ID | `tests/service/saldo.test.ts`, `tests/service/sync.test.ts` |
| Principal e FA07 · RN17, RN21 e RNF38 | Cartão com cor, texto e percentual com uma casa decimal | Sem receita, o indicador usa preto, inclusive com saldo negativo | 50%, 80%, 90%, zero e arredondamento de exibição | `tests/unit/saldo.test.ts`, `tests/screens/ResumoFinanceiro.test.tsx` |
| FA09, FA06, FA08 e EX03 · RN18 | Emissão após cruzar zero e nova emissão após recuperação | Falha ao gravar o alerta reverte o lançamento. A chave repetida é rejeitada | Saldo anterior zero, primeira despesa com saldo positivo e permanência no negativo | `tests/service/saldo.test.ts`, `tests/db/migrations.test.ts`, `tests/screens/ResumoFinanceiro.test.tsx` |
| EX01 e EX02 · RN07 | Nova tentativa recupera a consulta e o saldo é recalculado a partir dos dados locais | Falha de leitura gera mensagem. Resultado atrasado de outro mês é descartado | Troca de mês durante consulta em andamento | `tests/screens/ResumoFinanceiro.test.tsx`, `tests/service/saldo.test.ts` |
| Segurança e persistência · RN18 | Titular lê o alerta e pode reenviar o mesmo documento | Terceiro e anônimo têm acesso negado. Valores fora de uma transição válida são rejeitados | Reenvio idêntico e migração preservando IDs | `tests/rules/firestore.rules.test.ts`, `tests/service/sync.test.ts`, `tests/db/migrations.test.ts` |

O teste de regressão da segunda revisão verifica a primeira despesa do mês. Uma receita de R$ 1.000,00 seguida de despesa de R$ 1.500,00 gera um alerta de R$ 1.000,00 para −R$ 500,00. O CI do commit `c6f27935` passou em lint, TypeScript, testes, bundle Android e Security Rules. A suíte local passou com 1.357 testes. [PR #68](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/68) · [Evidências automatizadas](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/68#issuecomment-7145909827)

#### Evidências em aparelho

- [Vídeo de cálculo, saldo anterior e alerta de saldo negativo](https://drive.google.com/file/d/1bzPuHIE8uPcJ_E2SL_Ng1SwmvkodmnqE/view?usp=sharing).
- [Vídeo de operação offline e persistência local](https://drive.google.com/file/d/1yUUsnCr9aooEZxaW_cgx67YSB6tfooTj/view?usp=sharing).

Os dois vídeos foram gravados no iPhone com Expo Go e estão registrados no [comentário de evidências do PR #68](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/68#issuecomment-7069542410). A prova em aparelho de envio e restauração autenticados pelo Firebase permanece pendente até a integração da [autenticação do UC10](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/61). O [checklist da issue #31](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/31) acompanha a aprovação técnica e a publicação.

---



## UC05 - Monitorar limites de gastos

**Ator principal:** Usuário (o sistema dispara os alertas).
**Valor:** o usuário é avisado antes e depois de estourar o limite de uma categoria ou de uma meta de gasto.
**Requisitos funcionais:** RF37, RF38.

### Pré-condições

- A base local está disponível (RN06).

#### Condições específicas por operação

- **Avaliação de consumo:** existe uma categoria com limite definido (UC06), própria ou padrão (RN13, RN14), ou uma meta de gasto com valor alvo (RF12).
- **Cálculo de limite percentual:** o limite efetivo deve permitir o cálculo do consumo. A ausência de receitas é tratada na EX01.
- **Emissão de notificação:** são atendidas as condições da RN03, das preferências do aplicativo e da permissão de notificações do aparelho (UC14).

### Pós-condições

- **Avaliação concluída:** o consumo é calculado e as condições de emissão dos alertas são verificadas conforme a RN03.
- **Alerta emitido:** a notificação é apresentada e sua emissão é registrada no período.
- **Alerta não emitido:** quando não forem atendidas as condições de emissão, nenhuma nova notificação é apresentada.
- **Categoria sem limite:** nenhum alerta de limite é emitido para a categoria (FA01).
- **Limite efetivo igual a zero:** o consumo não é calculado e o alerta não é avaliado (EX01).
- **Falha no cálculo:** o alerta não é avaliado (EX02).
- **Falha na emissão:** a emissão não é registrada, permitindo nova tentativa, sem corromper lançamentos ou saldo (EX03).

### Fluxo principal

1. O usuário registra, edita ou exclui uma despesa ou uma categoria (UC02, UC06), altera um limite ou muda a renda do mês. Quando houver edição ou exclusão de categoria, aplica-se a regra de funcionamento FA09.
2. O sistema identifica as categorias com limite definido e as metas de gasto que devem ser avaliadas. Aplica as regras de funcionamento FA01 e FA02 para determinar os dados considerados no cálculo. Caso identifique acesso a dados de outro usuário, segue a EX04.
3. O sistema calcula o consumo do limite de cada categoria com limite e de cada meta de gasto (gasto acumulado do mês ÷ limite efetivo, RN14), conforme o UC09, para as categorias, e o UC12, para as metas de gasto. Quando houver limite percentual, aplica a regra de funcionamento FA03. O cálculo utiliza os dados locais, inclusive quando não houver conexão (FA08). Caso o limite efetivo seja igual a zero, segue a EX01. Em caso de falha no cálculo, segue a EX02.
4. O sistema verifica as condições de emissão dos alertas (RN03):
   - consumo igual ou maior que 80% do limite da categoria ou do valor alvo da meta: alerta de aproximação (RF37). Consumo de exatamente 100% caracteriza limite atingido e conta como aproximação;
   - consumo maior que 100% do limite da categoria ou do valor alvo da meta: alerta de ultrapassagem (RF38).

   O sistema considera a regra de nova travessia (FA04) e a regra de salto direto de abaixo de 80% para acima de 100% (FA05). Caso não exista um novo alerta a emitir, segue o FA11.
5. O sistema verifica se o tipo "limite" está ativado nas preferências (RF58) e se a permissão de notificações do aparelho está concedida. Caso o tipo esteja desativado, segue o FA06. Caso a permissão esteja negada, segue o FA10.
6. O sistema apresenta a notificação com apenas os valores envolvidos (gasto, limite e categoria ou meta, identificando qual dos dois), sem termos de julgamento, e registra a emissão no período. Em caso de falha na emissão, segue a EX03.
7. O usuário recebe o alerta. Os indicadores de consumo permanecem disponíveis no aplicativo independentemente das condições de emissão das notificações (UC09, UC14). A avaliação é concluída.

### Fluxos alternativos

#### FA06 - Alertas desativados em RF58

**Origem:** passo 5 do fluxo principal.

**Condição:** o tipo de notificação "limite" está desativado nas preferências do aplicativo.

1. O sistema identifica que o usuário desativou as notificações de limite.
2. O sistema não emite a notificação.
3. O sistema mantém o consumo calculado e os indicadores disponíveis no aplicativo (UC09).
4. O usuário pode consultar os indicadores de consumo normalmente.

**Continuidade:** a avaliação é concluída sem emissão de notificação. As demais avaliações seguem as condições vigentes no momento de sua execução.

#### FA10 - Permissão de notificações do aparelho negada

**Origem:** passo 5 do fluxo principal.

**Condição:** o tipo "limite" está ativado, mas a permissão de notificações do aparelho está negada.

1. O sistema identifica a ausência da permissão necessária.
2. O sistema não emite a notificação pelo sistema operacional.
3. O sistema não registra a notificação como emitida.
4. O sistema mantém o consumo calculado e os indicadores disponíveis no aplicativo (UC09, UC14).
5. O usuário pode consultar os indicadores de consumo normalmente.

**Continuidade:** a avaliação é concluída sem emissão de notificação. As avaliações posteriores respeitam as preferências e permissões vigentes.

#### FA11 - Avaliação sem novo alerta

**Origem:** passo 4 do fluxo principal.

**Condição:** o consumo não atende aos critérios de emissão de um novo alerta ou o alerta correspondente já foi emitido no período (RN03, FA04).

1. O sistema verifica as condições de emissão e o histórico de alertas do período.
2. O sistema identifica que não há um novo alerta a emitir.
3. O sistema mantém os indicadores de consumo disponíveis no aplicativo (UC09).
4. O usuário pode consultar os indicadores normalmente.

**Continuidade:** a avaliação é concluída sem emissão de nova notificação.

### Exceções

#### EX01 - Limite efetivo igual a zero

**Origem:** passo 3 do fluxo principal.

**Condição:** o limite efetivo é igual a zero, como no caso de um limite percentual em mês sem receitas.

1. O sistema identifica que o limite efetivo não permite o cálculo do consumo.
2. O sistema interrompe o cálculo do consumo referente ao limite afetado.
3. O sistema não avalia a emissão de alertas para esse limite.

**Resultado:** o consumo do limite afetado não é calculado, o indicador do UC09 informa "Limite indisponível" e nenhum alerta correspondente é emitido (RN14, [D31](decisoes.md#d31)).

**Continuidade:** a avaliação do limite afetado é encerrada. Quando uma receita for registrada no mês, o consumo é recalculado e os alertas são avaliados a partir do passo 3 do fluxo principal.

#### EX02 - Falha no cálculo do consumo

**Origem:** passo 3 do fluxo principal.

**Condição:** ocorre uma falha durante o cálculo do consumo.

1. O sistema identifica a falha no cálculo.
2. O sistema interrompe a avaliação do consumo afetado, conforme o tratamento previsto na EX02 do UC09.
3. O sistema não avalia a emissão do alerta correspondente.

**Resultado:** nenhum alerta é emitido com base em um cálculo que não foi concluído corretamente.

**Continuidade:** a avaliação afetada é encerrada. Uma nova tentativa segue as condições de recálculo do UC09.

#### EX03 - Falha ao emitir o alerta

**Origem:** passo 6 do fluxo principal.

**Condição:** ocorre uma falha durante a emissão da notificação.

1. O sistema identifica a falha na emissão.
2. O sistema preserva os lançamentos e o saldo, sem corromper os dados financeiros.
3. O sistema não registra o alerta como emitido, permitindo uma nova tentativa.

**Resultado:** a emissão não é concluída e os dados financeiros permanecem íntegros.

**Continuidade:** a tentativa de emissão afetada é encerrada. Em uma nova avaliação, o sistema verifica novamente as condições de emissão previstas nos passos 4 e 5 do fluxo principal.

#### EX04 - Acesso a dados de outro usuário

**Origem:** passo 2 do fluxo principal.

**Condição:** os dados identificados para avaliação não pertencem ao usuário.

1. O sistema identifica que o acesso não é autorizado.
2. O sistema nega o acesso aos dados (RNF03).
3. O sistema interrompe a avaliação dos dados não autorizados.

**Resultado:** nenhum dado de outro usuário é disponibilizado ou utilizado na avaliação.

**Continuidade:** a avaliação dos dados não autorizados é encerrada.

### Regras de funcionamento aplicáveis aos fluxos

As condições abaixo representam regras de cálculo, emissão de alertas ou funcionamento do sistema, e não sequências alternativas de interação. Os identificadores originais são preservados para manter a rastreabilidade.

- **FA01 - Categoria sem limite (reclassificado como regra de funcionamento):** o sistema não emite alertas de limite para categorias sem limite definido (RN14). Aplica-se ao passo 2 do fluxo principal.
- **FA02 - Despesas "Sem categoria" (reclassificado como regra de funcionamento):** despesas sem categoria ficam fora do cálculo de limites por categoria (RN13). Aplica-se aos passos 2 e 3 do fluxo principal.
- **FA03 - Limite percentual (reclassificado como regra de funcionamento):** o limite efetivo corresponde ao percentual definido sobre a renda do mês (RN14). Aplica-se ao passo 3 do fluxo principal.
- **FA04 - Nova travessia no período (reclassificado como regra de funcionamento):** um novo alerta é emitido a cada nova travessia de limiar no mês: a aproximação, quando o consumo passa de abaixo de 80% para 80% ou mais; a ultrapassagem, quando passa de até 100% para acima de 100%. A permanência na faixa não gera novo alerta, e o retorno da ultrapassagem para a faixa de 80% a 100% não gera aproximação (RN03, [D31](decisoes.md#d31), [R10](atas/posts/r10.md)). Aplica-se ao passo 4 do fluxo principal e ao FA11.
- **Alerta registrado e ainda não apresentado:** antes da apresentação, o sistema revalida o consumo atual e descarta o alerta se o consumo não estiver mais na faixa correspondente (RN03). Aplica-se aos passos 5 e 6 do fluxo principal, ao FA10 e à EX03.
- **Alteração de despesa, receita ou limite:** a alteração que provoque uma nova travessia de limiar gera o alerta correspondente, conforme a RN03. Aplica-se aos passos 1 a 4 do fluxo principal.
- **FA05 - Salto direto de abaixo de 80% para acima de 100% (reclassificado como regra de funcionamento):** quando atendidas as condições de emissão, o sistema emite apenas o alerta de ultrapassagem (RN03). Aplica-se aos passos 4, 5 e 6 do fluxo principal.
- **FA07 - Novo período (reclassificado como regra de funcionamento):** o consumo é recalculado para o novo período e os alertas voltam a poder ser emitidos conforme a RN03. A avaliação segue as regras de cálculo e emissão do fluxo principal.
- **FA08 - Offline (reclassificado como regra de funcionamento):** o cálculo do consumo e os alertas funcionam com os dados locais, independentemente da conexão (RN06). Aplica-se ao cálculo e à avaliação dos alertas.
- **Despesas previstas:** as despesas com data posterior à data atual entram no consumo do mês da sua data e podem gerar alertas antes de serem realizadas (RN12, [D32](decisoes.md#d32)). Aplica-se aos passos 3 e 4 do fluxo principal.
- **FA09 - Categoria editada ou excluída (reclassificado como regra de funcionamento):** os alertas são recalculados na mesma operação de edição ou exclusão da categoria (RN13, RN14). Quando a categoria é excluída, seus alertas deixam de existir e as despesas passam a "Sem categoria", ficando fora do cálculo de limites por categoria (RN13). Aplica-se aos passos 1, 2 e 3 do fluxo principal, em conjunto com o UC06.

### Alertas de categorias excluidas

A exclusao de uma categoria propria remove os registros
de alertas de limite associados a ela, inclusive os de
periodos anteriores, conforme a RN13.

Alertas pendentes de apresentacao devem ser invalidados.
Nenhum novo alerta pode ser emitido para a categoria
excluida.

Notificacoes ja entregues ao dispositivo nao podem ser
consideradas retroativamente desfeitas.

Os alertas de outras categorias e os acompanhamentos
independentes nao devem ser removidos indiscriminadamente.

Se a exclusao afetar uma meta de gasto vinculada, o
tratamento dessa dependencia deve ser definido e validado
em conjunto com o UC12 e a D33.

Falhas durante o recalculo local obrigatorio seguem
a EX04 do UC06. Falhas posteriores de notificacao ou
sincronizacao nao equivalem a falha da transacao local.

Detalhamento proposto na issue #105.

### Requisitos e regras associados

- **Funcionais:** RF37, RF38. Relacionados: RF39 (UC09), RF19 (UC06), RF12 e RF36 (UC12), RF15, RF58, RF34.

**Situação da implementação:** o aplicativo emite os alertas de limite para as categorias. Os alertas das metas de gasto ainda não são emitidos ([D31](decisoes.md#d31)).
- **Não funcionais específicos:** RNF07, RNF08, RNF29, RNF38.
- **Regras de negócio:** RN03, RN06, RN07, RN13, RN14.

---



## UC06 - Gerenciar categorias

- **Ator principal:** Usuário.
- **Valor:** organizar os gastos em categorias, próprias ou padrão, e definir os limites que alimentam os indicadores e os alertas.
- **Requisitos funcionais:** RF19, RF65, RF66, RF67.

### Delimitação e objetivos do ator

**Objetivo geral:** Organizar despesas por categorias.

As operacoes abaixo possuem objetivos especificos e podem ser escolhidas separadamente, respeitando suas pre-condicoes.

| Objetivo especifico do ator | Fluxo | Condicao de entrada | Resultado esperado |
|---|---|---|---|
| Consultar categoria | A | Categoria disponivel | Categoria e lancamentos apresentados |
| Criar categoria | B | Nome e dados validos | Categoria propria registrada |
| Editar categoria | C | Categoria existente e operacao permitida | Dados permitidos atualizados |
| Excluir categoria | D | Categoria propria e confirmacao | Categoria excluida conforme as regras de integridade |

**Justificativa do agrupamento:** O agrupamento representa o ciclo de vida das categorias, preservando as restricoes das categorias padrao.

Esta delimitacao complementa os fluxos e as pre e pos-condicoes existentes, que permanecem como especificacao detalhada das operacoes.

### Pré-condições

- A base local está disponível (RN06).
- As categorias padrão existem: Casa, Alimentação, Mobilidade, Estudos, Saúde, Lazer e Reserva financeira (RN13).

#### Condições específicas por operação

- **Consultar (A):** exige a seleção de uma categoria existente, mas não exige despesas vinculadas (FA02).
- **Criar (B):** não exige a existência de categorias próprias anteriores.
- **Editar (C):** exige a seleção de uma categoria existente. Nas categorias padrão, somente o limite pode ser definido, alterado ou removido (RN13, RN14).
- **Excluir (D):** exige a seleção de uma categoria própria. As categorias padrão não podem ser excluídas (RN13).

### Pós-condições

- **Condições de sincronização:** a gravação local independe de conta, sessão ou conexão. O envio remoto segue a RN06, o RF62 e o UC16. Somente registros elegíveis do UID autorizado integram a fila de envio. Sem sessão válida, sem conexão ou com envio automático pausado, as alterações elegíveis permanecem pendentes. Dados da base sem conta não são enviados sem adoção autorizada.

- **Consulta (A):** nenhum dado financeiro é alterado. O sistema apresenta as despesas vinculadas à categoria ou informa que não existem registros (FA02).
- **Criação (B):** a nova categoria própria e seu limite, quando informado, ficam gravados na base local.
- **Edição (C):** as alterações permitidas ficam gravadas localmente. Os indicadores e alertas afetados são recalculados, quando aplicável (RN14, FA04).
- **Exclusão (D):** a categoria deixa de aparecer na lista, seu histórico de limites, indicadores e alertas é removido e as despesas vinculadas são mantidas como "Sem categoria". O marcador de exclusão é preservado para sincronização (RN07, RN13).
- **Operação offline:** as alterações são preservadas localmente e seguem as condições de sincronização do UC16 (RN06, RF62).
- **Cancelamento:** nenhuma alteração correspondente à operação cancelada é realizada (FA05).
- **Falha na validação, gravação local ou recálculo:** nenhuma alteração parcial permanece na categoria, nas despesas, nos indicadores ou nos alertas afetados (EX01, EX03, EX04, EX07).
- **Falha na sincronização:** a operação concluída localmente é preservada e o registro permanece pendente de sincronização (EX05).

### Fluxo principal

1. O usuário acessa a lista de categorias.
2. O sistema exibe as categorias padrão e próprias, identificando as padrão, mostrando o limite de gasto de cada uma, quando definido, e a quantidade de lançamentos vinculados (RF65). Em caso de falha na leitura, segue a EX10.
3. O usuário pode concluir a consulta da lista ou escolher uma operação: **abrir uma categoria** (A), **criar** (B), **editar** (C) ou **excluir uma categoria própria** (D).
4. Caso o usuário escolha uma operação, o sistema inicia o fluxo correspondente.

#### A - Abrir categoria (RF65)

1. O usuário aciona o atalho "Ver despesas" de uma categoria para ver os lançamentos classificados nela. Caso a categoria esteja indisponível, segue a EX06. Caso pertença a outro usuário, segue a EX09.
2. O sistema exibe a consulta de despesas já filtrada por essa categoria (UC02, fluxo B). Caso não existam despesas vinculadas, segue o FA02. As falhas na consulta de despesas são tratadas conforme as exceções do UC02.
3. O usuário consulta os registros apresentados, concluindo a operação de consulta sem alterar os dados financeiros.

#### B - Criar categoria própria (RF19)

1. O usuário aciona "Nova categoria" e informa o nome e, opcionalmente, um limite de gasto (valor em R$ ou percentual da renda mensal, RN14).
2. O sistema valida o nome (único por usuário, sem diferenciar maiúsculas e minúsculas, com 1 a 30 caracteres, RN13) e, se informado, o limite: em R$, conforme a RN09; em percentual, de 1% a 100%, com até duas casas decimais (RN14). Caso o nome seja duplicado, segue a EX01; caso o nome seja inválido, segue a EX07; caso o limite seja inválido, segue a EX03. Após a validação, o sistema persiste a categoria na base local e confirma a criação. Em caso de falha na gravação, segue a EX04.
3. O sistema encaminha a categoria para sincronização conforme as condições do UC16 (RN06, RF62). Caso existam registros elegíveis, e-mail confirmado e sessão válida e envio automático habilitado, mas não haja conexão, segue o FA01. Em caso de falha na sincronização, segue a EX05. Os conflitos são tratados conforme a regra de funcionamento EX08 e o UC16.
4. O sistema atualiza a lista de categorias, apresentando a nova categoria. A operação de criação é concluída.

#### C - Editar categoria (RF66)

1. O usuário seleciona uma categoria e altera o limite; em categoria própria, também pode alterar o nome. Em categoria padrão, o nome não pode ser alterado; o limite pode ser definido, alterado ou removido (RN13, RN14). Caso a categoria esteja indisponível, segue a EX06. Caso pertença a outro usuário, segue a EX09. Caso seja solicitada uma alteração não permitida em categoria padrão, segue a EX02. Caso o usuário desista da edição, segue o FA05.
2. O sistema valida o nome, se alterado (único por usuário, sem diferenciar maiúsculas e minúsculas, com 1 a 30 caracteres, RN13), e o limite, nas mesmas condições do passo B2. Caso o nome seja duplicado, segue a EX01; caso o nome seja inválido, segue a EX07; caso o limite seja inválido, segue a EX03. Após a validação, o sistema persiste a alteração. Em caso de falha na gravação, segue a EX04.
3. O sistema recalcula, na mesma operação, os indicadores de consumo e os alertas de limite afetados (RN14, UC05 e UC09), quando aplicável, conforme a regra de funcionamento FA04. Em caso de falha no recálculo, segue a EX04.
4. O sistema encaminha a alteração para sincronização conforme as condições do UC16 (RN06, RF62). Caso existam registros elegíveis, e-mail confirmado e sessão válida e envio automático habilitado, mas não haja conexão, segue o FA01. Em caso de falha na sincronização, segue a EX05. Os conflitos são tratados conforme a regra de funcionamento EX08 e o UC16.
5. O sistema confirma a edição local após a conclusão bem-sucedida da gravação e dos recálculos aplicáveis e atualiza a lista de categorias. A operação é concluída.

#### D - Excluir categoria própria (RF67)

1. O usuário seleciona uma categoria própria e aciona "Excluir". Caso a categoria esteja indisponível, segue a EX06. Caso pertença a outro usuário, segue a EX09. Caso seja solicitada a exclusão de uma categoria padrão, segue a EX02.
2. O sistema solicita confirmação explícita (RN11), identifica a categoria e informa as consequências sobre todos os períodos, limites, indicadores e alertas, conforme a mensagem proposta na política de exclusão e a RN13.
3. O usuário confirma a exclusão. Caso não confirme, segue o FA05.
4. O sistema exclui a categoria com todo o seu histórico (limite, indicadores e alertas), preservando o marcador de exclusão para sincronização (RN07). As despesas associadas não são excluídas e passam a constar como "Sem categoria", conforme a regra de funcionamento FA03. Em caso de falha na gravação, segue a EX04.
5. O sistema recalcula, na mesma operação, os indicadores e alertas dependentes (RN13, RN14, UC05 e UC09), quando aplicável, conforme a regra de funcionamento FA04. Em caso de falha no recálculo, segue a EX04.
6. O sistema encaminha a exclusão para sincronização conforme as condições do UC16 (RN06, RF62). Caso existam registros elegíveis, e-mail confirmado e sessão válida e envio automático habilitado, mas não haja conexão, segue o FA01. Em caso de falha na sincronização, segue a EX05. Os conflitos são tratados conforme a regra de funcionamento EX08 e o UC16. Após a conclusão bem-sucedida da operação local, o sistema informa a exclusão, que é definitiva (RN11), e atualiza a lista de categorias. A operação é concluída.

### Fluxos alternativos

#### FA01 - Operação offline

**Origem:** B3, C4 ou D6.

**Condição:** a operação local foi concluída, existem registros elegíveis, e-mail confirmado e sessão válida e envio automático habilitado, mas não há conexão disponível.

1. O sistema preserva a operação realizada na base local (RN06).
2. O sistema mantém a alteração pendente de sincronização conforme as condições do UC16 (RF62).
3. O usuário continua utilizando o aplicativo sem depender da conexão.

**Continuidade:** B4, C5 ou conclusão do passo D6, sem aguardar o restabelecimento da conexão. O envio posterior segue as condições do UC16.

#### FA02 - Categoria sem lançamentos

**Origem:** A2.

**Condição:** a categoria selecionada não possui despesas vinculadas.

1. O sistema apresenta a categoria com zero lançamentos vinculados.
2. O sistema exibe a consulta filtrada com a mensagem "Nenhum registro".
3. O usuário consulta o estado apresentado.

**Continuidade:** a consulta é concluída sem alteração dos dados financeiros. O usuário pode retornar à lista de categorias e escolher outra operação no passo 3 do fluxo principal.

#### FA05 - Cancelamento de edição ou exclusão de categoria

**Origem:** C1 ou D3.

**Condição:** o usuário desiste da edição ou não confirma a exclusão.

1. O usuário cancela a operação.
2. O sistema descarta as alterações ainda não gravadas ou interrompe a exclusão antes de sua realização.
3. O sistema preserva a categoria, as despesas vinculadas, os limites, os indicadores e os alertas existentes.
4. O sistema apresenta novamente a lista de categorias.

**Continuidade:** passo 3 do fluxo principal. A operação cancelada é encerrada sem alteração dos dados.

### Exceções

#### EX01 - Nome de categoria duplicado

**Origem:** B2 ou C2.

**Condição:** já existe uma categoria do usuário com o nome informado, sem diferenciar maiúsculas e minúsculas (RN13).

1. O sistema interrompe a gravação.
2. O sistema informa: "Já existe uma categoria com este nome."
3. O sistema preserva os dados digitados para permitir a correção.

**Resultado:** nenhuma categoria é criada ou alterada.

**Continuidade:** B1 ou C1, com os dados preservados.

#### EX02 - Operação não permitida em categoria padrão

**Origem:** C1 ou D1.

**Condição:** é solicitada a alteração do nome ou a exclusão de uma categoria padrão por um meio que contorne as restrições da interface.

1. O sistema identifica que a categoria é padrão.
2. O sistema rejeita a operação não permitida (RN13, RF66, RF67).
3. O sistema informa: "Categorias padrão não podem ser renomeadas nem excluídas."

**Resultado:** a categoria padrão permanece inalterada pela operação rejeitada. Seu limite pode ser definido, alterado ou removido conforme a RN13 e a RN14.

**Continuidade:** passo 2 do fluxo principal.

#### EX03 - Limite inválido

**Origem:** B2 ou C2.

**Condição:** o limite informado não atende às regras de validação da RN09 ou da RN14.

1. O sistema interrompe a gravação.
2. O sistema identifica o motivo da rejeição e apresenta a mensagem correspondente (RNF14).
3. O sistema preserva os dados digitados para permitir a correção.

**Mensagens:**

- "O limite deve ser maior que zero, com no máximo duas casas decimais."
- "O valor máximo permitido é R$ 999.999.999,99."
- "O percentual deve ser de 1% a 100%."

**Resultado:** nenhuma categoria ou limite é gravado ou alterado pela operação rejeitada.

**Continuidade:** B1 ou C1, com os dados preservados.

#### EX04 - Falha na gravação ou no recálculo

**Origem:** B2, C2, C3, D4 ou D5.

**Condição:** ocorre uma falha durante a gravação local ou o recálculo dos indicadores e alertas afetados.

1. O sistema interrompe a operação.
2. O sistema garante que nenhuma alteração parcial permaneça na categoria, nas despesas, nos indicadores ou nos alertas afetados (RN11, RNF05).
3. O sistema não confirma a operação.
4. O sistema informa: "Não foi possível salvar. Nenhuma alteração foi feita. Tente novamente."

**Resultado:** os dados anteriores à operação são preservados.

**Continuidade:** B1 ou C1, com os dados do formulário preservados. No fluxo D, retorna ao passo 2 do fluxo principal.

#### EX05 - Falha na sincronização

**Origem:** B3, C4 ou D6.

**Condição:** a operação foi concluída localmente, mas ocorre uma falha na sincronização.

1. O sistema interrompe a tentativa de sincronização afetada.
2. O sistema preserva a operação concluída na base local.
3. O sistema mantém o registro pendente de sincronização.
4. O sistema realiza nova tentativa conforme as condições do UC16.

**Resultado:** a operação local permanece válida, embora a sincronização não tenha sido concluída.

**Continuidade:** B4, C5 ou conclusão do passo D6, sem aguardar a conclusão da sincronização.

#### EX06 - Categoria inexistente ou já excluída

**Origem:** A1, C1 ou D1.

**Condição:** a categoria selecionada não está mais disponível.

1. O sistema interrompe a operação solicitada.
2. O sistema informa: "Esta categoria não está mais disponível."
3. O sistema atualiza a lista de categorias.

**Resultado:** a operação solicitada não é realizada.

**Continuidade:** passo 2 do fluxo principal.

#### EX07 - Nome de categoria inválido

**Origem:** B2 ou C2.

**Condição:** o nome informado não atende às condições da RN13.

1. O sistema interrompe a gravação.
2. O sistema apresenta a mensagem correspondente ao motivo da rejeição.
3. O sistema preserva os dados digitados para permitir a correção.

**Mensagens:**

- Nome não informado: "Informe o nome da categoria."
- Nome com mais de 30 caracteres: "O nome da categoria deve ter até 30 caracteres."

**Resultado:** nenhuma categoria é criada ou alterada.

**Continuidade:** B1 ou C1, com os dados preservados.

#### EX09 - Acesso a dados de outro usuário

**Origem:** A1, C1 ou D1.

**Condição:** a categoria selecionada não pertence ao usuário.

1. O sistema nega o acesso à categoria (RNF03).
2. O sistema informa: "Você não tem acesso a esta categoria."
3. O sistema retorna à lista de categorias.

**Resultado:** nenhum dado de outro usuário é disponibilizado ou alterado pela operação solicitada.

**Continuidade:** passo 2 do fluxo principal.

#### EX10 - Falha na leitura local

**Origem:** passo 2 do fluxo principal.

**Condição:** ocorre uma falha durante a leitura das categorias na base local.

1. O sistema interrompe o carregamento dos dados afetados.
2. O sistema informa: "Não foi possível carregar as categorias. Tente novamente."
3. O sistema oferece a ação "Tentar novamente".

**Resultado:** a consulta não é concluída, sem alteração dos dados existentes.

**Continuidade:** passo 1 do fluxo principal, caso o usuário solicite uma nova tentativa. Caso contrário, a consulta permanece interrompida.

### Regras de funcionamento aplicáveis aos fluxos

- **EX08 - Conflito de sincronização (reclassificado como regra de funcionamento):** o sistema resolve alterações conflitantes conforme a RN07 e o UC16. Em caso de edição contra exclusão, a exclusão prevalece. Após a sincronização, a lista de categorias reflete o resultado da resolução. Aplica-se a B3, C4 e D6, sem impedir a conclusão da operação local.

As condições abaixo representam regras de funcionamento do sistema, e não sequências alternativas de interação. Os identificadores originais são preservados para manter a rastreabilidade.

- **FA03 - Exclusão de categoria com lançamentos (reclassificado como regra de funcionamento):** as despesas vinculadas à categoria excluída continuam registradas e passam a aparecer como "Sem categoria", ficando fora do cálculo dos limites por categoria (RN13). Aplica-se aos passos D4 e D5.
- **FA04 - Categoria sem limite (reclassificado como regra de funcionamento):** a edição ou exclusão de categoria sem limite não gera recálculo de indicadores nem de alertas quando não houver limites afetados. A definição de um novo limite ou a remoção de um limite existente segue as regras de recálculo da RN14, do UC05 e do UC09. Aplica-se aos passos C3 e D5.
- **Restrições das categorias padrão:** as ações de renomear e excluir não são disponibilizadas para categorias padrão (RN13, RF66, RF67). O limite pode ser definido, alterado ou removido (RN13, RN14). Caso uma operação não permitida seja solicitada por outro meio, aplica-se a EX02.
- **Integridade da operação:** a edição ou exclusão da categoria e os recálculos aplicáveis são realizados na mesma operação, sem permitir alterações parciais em caso de falha (RN11, RNF05, EX04).

### Politica proposta para exclusao de categorias

A politica abaixo detalha a RN13 e o fluxo D,
em resposta a issue #105.

**Estado:** proposta documental pendente de validacao
com a cliente e de verificacao integral no aplicativo.

#### Consequencias sobre os periodos financeiros

| Elemento | Consequencia da exclusao |
| --- | --- |
| Despesas anteriores | Permanecem registradas como Sem categoria |
| Despesas atuais e futuras | Permanecem registradas como Sem categoria |
| Valores e datas | Permanecem inalterados |
| Total mensal de despesas | Permanece inalterado |
| Saldo financeiro | Permanece inalterado |
| Limites da categoria | Removidos |
| Indicadores da categoria | Deixam de ser apresentados em todos os periodos |
| Alertas associados | Registros removidos e pendencias invalidadas |
| Outras categorias | Preservadas |
| Marcador de exclusao | Preservado conforme RN07 |

A consulta de meses anteriores utiliza a classificacao
atual dos lancamentos. Portanto, a exclusao altera
a distribuicao historica por categoria, mas nao
os valores financeiros dos periodos.

#### Confirmacao antes da exclusao

No passo D2, apresentar o nome da categoria e informar
explicitamente as consequencias da operacao.

Mensagem proposta:

> Excluir esta categoria?
>
> Todas as despesas vinculadas, inclusive as de meses
> anteriores, passarao a aparecer como Sem categoria.
> Os valores das despesas e seu saldo serao preservados.
> O historico de limites, indicadores e alertas desta
> categoria sera perdido.
> Esta acao nao podera ser desfeita.

Acoes: Cancelar e Excluir categoria.

O cancelamento preserva integralmente os dados,
conforme o FA05.

#### Integridade e tratamento de falhas

Os passos D4 e D5 devem constituir uma unica operacao
logica local, com garantia de atomicidade.

A operacao deve contemplar:

1. Validacao da categoria, do proprietario e das dependencias.
2. Remocao da associacao das despesas em todos os periodos.
3. Remocao dos limites e registros de alertas afetados.
4. Registro do marcador de exclusao e das pendencias
   de sincronizacao elegiveis.
5. Recalculo ou invalidacao consistente dos indicadores
   dependentes.
6. Confirmacao somente apos a conclusao local consistente.

As gravacoes dependentes devem integrar uma transacao
local atomica. Os calculos obrigatorios devem ser
validados antes da confirmacao dessa transacao.

Se ocorrer falha antes da confirmacao local, executar
rollback e preservar o estado anterior, conforme EX04.

Indicadores derivados nao devem apresentar resultados
parciais ou desatualizados como se fossem validos.

Se ocorrer falha de apresentacao apos a confirmacao
local, informar a indisponibilidade e permitir atualizar
a consulta, sem afirmar que a exclusao foi desfeita.

O envio remoto ocorre apos a conclusao local.
Uma falha de sincronizacao segue EX05 e UC16,
sem desfazer a exclusao local.

A garantia local nao implica atomicidade distribuida
entre SQLite, Firestore e notificacoes do dispositivo.

#### Criterios de aceitacao da exclusao de categorias

| ID | Cenario | Resultado esperado |
| --- | --- | --- |
| CA105-01 | Excluir categoria com despesas antigas | Despesas preservadas como Sem categoria |
| CA105-02 | Excluir categoria com despesas atuais e futuras | Despesas preservadas em seus periodos |
| CA105-03 | Comparar totais antes e depois | Totais e saldo permanecem iguais |
| CA105-04 | Consultar periodo anterior | Categoria excluida nao aparece nos indicadores |
| CA105-05 | Excluir categoria com limite e alertas | Limite e registros associados removidos |
| CA105-06 | Cancelar confirmacao | Nenhuma alteracao realizada |
| CA105-07 | Tentar excluir categoria padrao | Operacao rejeitada |
| CA105-08 | Simular falha durante a atualizacao das despesas | Rollback integral das gravacoes locais |
| CA105-09 | Simular falha no recalculo obrigatorio | Nenhuma confirmacao ou alteracao parcial |
| CA105-10 | Excluir sem internet | Operacao local concluida; envio elegivel pendente |
| CA105-11 | Simular falha no envio remoto | Exclusao local preservada |
| CA105-12 | Receber edicao remota de categoria excluida | Exclusao prevalece conforme RN07 |

Os criterios acima constituem especificacao para testes,
nao resultados de testes executados.

#### Validacao pendente

Confirmar com as partes interessadas:

- A reclassificacao retroativa das despesas.
- A perda do historico de limites e alertas.
- A alteracao das consultas historicas por categoria.
- A clareza da mensagem de confirmacao.
- O tratamento de metas de gasto vinculadas.

Verificar a implementacao da atomicidade local com
injecao de falhas, incluindo os recalculos obrigatorios.

Evidencia de acompanhamento:
https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/105

### Requisitos e regras associados

- **Funcionais:** RF19, RF65, RF66, RF67. Relacionados: RF15, RF16, RF37, RF38, RF39, RF59, RF62.
- **Não funcionais específicos:** RNF03, RNF04, RNF05, RNF14, RNF35, RNF36.
- **Regras de negócio:** RN06, RN07, RN09, RN11, RN13, RN14.

---



## UC07 - Consultar evolução mensal

- **Ator principal:** Usuário.
- **Valor:** dar uma visão rápida de como os meses se comparam, em receitas e despesas.
- **Requisitos funcionais:** RF68.

### Pré-condições

- A base local está disponível (RN06).
- O usuário abriu o aplicativo.
- A consulta não exige a existência de receitas ou despesas registradas (FA01, FA02).

### Pós-condições

- **Consulta:** o sistema apresenta o gráfico de receitas e despesas do mês selecionado e dos cinco meses anteriores, sem alterar os dados financeiros (RN12, RF68).
- **Mês sem receitas ou despesas:** a barra correspondente apresenta valor igual a zero (FA01).
- **Ausência de lançamentos:** o sistema apresenta o estado vazio com atalho para o tutorial (FA02).
- **Consulta offline:** o gráfico é calculado a partir dos dados locais (FA03).
- **Alteração do período:** o mês selecionado permanece alinhado ao resumo financeiro (UC03), e a janela do gráfico é atualizada quando necessário (FA05, FA07).
- **Recálculo:** o gráfico é atualizado ao reabrir ou retornar à tela após alterações nos lançamentos (FA06).
- **Falha na leitura ou no cálculo:** o sistema informa a falha e oferece nova tentativa, sem alterar os dados financeiros (EX01).

### Fluxo principal

1. O usuário acessa a evolução mensal, na tela do resumo financeiro (UC03).
2. O sistema identifica o mês selecionado no resumo financeiro, considerando o mês corrente como padrão (RN12).
3. O sistema calcula, a partir dos lançamentos da base local, o total de receitas e o total de despesas de cada mês do gráfico (RF68). Aplica as regras de funcionamento FA01, FA03 e FA04, quando pertinentes. Em caso de falha na leitura ou no cálculo, segue a EX01.
4. O sistema apresenta o gráfico de barras de evolução mensal, com o total de receitas e o total de despesas de cada mês (RF68), limitado a 6 meses (RN12): o mês selecionado e os 5 anteriores. As barras de receita e despesa seguem a paleta (RNF38). Caso não existam lançamentos no período apresentado, segue o FA02.
5. O usuário consulta o gráfico e compara os valores de receitas e despesas dos meses apresentados, concluindo o objetivo do caso de uso. Caso deseje selecionar outro mês, segue o FA07.

### Fluxos alternativos

#### FA02 - Sem nenhum lançamento

**Origem:** passo 4 do fluxo principal ou passo 4 do FA07.

**Condição:** não existem lançamentos financeiros no período apresentado pelo gráfico.

1. O sistema apresenta o estado vazio e disponibiliza um atalho para o tutorial (RF55).
2. O usuário consulta o estado apresentado.
3. Caso deseje acessar o tutorial, o usuário aciona o atalho e o sistema inicia o UC15.

**Continuidade:** caso não acesse o tutorial, o usuário pode concluir a consulta ou selecionar outro mês pelo seletor, seguindo o FA07. Caso acesse o tutorial, a interação prossegue conforme o UC15.

#### FA05 - Seleção de mês fora da janela do gráfico

**Origem:** passo 2 do FA07.

**Condição:** o usuário seleciona, pelo seletor, um mês que não está entre os seis meses exibidos no gráfico.

1. O sistema identifica que o mês escolhido está fora da janela atual do gráfico.
2. O sistema desloca a janela do gráfico para terminar no mês selecionado, incluindo os cinco meses anteriores (RN12).
3. O sistema mantém o mês selecionado alinhado ao resumo financeiro (UC03).

**Continuidade:** passo 3 do FA07, para calcular os valores da nova janela do gráfico.

#### FA07 - Consultar outro mês

**Origem:** passo 5 do fluxo principal ou FA02.

**Condição:** o usuário deseja consultar um mês diferente daquele selecionado.

1. O usuário seleciona outro mês pelo seletor ou toca em uma barra do gráfico.
2. O sistema atualiza o mês selecionado, mantendo-o alinhado ao mês do resumo financeiro (UC03). Caso o mês esteja fora da janela do gráfico, segue o FA05.
3. O sistema recalcula os totais de receitas e despesas dos meses do gráfico, aplicando as regras de funcionamento FA01, FA03 e FA04, quando pertinentes. Em caso de falha na leitura ou no cálculo, segue a EX01.
4. O sistema apresenta o gráfico atualizado, respeitando o limite de seis meses (RN12, RF68). Caso não existam lançamentos no período apresentado, segue o FA02.
5. O usuário consulta as informações atualizadas.

**Continuidade:** a consulta é concluída quando o usuário obtém as informações desejadas. Caso selecione outro mês, o FA07 é executado novamente.

### Exceções

#### EX01 - Falha na leitura ou no cálculo

**Origem:** passo 3 do fluxo principal ou passo 3 do FA07.

**Condição:** ocorre uma falha durante a leitura dos lançamentos ou o cálculo dos totais utilizados no gráfico.

1. O sistema interrompe o carregamento dos valores afetados.
2. O sistema informa: "Não foi possível carregar a evolução mensal. Tente novamente."
3. O sistema oferece a ação "Tentar novamente".

**Resultado:** a consulta não é concluída e os dados financeiros existentes permanecem inalterados.

**Continuidade:** caso o usuário solicite uma nova tentativa, retorna ao passo 2 do fluxo principal ou ao passo 3 do FA07, conforme a origem da falha. Caso contrário, a consulta permanece interrompida.

### Regras de funcionamento aplicáveis aos fluxos

As condições abaixo representam regras de cálculo, apresentação ou funcionamento do sistema, e não sequências alternativas de interação. Os identificadores originais são preservados para manter a rastreabilidade.

- **FA01 - Mês sem receitas ou sem despesas (reclassificado como regra de funcionamento):** quando não existem receitas ou despesas em determinado mês, a barra correspondente apresenta valor igual a zero. Aplica-se aos passos 3 e 4 do fluxo principal e aos passos 3 e 4 do FA07.
- **FA03 - Consulta offline (reclassificado como regra de funcionamento):** a ausência de conexão não impede a consulta da evolução mensal. O sistema calcula os valores a partir dos lançamentos da base local (RN06). Aplica-se ao passo 3 do fluxo principal e ao passo 3 do FA07.
- **FA04 - Mês futuro (reclassificado como regra de funcionamento):** o sistema inclui os lançamentos de data futura no mês correspondente à data registrada (RN12). Aplica-se ao cálculo dos totais apresentados no gráfico.
- **FA06 - Lançamento alterado ou excluído (reclassificado como regra de funcionamento):** após alterações ou exclusões de lançamentos, o sistema recalcula o gráfico ao reabrir ou retornar à tela (UC01, UC02). Aplica-se aos cálculos realizados no fluxo principal e no FA07.
- **Alinhamento do período:** o mês selecionado na evolução mensal permanece alinhado ao mês selecionado no resumo financeiro (UC03).
- **Limite de apresentação:** o gráfico apresenta até seis meses, conforme a RN12 e o RF68. Quando o usuário seleciona um mês fora da janela apresentada, aplica-se o FA05.

### Requisitos e regras associados

- **Funcionais:** RF68. Relacionados: RF07, RF15, RF11 (UC03), RF55.
- **Não funcionais específicos:** RNF07, RNF08, RNF20, RNF34, RNF38.
- **Regras de negócio:** RN06, RN07, RN12.

---



## UC08 - Gerenciar saldo inicial

- **Ator principal:** Usuário.
- **Valor:** definir o ponto de partida do saldo anterior e do saldo acumulado (RN16).
- **Requisitos funcionais:** RF35 (definição do saldo inicial).

### Pré-condições

- A base local está disponível (RN06).
- O usuário abriu a área de configurações financeiras.
- O acesso à configuração não exige a existência de um saldo inicial previamente registrado.

#### Condições específicas por operação

- **Consultar:** não exige a existência de saldo inicial.
- **Registrar:** não exige um registro anterior de saldo inicial.
- **Alterar:** existe um saldo inicial previamente registrado.
- **Concluir o registro ou a alteração:** o valor e o mês de referência atendem às condições da RN16. O valor pode ser negativo (FA01).

### Pós-condições

- **Condições de sincronização:** a gravação local independe de conta, sessão ou conexão. O envio remoto segue a RN06, o RF62 e o UC16. Somente registros elegíveis do UID autorizado integram a fila de envio. Sem sessão válida, sem conexão ou com envio automático pausado, as alterações elegíveis permanecem pendentes. Dados da base sem conta não são enviados sem adoção autorizada.

- **Consulta:** o sistema apresenta o saldo inicial atual, quando existente, sem alterar os dados financeiros.
- **Registro:** o valor e o mês de referência ficam gravados na base local, e o saldo anterior e o saldo acumulado dos meses a partir do mês de referência são recalculados conforme a RN16.
- **Alteração:** o registro anterior é substituído, e o saldo anterior e o saldo acumulado são recalculados a partir do mais antigo entre o mês de referência anterior e o novo (FA02, RN16).
- **Resultado do mês e alertas:** o registro ou a alteração não modifica o resultado de nenhum mês, o indicador da RN17 nem os alertas de saldo negativo já emitidos (RN15, RN18).
- **Operação offline:** o saldo inicial é preservado localmente e segue as condições aplicáveis de sincronização do UC16 (FA03, RN06).
- **Falha na validação:** o valor ou o mês de referência é rejeitado, e o motivo é informado ao usuário (EX01).
- **Falha na gravação ou no recálculo:** a operação não é confirmada e nenhum saldo permanece parcialmente atualizado (EX02, RNF05).

### Fluxo principal

1. O usuário acessa "Saldo inicial".
2. O sistema apresenta o saldo inicial atual e o mês de referência, quando houver registro anterior. Caso não exista saldo inicial registrado, segue o FA04.
3. O usuário pode concluir a consulta sem alterar os dados ou escolher registrar ou alterar o saldo inicial. Caso exista um registro anterior e o usuário deseje alterá-lo, segue o FA02.
4. O usuário informa o valor e o mês de referência. O valor pode ser negativo, conforme a regra de funcionamento FA01 (RN16).
5. O sistema valida o valor e o mês de referência (RN16). Caso algum dado seja inválido, segue a EX01.
6. O sistema persiste o saldo inicial localmente e recalcula, na mesma operação, os saldos afetados conforme a RN16. Em caso de falha na gravação ou no recálculo, segue a EX02.
7. O sistema confirma o registro ou a alteração somente após a conclusão bem-sucedida da gravação local e dos recálculos aplicáveis (RNF05).
8. O sistema encaminha o registro para sincronização conforme as condições do UC16 (RN06, RF62). Caso existam registros elegíveis, e-mail confirmado e sessão válida e envio automático habilitado, mas não haja conexão, segue o FA03. As falhas de sincronização são tratadas conforme o UC16, preservando a operação concluída localmente.
9. O sistema apresenta o saldo inicial registrado e seu mês de referência. A operação é concluída.

### Fluxos alternativos

#### FA02 - Alteração do saldo inicial

**Origem:** passo 3 do fluxo principal.

**Condição:** existe um saldo inicial previamente registrado e o usuário deseja alterá-lo.

1. O usuário escolhe alterar o saldo inicial existente.
2. O sistema disponibiliza os dados do registro atual para alteração.
3. O usuário informa o novo valor, o novo mês de referência ou ambos.
4. O sistema encaminha os dados informados para validação.

**Continuidade:** passo 5 do fluxo principal. Após a validação, o registro anterior é substituído no passo 6 e os saldos afetados são recalculados conforme a RN16. Caso a validação ou a gravação falhe, aplicam-se as EX01 ou EX02, respectivamente.

#### FA03 - Operação offline

**Origem:** passo 8 do fluxo principal.

**Condição:** o registro ou a alteração foi concluído localmente, existem registros elegíveis, e-mail confirmado e sessão válida e envio automático habilitado, mas não há conexão disponível.

1. O sistema preserva o saldo inicial e o mês de referência gravados na base local (RN06).
2. O sistema mantém o registro pendente de sincronização, conforme as condições do UC16 (RF62).
3. O usuário continua utilizando o saldo inicial registrado localmente, sem depender da conexão.

**Continuidade:** passo 9 do fluxo principal. O envio posterior segue as condições do UC16.

#### FA04 - Ausência de saldo inicial

**Origem:** passo 2 do fluxo principal.

**Condição:** não existe saldo inicial previamente registrado.

1. O sistema apresenta a configuração sem um saldo inicial registrado.
2. O sistema disponibiliza a opção de informar o valor e o mês de referência.
3. O usuário pode concluir a consulta sem registrar um saldo inicial ou escolher realizar o registro.

**Continuidade:** caso o usuário escolha registrar o saldo inicial, retorna ao passo 4 do fluxo principal. Caso contrário, a consulta é concluída sem alteração dos dados financeiros.

### Exceções

#### EX01 - Valor ou mês de referência inválido

**Origem:** passo 5 do fluxo principal, inclusive quando acionado pelo FA02.

**Condição:** o valor ou o mês de referência informado não atende às condições da RN16.

1. O sistema identifica o dado inválido.
2. O sistema rejeita a operação antes da gravação.
3. O sistema informa ao usuário o motivo da rejeição (RNF14).
4. O sistema permite a correção dos dados informados.

**Resultado:** nenhum saldo inicial é criado ou alterado pela operação rejeitada. Os saldos anteriormente calculados permanecem inalterados.

**Continuidade:** passo 4 do fluxo principal, para correção e nova validação dos dados.

#### EX02 - Falha ao salvar o saldo inicial

**Origem:** passo 6 do fluxo principal.

**Condição:** ocorre uma falha durante a gravação do saldo inicial ou o recálculo dos saldos afetados.

1. O sistema interrompe a operação.
2. O sistema garante que nenhuma alteração parcial permaneça no saldo inicial ou nos saldos afetados (RNF05).
3. O sistema não confirma o registro ou a alteração.
4. O sistema informa a falha ao usuário e permite nova tentativa.

**Resultado:** os dados anteriores à operação são preservados e nenhum saldo permanece parcialmente atualizado.

**Continuidade:** passo 4 do fluxo principal, caso o usuário deseje realizar uma nova tentativa. Caso contrário, a operação é encerrada sem confirmação.

### Regras de funcionamento aplicáveis aos fluxos

As condições abaixo representam regras de validação, persistência e cálculo, e não sequências alternativas de interação.

- **FA01 - Saldo inicial negativo (reclassificado como regra de funcionamento):** o sistema aceita valores negativos para o saldo inicial, conforme a RN16. Um valor negativo, por si só, não caracteriza erro de validação. Aplica-se aos passos 4 e 5 do fluxo principal e à alteração prevista no FA02.
- **Substituição do registro anterior:** quando o usuário altera o saldo inicial, o registro anterior é substituído, e o saldo anterior e o saldo acumulado são recalculados a partir do mais antigo entre o mês de referência anterior e o novo, conforme a RN16. Aplica-se ao FA02 e ao passo 6 do fluxo principal.
- **Efeito restrito aos saldos:** o saldo inicial não altera o resultado de nenhum mês, o indicador da RN17 nem os alertas da RN18 ([D30](decisoes.md#d30)). Aplica-se ao passo 6 do fluxo principal e ao FA02.
- **Integridade da operação:** a gravação do saldo inicial e os recálculos aplicáveis devem ser concluídos sem alterações parciais. A confirmação ocorre somente após a conclusão bem-sucedida da operação local (RNF05, EX02).
- **Sincronização:** o registro local segue as condições de sincronização do UC16, sem impedir a utilização do saldo inicial quando não houver conexão (RN06, RN07, FA03).

### Requisitos e regras associados

- **Funcionais:** RF35. Relacionados: RF34 (UC04), RF11.
- **Não funcionais específicos:** RNF05, RNF14, RNF35.
- **Regras de negócio:** RN06, RN07, RN16.

---



## UC09 - Monitorar consumo por categoria

**Ator principal:** Usuário.
**Valor:** o usuário enxerga quanto já gastou do limite de cada categoria.

**Escopo:** o caso de uso trata do consumo dos limites de categoria (RF39). O progresso das metas de gasto é apresentado no UC12 (RF36), conforme a [D31](decisoes.md#d31).
**Requisitos funcionais:** RF39.

### Pré-condições

- A base local está disponível (RN06).
- A consulta não exige a existência de despesas ou de categorias com limites definidos (FA01, FA02).

#### Condições específicas por operação

- **Cálculo de consumo:** existe uma categoria com limite definido (UC06), própria ou padrão (RN13, RN14).
- **Cálculo de limite percentual:** o limite efetivo deve permitir o cálculo do consumo. A ausência de receitas é tratada na EX01.

### Pós-condições

- **Consulta:** o sistema apresenta os indicadores disponíveis para o período selecionado, sem alterar os lançamentos financeiros.
- **Cálculo concluído:** o consumo é calculado e o indicador correspondente é atualizado conforme a RN02.
- **Categoria sem limite:** nenhum indicador de consumo de limite é apresentado para a categoria (FA01).
- **Categoria sem despesas:** quando existe limite definido e o cálculo é possível, o indicador apresenta consumo zero (FA02).
- **Recálculo:** os indicadores são atualizados após alterações nos dados que afetam o consumo (FA05, FA06, FA08).
- **Alteração do período:** os indicadores apresentados correspondem ao período selecionado pelo usuário (FA09).
- **Limite efetivo igual a zero:** o consumo não é calculado, e o indicador informa "Limite indisponível" (EX01).
- **Falha no cálculo:** o sistema informa que o indicador não pôde ser atualizado (EX02).

### Fluxo principal

1. O usuário acessa o resumo financeiro ou a lista de categorias.
2. O sistema identifica o período selecionado e as categorias com limite definido. Aplica a regra de funcionamento FA01. Caso identifique acesso a dados de outro usuário, segue a EX03. Caso não existam limites a apresentar, segue o FA10.
3. O sistema calcula o gasto acumulado do mês de cada categoria com limite, utilizando os dados locais (RN06, FA07). Aplica as regras de funcionamento FA02 e FA03, quando pertinentes. Em caso de falha no cálculo, segue a EX02.
4. O sistema determina o **limite efetivo**: o valor em R$ ou o percentual aplicado sobre a renda mensal (RN14, FA04). Caso o limite efetivo seja igual a zero, segue a EX01. Em caso de falha no cálculo, segue a EX02.
5. O sistema calcula o consumo do limite (gasto ÷ limite efetivo). Em caso de falha no cálculo, segue a EX02.
6. O sistema atualiza e apresenta, para cada categoria com limite, o percentual de consumo e o texto da faixa, com a cor correspondente da RN02 (RF39, RNF38). A compreensão do indicador não depende apenas da cor.
7. O usuário consulta os indicadores disponíveis no resumo financeiro ou na lista de categorias, concluindo o objetivo do caso de uso. Caso deseje consultar outro período, segue o FA09.

### Fluxos alternativos

#### FA09 - Consultar outro período

**Origem:** passo 7 do fluxo principal ou FA10.

**Condição:** o usuário deseja consultar os indicadores de consumo de outro período.

1. O usuário seleciona o período que deseja visualizar.
2. O sistema identifica o novo período selecionado.
3. O sistema inicia o recálculo dos indicadores de consumo, conforme a regra de funcionamento FA06 (RN14).

**Continuidade:** passo 2 do fluxo principal, considerando o novo período selecionado. Após a atualização dos indicadores, o usuário pode concluir a consulta ou selecionar outro período.

#### FA10 - Consulta sem limites definidos

**Origem:** passo 2 do fluxo principal.

**Condição:** não existem categorias com limites definidos a apresentar no período selecionado.

1. O sistema identifica a ausência de limites aplicáveis ao cálculo de consumo.
2. O sistema apresenta a área de consulta sem indicadores de consumo de limite, conforme a regra de funcionamento FA01.
3. O usuário consulta as informações disponíveis, sem necessidade de cadastrar um limite para concluir a interação.

**Continuidade:** o usuário pode concluir a consulta ou selecionar outro período, seguindo o FA09.

### Exceções

#### EX01 - Limite efetivo igual a zero

**Origem:** passo 4 do fluxo principal.

**Condição:** o limite efetivo é igual a zero, como no caso de um limite percentual em mês sem receitas.

1. O sistema identifica que o limite efetivo não permite o cálculo do consumo.
2. O sistema interrompe o cálculo do consumo referente ao limite afetado.
3. O sistema não realiza a divisão pelo limite efetivo igual a zero.

4. O sistema apresenta o indicador da categoria com o texto "Limite indisponível", sem percentual de consumo.

**Resultado:** o consumo do limite afetado não é calculado, e o indicador informa que o limite está indisponível (RN02, RN14, [D31](decisoes.md#d31)).

**Continuidade:** o cálculo afetado é encerrado. Quando uma receita for registrada no mês, o consumo é recalculado a partir do passo 2 do fluxo principal.

#### EX02 - Falha no cálculo

**Origem:** passos 3, 4 ou 5 do fluxo principal, inclusive durante os recálculos previstos nas regras de funcionamento FA05, FA06 e FA08.

**Condição:** ocorre uma falha durante o cálculo do gasto acumulado, do limite efetivo ou do consumo.

1. O sistema identifica a falha.
2. O sistema interrompe o cálculo do indicador afetado.
3. O sistema informa que o indicador não pôde ser atualizado.

**Resultado:** o indicador afetado não é atualizado com um cálculo inválido ou incompleto.

**Continuidade:** a avaliação afetada é encerrada. Em uma nova tentativa de consulta, retorna ao passo 2 do fluxo principal. Quando a falha ocorre durante uma operação de alteração de dados que exige recálculo na mesma operação, são aplicadas as garantias de falha do caso de uso de origem (UC01, UC02, UC06 ou UC12, conforme aplicável).

#### EX03 - Acesso a dados de outro usuário

**Origem:** passo 2 do fluxo principal.

**Condição:** os dados identificados para consulta ou cálculo não pertencem ao usuário.

1. O sistema identifica que o acesso não é autorizado.
2. O sistema nega o acesso aos dados (RNF03).
3. O sistema interrompe a consulta ou o cálculo dos dados não autorizados.

**Resultado:** nenhum dado de outro usuário é disponibilizado ou utilizado no cálculo dos indicadores.

**Continuidade:** a consulta ou o cálculo dos dados não autorizados é encerrado.

### Regras de funcionamento aplicáveis aos fluxos

As condições abaixo representam regras de cálculo, apresentação ou funcionamento do sistema, e não sequências alternativas de interação. Os identificadores originais são preservados para manter a rastreabilidade.

- **FA01 - Categoria sem limite (reclassificado como regra de funcionamento):** o sistema não exibe indicador de consumo de limite para categorias sem limite definido (RN14). Aplica-se aos passos 2 e 6 do fluxo principal e ao FA10.
- **FA02 - Categoria sem despesas (reclassificado como regra de funcionamento):** quando existe limite definido e o cálculo é possível, a ausência de despesas resulta em consumo zero, apresentado com o texto e o indicador verde da RN02. Aplica-se aos passos 3, 5 e 6 do fluxo principal.
- **FA03 - Despesas "Sem categoria" (reclassificado como regra de funcionamento):** despesas sem categoria ficam fora do cálculo de limites por categoria (RN13). Aplica-se ao passo 3 do fluxo principal.
- **FA04 - Limite percentual (reclassificado como regra de funcionamento):** o limite efetivo corresponde ao percentual definido sobre a renda do mês (RN14). Aplica-se ao passo 4 do fluxo principal.
- **FA05 - Exclusão ou edição reduz o consumo (reclassificado como regra de funcionamento):** após a edição ou exclusão de lançamentos que reduzam o consumo, o sistema atualiza o indicador correspondente (RN07). O recálculo segue as regras dos passos 2 a 6 do fluxo principal.
- **FA06 - Novo período (reclassificado como regra de funcionamento):** o consumo é recalculado para o novo período selecionado (RN14). Aplica-se ao FA09 e aos cálculos do fluxo principal.
- **FA07 - Offline (reclassificado como regra de funcionamento):** o cálculo dos indicadores funciona com os dados da base local, independentemente da conexão (RN06). Aplica-se aos passos 2 a 6 do fluxo principal.
- **Despesas previstas:** as despesas com data posterior à data atual entram no gasto acumulado do mês da sua data (RN12, [D32](decisoes.md#d32)). Aplica-se ao passo 3 do fluxo principal.
- **FA08 - Categoria editada ou excluída (reclassificado como regra de funcionamento):** os indicadores afetados são recalculados na mesma operação de edição ou exclusão da categoria (RN13, RN14). Quando a categoria é excluída, seu limite e indicador deixam de existir, e as despesas vinculadas passam a "Sem categoria", ficando fora do cálculo de limites por categoria (RN13). Aplica-se aos recálculos realizados em conjunto com o UC06.
- **Atualização dos indicadores:** o registro, a edição ou a exclusão de despesas ou categorias, a alteração de limites e as mudanças na renda do mês acionam os recálculos aplicáveis (UC01, UC02, UC06). O sistema utiliza as regras de cálculo e apresentação dos passos 2 a 6 do fluxo principal, respeitando as garantias da operação de origem.

### Consulta historica apos exclusao de categoria

A consulta de qualquer periodo utiliza as associacoes
atuais das despesas, conforme RN13 e UC06.

A categoria excluida nao apresenta limite ou indicador
em meses anteriores, atuais ou futuros.

As despesas reclassificadas como Sem categoria continuam
nos totais financeiros, mas ficam fora do calculo de
consumo dos limites por categoria.

A exclusao deve invalidar os indicadores derivados
afetados, sem alterar os valores dos lancamentos.

Falhas no recalculo obrigatorio durante a exclusao
seguem a EX04 do UC06. Falhas em consultas posteriores
seguem a EX02 deste caso de uso.

Detalhamento proposto na issue #105, pendente de
validacao e verificacao tecnica.

### Requisitos e regras associados

- **Funcionais:** RF39. Relacionados: RF19 (UC06), RF12, RF15, RF34, RF37 e RF38 (UC05).
- **Não funcionais específicos:** RNF07, RNF08, RNF29, RNF38. A exigência de não depender apenas da cor segue a mesma linha do RNF33, mesmo que a tela não conste na lista de telas principais dele.
- **Regras de negócio:** RN02, RN06, RN07, RN13, RN14.

---



## UC10 - Autenticar usuário

- **Ator principal:** Usuário.
- **Classificação:** condicional. O uso financeiro individual funciona sem conta, internet ou Firebase (D20, RF61); a conta serve para sincronizar e restaurar os dados.
- **Valor:** proteger os dados do usuário em uma conta própria, para que ele possa sincronizar o que registrou e recuperar os dados em outro aparelho.
- **Requisitos funcionais:** RF01, RF02, RF06, RF31.

### Delimitação e objetivos do ator

**Objetivo geral:** Gerenciar o acesso a uma conta opcional.

As operacoes abaixo possuem objetivos especificos e podem ser escolhidas separadamente, respeitando suas pre-condicoes.

| Objetivo especifico do ator | Fluxo | Condicao de entrada | Resultado esperado |
|---|---|---|---|
| Cadastrar conta | A | Dados validos e conexao | Conta criada, sujeita a confirmacao do e-mail |
| Entrar na conta | B | Credenciais validas, e-mail confirmado e conexao | Sessao autenticada |
| Recuperar senha | C | Conta existente e conexao | Senha redefinida apos validacao |
| Encerrar sessao | D | Sessao ativa | Sessao encerrada e sincronizacao suspensa |
| Confirmar e-mail | E | Conta cadastrada, ligacao valida e conexao | E-mail confirmado e continuidade conforme fluxo E |

**Justificativa do agrupamento:** As operacoes possuem objetivos independentes e poderiam ser especificadas como casos de uso separados. O agrupamento foi mantido por representar o ciclo de acesso a conta opcional, com entradas, condicoes e resultados distintos. O cadastro nao equivale a autenticacao concluida, e recuperar senha nao exige sessao ativa.

Esta delimitacao complementa os fluxos e as pre e pos-condicoes existentes, que permanecem como especificacao detalhada das operacoes.

### Pré-condições

- O usuário escolheu usar conta e sincronização. O uso financeiro local não depende de uma conta (RN06).

#### Condições específicas por operação

- **Cadastrar (A):** exige conexão com a internet para criar a conta e o perfil.
- **Entrar (B):** exige uma conta cadastrada, e-mail confirmado, credenciais válidas e conexão com a internet para iniciar a sessão.
- **Recuperar senha (C):** exige conexão com a internet para solicitar e concluir a redefinição.
- **Encerrar sessão (D):** exige uma sessão ativa, mas não exige conexão com a internet (FA04).
- **Confirmar e-mail (E):** exige conexão com a internet para verificar a confirmação.

### Pós-condições

- **Cadastro (A):** a conta e o perfil estão criados e a ligação de confirmação foi enviada ao e-mail. A ativação depende da confirmação (E).
- **Confirmação de e-mail (E):** o e-mail está confirmado, a sessão está iniciada e a escolha do usuário sobre o envio dos dados locais é respeitada.
- **Entrada (B):** a sessão está iniciada e a sincronização é retomada conforme as condições aplicáveis (RNF02, RF62).
- **Recuperação de senha (C):** a nova senha está gravada e protegida (RNF01), e a ligação temporária deixa de valer.
- **Encerramento de sessão (D):** a sessão está invalidada, a sincronização está suspensa e os dados locais continuam disponíveis (RN06).
- **Recusa do envio dos dados locais:** os dados existentes permanecem no aparelho (FA01).
- **Restauração dos dados:** em aparelho novo ou reinstalado, os dados da conta são restaurados conforme as condições aplicáveis (FA02).
- **Cancelamento:** a operação cancelada antes de sua efetivação não cria nem altera dados da conta (FA05).
- **Falha na criação da conta ou do perfil:** a conta e o perfil são desfeitos; se o desfazimento falhar, a conta permanece sem confirmação e pode ser retomada por uma nova tentativa com as mesmas credenciais (EX07, RN23).
- **Falha na autenticação:** nenhuma nova sessão é iniciada (EX04, EX05, EX11, EX14).
- **Falha na sincronização inicial:** a conta e a sessão válidas são preservadas, e os registros não enviados permanecem pendentes (EX08).
- **Falha no encerramento da sessão:** a sessão permanece ativa e o sistema informa a falha (EX09).

### Fluxo principal

1. O usuário acessa a área "Conta".
2. O sistema identifica o estado da sessão e apresenta as opções disponíveis: sem sessão, **criar conta** (A), **entrar** (B) e **recuperar senha** (C); com sessão, **encerrar sessão** (D), conforme a regra de funcionamento FA06.
3. O usuário escolhe uma das operações disponíveis ou encerra a interação sem realizar alterações.
4. Caso escolha uma operação, o sistema inicia o fluxo correspondente. A confirmação de e-mail (E) é acionada após o cadastro ou quando o usuário tenta entrar em uma conta cujo e-mail ainda não foi confirmado (EX11).

#### A - Cadastrar usuário (RF01)

1. O usuário aciona "Criar conta".
2. O sistema informa a finalidade do tratamento dos dados pessoais (RNF32) e apresenta o formulário com e-mail e senha. O cadastro não pede CPF (RN23).
3. O usuário preenche os campos e solicita a criação. Caso desista antes da efetivação do cadastro, segue o FA05.
4. O sistema valida no aparelho, antes de enviar (RNF04): e-mail e senha preenchidos, e-mail em formato válido, senha conforme a política da RN23 e e-mail ainda não utilizado em outra conta. Caso os dados sejam inválidos, segue a EX01. Caso o e-mail já esteja em uso, segue a EX02.
5. O sistema cria a conta, com a senha protegida (RNF01), e registra o perfil. O cadastro só é concluído se as duas etapas e o envio da ligação de confirmação forem concluídos; o servidor valida os dados de novo nas Firebase Security Rules (RNF04). Caso não haja conexão, segue a EX03. Caso o e-mail já esteja em uso, segue a EX02. Em caso de falha na criação da conta ou do perfil, segue a EX07. Caso os dados sejam recusados pelas Security Rules, segue a EX10.
6. O sistema envia a ligação de confirmação para o e-mail informado e informa: "Enviamos uma ligação de confirmação para <e-mail>. Confirme o e-mail para ativar a conta. A ligação tem prazo de validade." A sessão só é iniciada depois da confirmação (RN23).
7. O usuário pode prosseguir para o fluxo E ou realizar posteriormente a confirmação do e-mail. Caso não receba a ligação, segue o FA07.

#### B - Autenticar (RF02)

1. O usuário informa e-mail e senha e aciona "Entrar". Caso desista antes de iniciar a sessão, segue o FA05.
2. O sistema valida o preenchimento dos campos (RNF04). Caso existam campos obrigatórios não preenchidos, segue a EX12.
3. O sistema verifica as credenciais no serviço de autenticação (RNF02) e se o e-mail da conta está confirmado. Caso não haja conexão, segue a EX05. Caso as credenciais sejam rejeitadas, segue a EX04. Caso o e-mail ainda não esteja confirmado, segue a EX11. Caso a conta tenha uma solicitação de exclusão recebida e ainda não concluída, segue a EX14.
4. O sistema inicia a sessão e retoma a sincronização, enviando as alterações pendentes conforme as condições do UC16 (RF62). Caso seja um aparelho novo ou reinstalado, segue o FA02. Em caso de falha na sincronização inicial, segue a EX08.
5. O sistema leva o usuário à tela inicial. A operação de autenticação é concluída.

#### C - Recuperar senha (RF31)

1. O usuário aciona "Esqueci minha senha" e informa o e-mail da conta. Caso desista antes de solicitar a recuperação, segue o FA05.
2. O sistema envia a ligação temporária de uso único, com prazo de validade definido pelo serviço de autenticação, para o e-mail informado e informa que, se existir uma conta com esse e-mail, a ligação foi enviada e tem prazo de validade (RN23). Caso não haja conexão, segue a EX03.
3. O usuário abre a ligação e informa a nova senha. Caso a ligação esteja inválida, segue a EX06. Caso desista antes da efetivação da redefinição, segue o FA05.
4. O sistema valida a nova senha conforme a política de senha (fluxo A, passo 4), grava a nova senha protegida (RNF01) e invalida a ligação. Caso a senha não atenda à política, segue a EX13. Caso não haja conexão, segue a EX03.
5. O sistema confirma a redefinição e leva o usuário à tela de entrada (fluxo B). A recuperação da senha é concluída.

#### D - Encerrar sessão (RF06)

1. O usuário aciona "Sair".
2. O sistema verifica se existem alterações pendentes de sincronização. Caso existam, segue o FA03. O sistema invalida a sessão ativa e suspende a sincronização (RNF02), independentemente da disponibilidade de conexão, conforme a regra de funcionamento FA04. Em caso de falha ao invalidar a sessão, segue a EX09.
3. O sistema mantém os dados locais acessíveis (RN06) e informa que a sessão foi encerrada. A operação é concluída.

#### E - Confirmar e-mail (RF01)

1. O usuário abre a ligação de confirmação recebida no e-mail e volta ao aplicativo. Caso a ligação esteja inválida, segue a EX06. Caso não tenha recebido a ligação, segue o FA07.
2. O usuário aciona "Já confirmei".
3. O sistema verifica a confirmação no serviço de autenticação (RNF02). Caso não haja conexão, segue a EX03. Caso o e-mail ainda não esteja confirmado, segue a EX11.
4. O sistema confirma o cadastro e inicia a sessão.
5. O sistema pergunta se o usuário quer enviar os dados que já estão no aparelho. Caso o usuário recuse o envio, segue o FA01.
6. Caso o usuário aceite, o sistema adota os registros locais autorizados na base do UID autenticado, preserva a origem, marca os registros elegíveis como pendentes e inicia a sincronização conforme as condições do UC16 (RF62, RNF26, RNF36). Em caso de falha na sincronização inicial, segue a EX08.
7. O sistema mantém a sessão iniciada, respeita a escolha do usuário sobre o envio dos dados locais e permite a continuidade do uso do aplicativo. A operação de confirmação é concluída.

### Fluxos alternativos

#### FA01 - Dados do aparelho não enviados

**Origem:** E5.

**Condição:** o usuário não deseja enviar os dados existentes no aparelho para a conta.

1. O usuário recusa o envio dos dados locais.
2. O sistema respeita a escolha, não adota nem envia os registros anteriores e mantém o envio automático pausado.
3. O sistema mantém os dados existentes no aparelho e preserva a sessão iniciada.

**Continuidade:** E7.

**Regra de funcionamento (RN06):** os novos registros pertencem à base do UID autenticado e ficam pendentes enquanto o envio automático estiver pausado. O envio manual da conta não implica autorização para importar os dados anteriores ao cadastro.

#### FA02 - Aparelho novo ou reinstalado

**Origem:** B4.

**Condição:** o usuário inicia uma sessão válida em um aparelho novo ou em uma instalação nova do aplicativo.

1. O sistema identifica a necessidade de restaurar os dados da conta.
2. O sistema solicita os dados vinculados à conta no Cloud Firestore (RNF40, RF61).
3. O sistema restaura os dados conforme as condições e regras de sincronização do UC16.
4. Caso ocorra uma falha na sincronização ou restauração inicial, segue a EX08 e o tratamento aplicável do UC16.

**Continuidade:** B5, preservando a sessão válida.

#### FA03 - Alterações pendentes ao sair

**Origem:** D2, antes da invalidação da sessão.

**Condição:** existem alterações pendentes de sincronização quando o usuário solicita o encerramento da sessão.

1. O sistema informa que existem alterações pendentes de sincronização (RF62).
2. O sistema oferece a possibilidade de sincronizar antes de encerrar a sessão.
3. Caso o usuário escolha sincronizar e haja condições para o envio, o sistema inicia a sincronização conforme o UC16.
4. Caso não haja conexão ou o usuário escolha sair sem aguardar o envio, o sistema permite o encerramento da sessão, preservando os dados locais.
5. Caso a tentativa de sincronização não seja concluída, o sistema mantém os registros pendentes conforme o UC16.

**Continuidade:** D2, a partir da invalidação da sessão e da suspensão da sincronização, sem repetir a verificação inicial de pendências.

#### FA05 - Cancelamento

**Origem:** A3, B1, C1 ou C3.

**Condição:** o usuário desiste do cadastro, da entrada ou da recuperação da senha antes da efetivação da operação correspondente.

1. O usuário cancela a interação em andamento.
2. O sistema interrompe a operação ainda não efetivada.
3. O sistema preserva os dados existentes, sem criar uma conta, iniciar uma nova sessão ou alterar a senha em decorrência da operação cancelada.
4. O sistema retorna à área "Conta".

**Continuidade:** passo 2 do fluxo principal. A operação cancelada é encerrada.

#### FA07 - Reenvio da confirmação

**Origem:** A7, E1, EX06 ou EX11.

**Condição:** o usuário não recebeu a ligação de confirmação, a ligação anterior está inválida ou o e-mail ainda não foi confirmado.

1. O usuário aciona "Reenviar".
2. O sistema solicita o envio de uma nova ligação de confirmação para o e-mail da conta.
3. Caso não haja conexão, segue a EX03.
4. O sistema envia a nova ligação de confirmação.
5. O usuário pode abrir a nova ligação e realizar a confirmação.

**Continuidade:** E1, quando o usuário abrir a nova ligação.

### Exceções

#### EX01 - Dados do cadastro inválidos

**Origem:** A4.

**Condição:** os dados informados não atendem às condições de preenchimento, formato ou política de senha.

1. O sistema interrompe o cadastro antes da criação da conta.
2. O sistema apresenta o motivo ao lado de cada campo inválido (RNF04, RNF14).
3. O sistema preserva os dados digitados, exceto a senha.

**Mensagens:**

- E-mail não informado: "Informe o e-mail."
- E-mail em formato inválido: "Informe um e-mail válido."
- Senha não informada: "Informe a senha."
- Senha fora da política: "A senha deve ter no mínimo 8 caracteres, com letra maiúscula, letra minúscula e um caractere especial."

**Resultado:** nenhuma conta é criada.

**Continuidade:** A3, para correção dos dados.

#### EX02 - E-mail já utilizado

**Origem:** A4 ou A5.

**Condição:** o e-mail informado já está associado a outra conta.

1. O sistema rejeita a criação da conta.
2. O sistema informa: "Este e-mail já está em uso."

**Resultado:** nenhuma nova conta é criada com o e-mail informado.

**Continuidade:** A3.

#### EX03 - Sem conexão no cadastro, na confirmação ou na recuperação

**Origem:** A5, E3, C2, C4 ou passo 3 do FA07.

**Condição:** não existe conexão com a internet para executar a operação solicitada.

1. O sistema identifica a ausência de conexão.
2. O sistema interrompe a etapa que depende da internet.
3. O sistema informa: "Sem conexão. Conecte-se à internet para continuar." (RN06).
4. O sistema preserva os dados informados, exceto a senha.

**Resultado:** a etapa que depende da conexão não é concluída. As etapas anteriormente concluídas não são desfeitas pela ausência de conexão.

**Continuidade:** passo 2 do fluxo principal, permitindo nova tentativa quando houver conexão.

#### EX04 - Credenciais rejeitadas

**Origem:** B3.

**Condição:** as credenciais informadas são rejeitadas pelo serviço de autenticação.

1. O sistema interrompe a tentativa de autenticação.
2. O sistema informa: "E-mail ou senha incorretos. Confira e tente novamente."
3. O sistema não revela a senha nem indica qual das credenciais está incorreta (RF02, RNF14).
4. O sistema preserva o e-mail informado.

**Resultado:** nenhuma nova sessão é iniciada.

**Continuidade:** B1.

#### EX05 - Sem conexão na entrada

**Origem:** B3.

**Condição:** não existe conexão para verificar as credenciais no serviço de autenticação.

1. O sistema interrompe a tentativa de entrada.
2. O sistema informa: "Sem conexão. Conecte-se à internet para entrar."
3. O sistema mantém o uso financeiro local disponível (RN06).

**Resultado:** nenhuma nova sessão é iniciada.

**Continuidade:** passo 2 do fluxo principal.

#### EX06 - Ligação temporária inválida

**Origem:** C3 ou E1.

**Condição:** a ligação temporária enviada ao e-mail expirou ou, no caso da redefinição de senha, já foi usada (RN23).

1. O sistema rejeita a utilização da ligação inválida.
2. O sistema informa: "Esta ligação expirou ou já foi usada. Solicite uma nova."
3. O sistema permite que o usuário solicite uma nova ligação.

**Resultado:** a ligação inválida não permite concluir a redefinição da senha ou a confirmação do e-mail.

**Continuidade:** C1, no caso de recuperação da senha, ou FA07, no caso de confirmação do e-mail.

#### EX07 - Falha ao criar a conta ou o perfil

**Origem:** A5.

**Condição:** ocorre uma falha durante a criação da conta ou do perfil.

1. O sistema interrompe o cadastro.
2. O sistema desfaz a conta e o perfil já criados nessa tentativa (RN23).
3. Caso o desfazimento também falhe, a conta permanece sem confirmação e sem sessão; uma nova tentativa de cadastro com o mesmo e-mail e a mesma senha retoma essa conta, sem criar outra.
4. O sistema informa: "Não foi possível criar a conta. Nenhuma alteração foi feita. Tente novamente."
5. O sistema preserva os dados digitados, exceto a senha.

**Resultado:** o cadastro não é concluído, nenhuma sessão é iniciada e não surge uma segunda conta para o mesmo e-mail.

**Continuidade:** A3.

#### EX08 - Falha na sincronização inicial

**Origem:** E6, B4 ou passo 4 do FA02.

**Condição:** ocorre uma falha na sincronização inicial após o início de uma sessão válida.

1. O sistema identifica a falha na sincronização.
2. O sistema preserva a conta e a sessão válidas.
3. O sistema mantém os registros locais não enviados pendentes de sincronização (RF62, RNF26).
4. O sistema trata as falhas de envio ou restauração conforme o UC16.

**Resultado:** a autenticação permanece válida, embora a sincronização inicial não tenha sido concluída.

**Continuidade:** E7 ou B5, conforme a operação de origem. As tentativas posteriores de sincronização seguem o UC16.

#### EX09 - Falha ao invalidar a sessão

**Origem:** D2.

**Condição:** ocorre uma falha durante a invalidação da sessão ativa.

1. O sistema interrompe o encerramento da sessão.
2. O sistema mantém a sessão ativa.
3. O sistema informa: "Não foi possível sair. Tente novamente."

**Resultado:** a sessão não é encerrada.

**Continuidade:** D1.

#### EX10 - Dados recusados pelas Security Rules

**Origem:** A5.

**Condição:** o servidor rejeita os dados do cadastro durante a validação pelas Firebase Security Rules.

1. O sistema interrompe a criação da conta ou do perfil.
2. O sistema informa o motivo da rejeição conforme o RNF14.
3. O sistema aplica as garantias de integridade da EX07.
4. O sistema preserva os dados digitados, exceto a senha.

**Resultado:** o cadastro não é confirmado e nenhuma conta ou perfil permanece parcialmente criado.

**Continuidade:** A3.

#### EX11 - E-mail ainda não confirmado

**Origem:** B3 ou E3.

**Condição:** o serviço de autenticação informa que o e-mail da conta ainda não foi confirmado.

1. O sistema não inicia uma nova sessão.
2. O sistema informa: "Este e-mail ainda não foi confirmado. Abra a ligação enviada ao seu e-mail ou peça um reenvio."
3. O sistema apresenta a tela de confirmação e disponibiliza a opção "Reenviar".

**Resultado:** a conta permanece sem confirmação do e-mail e nenhuma nova sessão é iniciada.

**Continuidade:** E1 ou FA07, caso o usuário solicite o reenvio da ligação.

#### EX12 - Campos obrigatórios da entrada não preenchidos

**Origem:** B2.

**Condição:** o usuário não preencheu os campos obrigatórios de autenticação.

1. O sistema identifica os campos não preenchidos.
2. O sistema interrompe a tentativa antes do envio das credenciais.
3. O sistema informa o motivo da rejeição conforme o RNF04 e o RNF14.

**Resultado:** nenhuma nova sessão é iniciada.

**Continuidade:** B1, para preenchimento dos campos obrigatórios.

#### EX13 - Nova senha fora da política

**Origem:** C4.

**Condição:** a nova senha informada não atende à política de senha definida em A4.

1. O sistema rejeita a nova senha antes da gravação.
2. O sistema informa: "A senha deve ter no mínimo 8 caracteres, com letra maiúscula, letra minúscula e um caractere especial."
3. O sistema permite que o usuário informe uma nova senha.

**Resultado:** a senha anterior permanece inalterada e a redefinição não é concluída.

**Continuidade:** C3, desde que a ligação temporária continue válida. Caso contrário, segue a EX06.

#### EX14 - Conta com exclusão em andamento

**Origem:** B3.

**Condição:** a conta tem uma solicitação de exclusão recebida, em processamento ou atrasada (RN04, UC11).

1. O sistema não inicia a sessão.
2. O sistema informa: "Esta conta tem uma solicitação de exclusão em andamento e não pode mais ser usada."

**Resultado:** nenhuma sessão é iniciada, e as gravações do UID continuam bloqueadas ([D35](decisoes.md#d35)).

**Continuidade:** B1. Depois da conclusão da exclusão, a entrada com as mesmas credenciais é recusada pela EX04, e o e-mail pode ser usado em um novo cadastro (fluxo A).

### Regras de funcionamento aplicáveis aos fluxos

As condições abaixo representam regras de disponibilidade, autenticação e funcionamento do sistema, e não sequências alternativas de interação.

- **FA04 - Operação sem conexão (reclassificado como regra de funcionamento):** encerrar a sessão não exige conexão com a internet (RNF34). Os dados locais permanecem disponíveis (RN06). Aplica-se ao fluxo D e ao FA03.
- **FA06 - Conta já com sessão ativa (reclassificado como regra de funcionamento):** quando existe uma sessão ativa, as opções A, B e C não são oferecidas; apenas D. Aplica-se ao passo 2 do fluxo principal.
- **Política de senha:** a senha deve ter no mínimo 8 caracteres, com letra maiúscula, letra minúscula e ao menos um caractere especial, entendido como qualquer caractere que não seja letra nem número (RN23). Aplica-se aos passos A4 e C4.
- **Confirmação de e-mail:** a sessão somente pode ser iniciada após a confirmação do e-mail. Aplica-se aos passos A6, B3 e E3.
- **Validade das ligações temporárias:** as ligações de confirmação e de redefinição de senha têm prazo de validade definido pelo serviço de autenticação, e a de redefinição só pode ser usada uma vez. O aplicativo não informa uma duração (RN23, [D34](decisoes.md#d34)). Aplica-se aos passos A6, C2 e C3 e à EX06.
- **Dados locais:** ao recusar o envio dos dados do aparelho, eles permanecem na base sem conta; ao encerrar a sessão, a base da conta permanece no aparelho (RN06, RN23). Aplica-se ao FA01 e ao fluxo D.
- **Uso financeiro local:** o uso financeiro individual não depende de conta, internet ou Firebase (D20, RN06, RF61).
- **Sincronização:** as operações de envio e restauração seguem as condições aplicáveis do UC16. Uma falha de sincronização inicial não invalida uma conta ou sessão já válida (EX08).

### Pontos para validação

- **Mudança em relação à D12 ([D34](decisoes.md#d34)):** a D12 e a R07 registram que o cadastro não pede CPF nem e-mail, por recomendação de uma representante, com a objeção prevalecendo sobre a maioria. A proposta D34 mantém o uso sem cadastro e sem dados pessoais e passa a exigir e-mail e senha apenas na conta opcional. A substituição depende da validação da cliente e das representantes.
- **Política de senha e validade das ligações (RN23):** validar a política de senha, inclusive o conceito de caractere especial, e a substituição do prazo fixo de 5 minutos pelo prazo do serviço de autenticação.
- **Autenticação sem conexão (RF02):** o RNF34 não retira o RF02 da operação sem conexão, mas validar credenciais depende do serviço de autenticação. O texto assume que a primeira entrada exige conexão (EX05) e que uma sessão já iniciada continua válida no aparelho.
- **Recusa do envio de dados no cadastro (FA01):** os dados anteriores permanecem na base sem conta. Os novos registros elegíveis pertencem ao UID autenticado e ficam pendentes enquanto o envio automático estiver pausado, conforme a RN06. Regra alinhada à implementação existente, sujeita à validação da equipe e da cliente.
- **Tentativas de acesso:** não há regra para limitar tentativas de autenticação.

### Dependências planejadas (DoR)

- **Projeto Firebase (acessos e ambientes):** o desenvolvimento e os testes usam o Firebase Emulator Suite (RNF30); nenhuma tarefa depende do projeto de produção.
- **Sincronização (UC16, RF62, RN06):** o contrato é o estado de sincronização (sincronizado, pendente, sem conexão, erro). Os passos E6 e B4 usam um serviço de sincronização simulado; o envio real dos dados fica como **integração posterior**.
- **Modelo de dados dos registros (UC01 a UC06):** o contrato é o campo de estado de sincronização de cada registro, usado para marcar os dados do aparelho como pendentes (E6). Os testes usam registros de exemplo.
- **Envio dos e-mails de confirmação e de redefinição (RF01, RF31):** usa o envio do próprio Firebase Authentication; em desenvolvimento e testes, o Emulator Suite, sem enviar e-mails reais.
- **Validade das ligações:** a proposta [D34](decisoes.md#d34) adota o prazo definido pelo serviço de autenticação, sem prazo fixo no aplicativo.
- **Mudança em relação à D12:** registrada na proposta [D34](decisoes.md#d34). O texto do cadastro já usa e-mail e senha; a cliente pode pedir ajuste depois sem mudar o contrato.
- **Política de senha e confirmação do e-mail:** registradas na RN23; a validação fica em uma função única, fácil de ajustar se a cliente pedir mudança.
- **UC11:** consome a sessão deste caso de uso pelo contrato `SessionState`, aprovado no início do timebox.

### Requisitos e regras associados

- **Funcionais:** RF01, RF02, RF06, RF31. Relacionados: RF03 a RF05 (UC11), RF59, RF61, RF62.
- **Não funcionais específicos:** RNF01, RNF02, RNF04, RNF14, RNF19, RNF26, RNF30, RNF32, RNF33, RNF34, RNF36, RNF38, RNF40.
- **Regras de negócio:** RN06, RN23.

---



## UC11 - Gerenciar perfil

- **Ator principal:** Usuário.
- **Classificação:** visualizar e editar o perfil ou excluir uma conta exige sessão ativa (UC10). No modo sem conta, está disponível a limpeza dos dados locais (D20, D29).
- **Valor:** manter os dados da conta corretos e permitir que o usuário exerça o controle sobre os próprios dados pessoais, inclusive a exclusão.
- **Requisitos funcionais:** RF03, RF04, RF05.

### Delimitação e objetivos do ator

**Objetivo geral:** Consultar e administrar os dados do perfil e da conta.

As operacoes abaixo possuem objetivos especificos e podem ser escolhidas separadamente, respeitando suas pre-condicoes.

| Objetivo especifico do ator | Fluxo | Condicao de entrada | Resultado esperado |
|---|---|---|---|
| Consultar perfil | Principal | Dados locais disponiveis | Perfil apresentado sem alteracoes |
| Alterar senha | A | Sessao ativa e conexao | Senha atualizada independentemente do e-mail |
| Solicitar alteracao de e-mail | A | Sessao ativa, dados validos e conexao | Solicitacao de alteracao registrada |
| Confirmar novo e-mail | B | Ligacao valida e conexao | Novo e-mail efetivado |
| Excluir conta | C | Sessao ativa, conexao, confirmacao e reautenticacao | Pedido remoto registrado e limpeza conforme RN04 e D29 |
| Limpar dados sem conta | FA08 | Modo sem conta e confirmacao | Base local sem conta limpa, preservando bases vinculadas |

**Justificativa do agrupamento:** As operacoes poderiam ser separadas, especialmente a exclusao de conta, por seus efeitos irreversiveis. O agrupamento foi mantido como organizacao documental da area Perfil e Conta. A edicao de senha, a alteracao de e-mail, a exclusao remota e a limpeza local nao constituem uma unica transacao.

Esta delimitacao complementa os fluxos e as pre e pos-condicoes existentes, que permanecem como especificacao detalhada das operacoes.

### Pré-condições

- A base local está disponível (RN06).
- O acesso ao Perfil não exige necessariamente uma conta vinculada (D20, proposta D29).

#### Condições específicas por operação

- **Visualizar dados da conta:** exige sessão ativa e e-mail confirmado (UC10, RNF02), mas permite a consulta dos dados locais sem conexão (FA07).
- **Editar e-mail ou senha (A):** exige sessão ativa, e-mail confirmado e conexão com a internet.
- **Confirmar novo e-mail (B):** exige sessão ativa e conexão com a internet.
- **Concluir a solicitação de exclusão de conta (C):** exige sessão ativa, e-mail confirmado, conexão com a internet, confirmação explícita e reautenticação com a senha atual, conforme a proposta D29.
- **Limpar dados no modo sem conta (FA08):** exige confirmação do usuário, mas não exige conta, sessão ativa ou conexão com a internet.

### Pós-condições

- **Sucesso (visualizar):** nenhum dado é alterado; a tela apresenta os dados do próprio perfil.
- **Sucesso (alterar senha, A):** a nova senha é atualizada no serviço de autenticação e permanece protegida (RNF01), sem alterar o e-mail da conta.
- **Sucesso (solicitar alteração de e-mail, A):** a ligação de confirmação é enviada ao novo e-mail. O e-mail atual permanece válido até a confirmação, sem alterar a senha da conta.
- **Sucesso (confirmar novo e-mail, B):** o novo e-mail passa a ser o e-mail da conta.
- **Solicitação de exclusão recebida (C):** conforme a proposta D29, o servidor confirma o recebimento do pedido e bloqueia novas gravações do UID, inclusive de outros aparelhos.
- **Limpeza local após a confirmação (C):** a sessão é encerrada e a base local da conta é apagada no aparelho solicitante.
- **Exclusão remota concluída (C):** os dados e as subcoleções do UID são removidos do Cloud Firestore, o cadastro é excluído do Firebase Authentication e o pedido é marcado como concluído, conforme a RN04.
- **Limpeza no modo sem conta (FA08):** a base do modo sem conta é apagada após confirmação, inclusive offline. As bases vinculadas a contas são preservadas.
- **Solicitação de exclusão sem conexão (C):** nenhum pedido é criado, e a sessão e os dados locais são preservados (FA01).
- **Falha na reautenticação (C):** a solicitação é recusada, e a sessão e os dados locais são preservados (EX11).
- **Falha ou interrupção na limpeza local após o recebimento do pedido (C):** o pedido registrado permanece válido, e a limpeza local é retomada ao reabrir o aplicativo (EX07).
- **Falha na limpeza no modo sem conta:** o sistema informa a falha e permite nova tentativa (FA08, EX07).
- **Falha antes da confirmação do pedido remoto:** o sistema informa a falha e permite repetir o envio sem duplicar o pedido (EX08).
- **Falha no processamento remoto após o recebimento do pedido:** o processamento é retomado pela fila, sem exigir nova solicitação do usuário (EX08, RN04).
- **Falha na edição:** quando uma operação falha sem ser concluída, os dados correspondentes permanecem inalterados. Alterações concluídas anteriormente em operações independentes são preservadas, conforme a proposta D26.
- **Cancelamento:** nenhuma alteração correspondente à operação cancelada antes de sua efetivação é realizada. Alterações concluídas anteriormente em operações independentes são preservadas (FA03).
- **Nenhuma alteração solicitada:** quando o dado informado é igual ao dado cadastrado, o sistema mantém os dados existentes (FA02).

### Fluxo principal

1. O usuário acessa a área "Perfil".
2. O sistema identifica o estado da conta e da sessão. Quando houver sessão ativa, exibe os dados do próprio perfil (RF03), aplicando a regra de funcionamento FA07 caso não haja conexão. Caso o usuário esteja no modo sem conta ou acesse a área Conta sem sessão ativa, segue o FA05. Em caso de acesso a dados de outro usuário, segue a EX09. Em caso de falha na leitura local, segue a EX10.
3. O usuário consulta os dados apresentados e pode concluir a interação sem alterações ou escolher uma operação: **editar** (A) ou **excluir a conta** (C), conforme as condições aplicáveis. A confirmação do novo e-mail (B) segue a solicitação de alteração de e-mail.
4. Caso o usuário escolha uma operação, o sistema inicia o fluxo correspondente.

#### A - Editar perfil (RF04)

1. O usuário aciona "Editar perfil". Caso seja identificado acesso a perfil de outro usuário, segue a EX09.
2. O sistema apresenta duas operações independentes: "Alterar e-mail" e "Alterar senha", conforme a proposta D26.
3. O usuário seleciona a operação desejada e informa o novo dado. Caso informe o mesmo dado já cadastrado, segue o FA02. Caso desista da operação antes de sua efetivação, segue o FA03.
4. O sistema valida os dados da operação selecionada (RNF04):
   - Para alteração de e-mail, verifica o preenchimento, o formato válido e a disponibilidade do endereço.
   - Para alteração de senha, verifica se a nova senha possui no mínimo 8 caracteres, com letra maiúscula, letra minúscula e ao menos um caractere especial, conforme a política do UC10.

   Caso os dados sejam inválidos, segue a EX01.
5. O sistema verifica a disponibilidade de conexão e executa somente a operação selecionada:
   - Para alteração de senha, atualiza a senha no serviço de autenticação (RNF01).
   - Para alteração de e-mail, envia a ligação de confirmação, com prazo de validade definido pelo serviço de autenticação (RN23), ao novo endereço (fluxo B), aplicando a regra de funcionamento FA04.

   Caso não haja conexão antes da execução, segue a EX03. Em caso de falha na edição ou resultado desconhecido, segue a EX02.
6. O sistema apresenta a mensagem correspondente ao resultado:
   - Alteração de senha: "Senha alterada com sucesso."
   - Solicitação de alteração de e-mail: "Confirmação enviada ao novo e-mail. Seu e-mail atual permanece válido até a confirmação."
7. O sistema retorna à tela de perfil, permitindo que o usuário realize outra operação de forma independente. A operação selecionada é concluída. Quando houver solicitação de alteração de e-mail, a confirmação prossegue conforme o fluxo B.

#### B - Confirmar novo e-mail (RF04)

1. O usuário abre a ligação de confirmação recebida no novo e-mail e volta ao aplicativo. Caso a ligação esteja inválida, segue a EX04. Caso não tenha recebido a ligação, segue o FA06.
2. O usuário aciona "Já confirmei".
3. O sistema verifica a confirmação no serviço de autenticação (RNF02). Caso não haja conexão, segue a EX03. Caso o novo e-mail ainda não esteja confirmado, segue a EX05.
4. O sistema passa a usar o novo e-mail na conta, atualiza o perfil e confirma a alteração.
5. O sistema apresenta os dados atualizados do perfil. A operação de confirmação do novo e-mail é concluída.

#### C - Excluir perfil (RF05)

1. Na área **Conta**, o usuário aciona **Excluir conta**. Caso seja identificado acesso a perfil de outro usuário, segue a EX09.
2. Quando houver grupos, o sistema verifica se o usuário é o único Administrador de algum grupo (RN04, RN01). Caso seja o único Administrador, segue a EX06.
3. O sistema informa o que será removido no aparelho e no servidor, o caráter definitivo da exclusão e os prazos da RN04. O usuário confirma com a senha atual. Caso desista antes da efetivação da solicitação, segue o FA03.
4. O sistema verifica a conexão. Caso não haja conexão, segue o FA01. O sistema reautentica o usuário com a senha atual. Caso a reautenticação seja recusada por senha incorreta, segue a EX11. Após a reautenticação bem-sucedida, o sistema registra o pedido no servidor. O registro bloqueia novas gravações do UID, inclusive de outros aparelhos. Em caso de falha no pedido remoto, segue a EX08.
5. Após a confirmação do servidor, o sistema informa: "Solicitação de exclusão recebida. Os dados desta conta foram apagados deste aparelho e serão removidos do servidor em até 30 dias. As cópias de segurança deixam de contê-los em até 60 dias." Em seguida, encerra a sessão e apaga a base SQLite daquela conta no aparelho solicitante (RN04, [D35](decisoes.md#d35)). Em caso de falha ou interrupção na limpeza local, segue a EX07. A interação de solicitação de exclusão é concluída após a confirmação do recebimento e a limpeza local, sem representar a conclusão da exclusão remota.
6. A fila diária remove os dados e as subcoleções do UID no Cloud Firestore e, em seguida, exclui o cadastro no Firebase Authentication. O pedido só é marcado como concluído após as duas etapas (RN04). Em caso de falha no processamento remoto, segue a EX08. Esta etapa ocorre de forma assíncrona, sem exigir nova interação do usuário.

### Fluxos alternativos

#### FA01 - Solicitação de exclusão de conta sem conexão

**Origem:** C4, antes da reautenticação e do registro do pedido.

**Condição:** o usuário solicita a exclusão da conta, mas não há conexão com a internet.

1. O sistema identifica a ausência de conexão.
2. O sistema informa: "Conecte-se à internet para solicitar a exclusão da conta. Nenhum dado foi removido."
3. O sistema não cria o pedido de exclusão.
4. O sistema preserva a sessão e os dados locais (RN06, D29).
5. O usuário pode restabelecer a conexão e realizar uma nova tentativa.

**Continuidade:** C3, após o restabelecimento da conexão. Caso o usuário desista, a solicitação é encerrada sem alterações.

#### FA02 - Nenhuma alteração

**Origem:** A3.

**Condição:** o usuário informa o mesmo dado já cadastrado na operação selecionada.

1. O sistema identifica que o dado informado corresponde ao dado atual.
2. O sistema não realiza alterações na conta.
3. O sistema retorna à tela de perfil.

**Continuidade:** passo 3 do fluxo principal. O usuário pode concluir a consulta ou escolher outra operação.

#### FA03 - Cancelamento

**Origem:** A3, C3 ou durante a confirmação prevista no FA08.

**Condição:** o usuário desiste de uma operação de edição, exclusão de conta ou limpeza local antes de sua efetivação.

1. O usuário cancela a operação.
2. O sistema interrompe a operação ainda não efetivada.
3. O sistema preserva os dados correspondentes à operação cancelada (RN11).
4. O sistema preserva as alterações concluídas anteriormente em operações independentes, conforme a proposta D26.
5. O sistema retorna à área de origem da operação.

**Continuidade:** a operação cancelada é encerrada sem novas alterações. O usuário pode retornar à consulta do perfil ou à área Conta, conforme a origem.

#### FA05 - Área Conta sem sessão ativa

**Origem:** passo 2 do fluxo principal.

**Condição:** o usuário está sem sessão ativa.

1. O sistema identifica que não existe sessão ativa.
2. Caso o usuário acesse a área Conta, o sistema disponibiliza as opções de autenticação do UC10.
3. Caso o usuário esteja utilizando o Perfil no modo sem conta, o sistema disponibiliza a opção de limpeza dos dados locais prevista no FA08.
4. O usuário escolhe a operação disponível ou encerra a interação.

**Continuidade:** UC10, caso o usuário escolha uma operação de autenticação; FA08, caso escolha limpar os dados no modo sem conta; ou encerramento da consulta sem alterações.

#### FA06 - Reenvio da confirmação

**Origem:** B1, EX04 ou EX05.

**Condição:** o usuário não recebeu a ligação de confirmação, a ligação anterior está inválida ou o novo e-mail ainda não foi confirmado.

1. O usuário aciona "Reenviar".
2. O sistema solicita o envio de uma nova ligação de confirmação ao novo e-mail.
3. Caso não haja conexão, segue a EX03.
4. O sistema envia a nova ligação de confirmação. Em caso de falha no envio, segue a EX02.
5. O usuário pode abrir a nova ligação e prosseguir com a confirmação.

**Continuidade:** B1, quando o usuário abrir a nova ligação. Até a confirmação, o e-mail atual permanece válido, conforme a regra de funcionamento FA04.

#### FA08 - Limpeza no modo sem conta

**Origem:** FA05, na área Perfil do modo sem conta.

**Condição:** o usuário deseja apagar os dados locais do modo sem conta, independentemente da disponibilidade de conexão.

1. No **Perfil**, o usuário aciona **Apagar dados deste aparelho**.
2. O sistema solicita a confirmação da limpeza dos dados locais.
3. O usuário confirma a operação. Caso desista, segue o FA03.
4. O sistema apaga apenas a base do modo sem conta, inclusive quando não houver conexão, preservando as bases vinculadas a contas (RF05, RN04, RNF34). Em caso de falha na limpeza, segue a EX07.
5. O sistema informa: "Os dados deste aparelho foram apagados." A operação de limpeza local é concluída. Nenhum pedido é registrado no servidor ([D35](decisoes.md#d35)).

**Continuidade:** a operação é encerrada após a limpeza da base do modo sem conta. Nenhuma base vinculada a uma conta é apagada por esse fluxo.

### Exceções

#### EX01 - Dados inválidos

**Origem:** A4.

**Condição:** o dado informado não atende às condições de validação da operação selecionada.

1. O sistema interrompe a operação antes de sua efetivação.
2. O sistema apresenta o motivo ao lado do campo inválido (RNF04, RNF14).
3. O sistema preserva o dado digitado, exceto a senha.
4. O sistema preserva as alterações concluídas anteriormente em operações independentes.

**Mensagens:**

- E-mail não informado: "Informe o e-mail."
- E-mail em formato inválido: "Informe um e-mail válido."
- E-mail já utilizado em outra conta: "Este e-mail já está em uso."
- Senha fora da política: "A senha deve ter no mínimo 8 caracteres, com letra maiúscula, letra minúscula e um caractere especial."

**Resultado:** a operação selecionada não é executada.

**Continuidade:** A3, para correção do dado informado.

#### EX02 - Falha na edição

**Origem:** A5 ou passo 4 do FA06. Também se aplica à interrupção de conexão durante a execução de uma operação de edição cujo resultado seja desconhecido, conforme a EX03.

**Condição:** ocorre uma falha durante a operação de alteração de senha, solicitação de alteração de e-mail ou reenvio da confirmação, ou não é possível determinar o resultado da operação.

1. O sistema identifica a falha ou a impossibilidade de confirmar o resultado da operação.
2. Quando o serviço confirma que a operação não foi concluída, o sistema preserva os dados anteriores correspondentes à operação selecionada.
3. O sistema preserva as alterações concluídas anteriormente em operações independentes.
4. O sistema apresenta a mensagem correspondente ao resultado identificado.
5. Quando o resultado for desconhecido, o sistema orienta o usuário a verificar os dados da conta antes de realizar uma nova tentativa.

**Mensagens:**

- Alteração de senha: "Não foi possível alterar a senha. Tente novamente."
- Alteração de e-mail: "Não foi possível enviar a confirmação ao novo e-mail. Tente novamente."
- Resultado desconhecido: "Não foi possível confirmar o resultado da alteração. Verifique os dados da conta antes de tentar novamente."

**Resultado:** a operação não é confirmada como bem-sucedida quando houver falha ou resultado desconhecido. Alterações independentes anteriormente concluídas não são revertidas.

**Continuidade:** A3, com o dado digitado preservado, exceto a senha. Quando a falha ocorrer no reenvio, o usuário pode retornar ao FA06 para nova tentativa. Em caso de resultado desconhecido, a verificação dos dados da conta deve preceder uma nova tentativa.

#### EX03 - Sem conexão na edição

**Origem:** A5, B3 ou passo 3 do FA06.

**Condição:** não existe conexão com a internet antes do início da operação ou a conexão é interrompida durante sua execução.

1. Caso não haja conexão antes do início da operação, o sistema não a executa.
2. O sistema informa: "Sem conexão. Conecte-se à internet para alterar o perfil."
3. O sistema preserva as alterações concluídas anteriormente.
4. Caso a conexão seja interrompida durante a execução de uma operação de edição e o resultado seja desconhecido, segue a EX02.

**Resultado:** a operação que não chegou a ser executada não altera os dados da conta. Quando o resultado for desconhecido, são aplicadas as garantias da EX02.

**Continuidade:** passo 2 do fluxo principal, permitindo nova tentativa quando houver conexão. Quando aplicável, segue a continuidade da EX02.

#### EX04 - Ligação de confirmação inválida

**Origem:** B1.

**Condição:** a ligação de confirmação do novo e-mail expirou ou já foi usada (RN23).

1. O sistema rejeita a utilização da ligação inválida.
2. O sistema informa: "Esta ligação expirou ou já foi usada. Solicite uma nova."
3. O sistema disponibiliza a opção de reenvio da confirmação.

**Resultado:** a ligação inválida não permite concluir a alteração do e-mail.

**Continuidade:** passo 2 do fluxo principal, com a opção de reenviar a confirmação pelo FA06.

#### EX05 - Novo e-mail ainda não confirmado

**Origem:** B3.

**Condição:** o serviço de autenticação informa que o novo e-mail ainda não foi confirmado.

1. O sistema não conclui a alteração do e-mail.
2. O sistema informa: "Este e-mail ainda não foi confirmado. Abra a ligação enviada ao novo e-mail ou peça um reenvio."
3. O sistema mantém o e-mail atual válido, conforme a regra de funcionamento FA04.

**Resultado:** a alteração de e-mail permanece pendente de confirmação.

**Continuidade:** B1 ou FA06, caso o usuário solicite o reenvio da ligação.

#### EX06 - Único Administrador de grupo

**Origem:** C2.

**Condição:** o usuário é o único Administrador de um grupo, quando a funcionalidade de grupos estiver disponível.

1. O sistema identifica a restrição de exclusão prevista na RN04 e na RN01.
2. O sistema bloqueia a exclusão da conta.
3. O sistema informa: "Você é o único Administrador de um grupo. Indique outro Administrador antes de excluir a conta."

**Resultado:** a exclusão não é solicitada enquanto a condição impeditiva permanecer.

**Continuidade:** passo 2 do fluxo principal.

**Aplicabilidade:** somente quando houver grupos, que estão fora do MVP (D09).

#### EX07 - Limpeza local interrompida ou com falha

**Origem:** C5 ou passo 4 do FA08.

**Condição:** ocorre uma falha ou interrupção durante a limpeza da base local.

1. Quando a falha ocorre após o registro do pedido de exclusão da conta, o sistema preserva a validade do pedido registrado no servidor e informa: "Solicitação de exclusão recebida. A limpeza dos dados deste aparelho será concluída quando o aplicativo for aberto novamente."
2. Ao reabrir o aplicativo, o sistema retoma a limpeza da base local daquela conta, inclusive quando a sessão já tiver sido invalidada após o envio.
3. Quando a falha ocorre na limpeza do modo sem conta (FA08), o sistema informa: "Não foi possível apagar os dados deste aparelho. Tente novamente." e permite nova tentativa.
4. O sistema preserva as bases que não correspondem ao destino da operação de limpeza.

**Resultado:** no fluxo C, o pedido remoto permanece válido, mesmo que a limpeza local ainda não tenha sido concluída. No FA08, a falha na limpeza é informada e a operação pode ser repetida.

**Continuidade:** retomada da limpeza prevista em C5 ao reabrir o aplicativo ou nova tentativa do passo 4 do FA08, conforme a origem da falha.

#### EX08 - Falha no pedido ou no processamento remoto

**Origem:** C4 ou C6.

**Condição:** ocorre uma falha antes da confirmação do recebimento do pedido de exclusão ou durante o processamento remoto de um pedido já recebido.

1. Caso a falha ocorra antes da confirmação do recebimento, o aplicativo informa: "Não foi possível enviar a solicitação de exclusão. Nenhum dado foi removido. Tente novamente." A sessão e os dados locais são preservados.
2. O aplicativo permite repetir o envio sem duplicar o pedido.
3. Caso a falha ocorra após o recebimento do pedido, a fila retoma os pedidos pendentes ou com reserva expirada, conforme a RN04.
4. O processamento remoto não exige nova solicitação do usuário após o recebimento do pedido.
5. O pedido somente é marcado como concluído após a remoção dos dados e subcoleções do UID no Cloud Firestore e a exclusão do cadastro no Firebase Authentication.

**Resultado:** antes da confirmação, a solicitação não é apresentada como recebida. Após o recebimento, o pedido permanece válido e sujeito à retomada do processamento remoto.

**Continuidade:** C4, em caso de nova tentativa de envio antes da confirmação; ou retomada assíncrona de C6 pela fila, quando o pedido já tiver sido recebido.

#### EX09 - Acesso a perfil de outro usuário

**Origem:** passo 2 do fluxo principal, A1 ou C1.

**Condição:** é identificado acesso a dados de perfil que não pertencem ao usuário.

1. O sistema nega o acesso aos dados (RNF03).
2. O sistema informa: "Você não tem acesso a este perfil."
3. O sistema apresenta novamente o perfil do próprio usuário.

**Resultado:** nenhum dado de outro usuário é disponibilizado ou alterado.

**Continuidade:** passo 2 do fluxo principal.

#### EX10 - Falha na leitura local

**Origem:** passo 2 do fluxo principal.

**Condição:** ocorre uma falha durante a leitura dos dados locais do perfil.

1. O sistema interrompe o carregamento dos dados afetados.
2. O sistema informa: "Não foi possível carregar o perfil. Tente novamente."
3. O sistema oferece a ação "Tentar novamente".

**Resultado:** a consulta não é concluída, sem alteração dos dados existentes.

**Continuidade:** passo 1 do fluxo principal, caso o usuário solicite nova tentativa. Caso contrário, a consulta permanece interrompida.

#### EX11 - Senha atual incorreta

**Origem:** C4, durante a reautenticação.

**Condição:** a senha atual informada pelo usuário é rejeitada pelo serviço de autenticação.

1. O sistema recusa a reautenticação e informa: "Senha atual incorreta. A solicitação de exclusão não foi enviada."
2. O sistema interrompe a solicitação antes do registro do pedido de exclusão.
3. O sistema preserva a sessão ativa e os dados locais.
4. O sistema permite que o usuário realize nova tentativa de confirmação.

**Resultado:** nenhum pedido de exclusão é criado e os dados existentes permanecem preservados.

**Continuidade:** C3.

### Regras de funcionamento aplicáveis aos fluxos

As condições abaixo representam regras de funcionamento do sistema, e não sequências alternativas de interação. Os identificadores originais são preservados para manter a rastreabilidade.

- **FA04 - Troca de e-mail pendente (reclassificado como regra de funcionamento):** até o novo e-mail ser confirmado, a entrada e a recuperação de senha (UC10) continuam usando o e-mail atual. A pendência de confirmação não impede uma operação independente de alteração de senha, desde que as condições de autenticação sejam atendidas. Aplica-se aos passos A5, A6 e B3, ao FA06 e à EX05.
- **FA07 - Visualização sem conexão (reclassificado como regra de funcionamento):** quando não houver conexão, o sistema exibe os dados do perfil guardados no aparelho, respeitando as condições de acesso aos dados da conta (RNF34). Aplica-se ao passo 2 do fluxo principal.
- **Independência das operações de edição (proposta D26):** a alteração de e-mail e a alteração de senha são operações independentes. A falha ou o cancelamento de uma operação não reverte alterações concluídas anteriormente em outra operação. Aplica-se ao fluxo A, ao FA03 e às EX01, EX02 e EX03.
- **Separação das bases locais (proposta D29):** a limpeza no modo sem conta afeta apenas a base desse modo. A limpeza após o recebimento de uma solicitação de exclusão de conta afeta apenas a base local da conta correspondente. Aplica-se a C5, ao FA08 e à EX07.
- **Solicitação de exclusão de conta (proposta D29):** o registro do pedido depende de conexão, confirmação explícita e reautenticação com a senha atual. Após o recebimento, novas gravações do UID são bloqueadas, inclusive de outros aparelhos. Aplica-se aos passos C3 e C4, ao FA01 e às EX08 e EX11.
- **Estados da exclusão (proposta D35):** a exclusão distingue a limpeza local do modo sem conta e os estados do pedido de exclusão de conta, conforme a tabela abaixo. Aplica-se ao fluxo C, ao FA01, ao FA08 e às EX07, EX08 e EX11.

| Estado | Registro | Significado | Comunicação ao usuário |
| --- | --- | --- | --- |
| Limpeza local do modo sem conta | Apenas no aparelho | A base do modo sem conta foi apagada; não há pedido no servidor. | "Os dados deste aparelho foram apagados." |
| Solicitação não enviada | Nenhum | Sem conexão, senha atual incorreta ou falha antes da confirmação do servidor. A sessão e os dados são preservados. | Mensagens do FA01, da EX11 ou da EX08. |
| Recebida | Servidor | O pedido foi confirmado, as gravações do UID estão bloqueadas, a sessão foi encerrada e a base da conta foi apagada no aparelho ou terá a limpeza retomada. | Mensagem do passo C5 ou da EX07. |
| Em processamento | Servidor | A fila diária reservou o pedido. Uma reserva expirada volta a ser elegível. | Na tentativa de entrar na conta, o UC10 informa que há uma exclusão em andamento. |
| Concluída | Servidor | Os dados e as subcoleções do UID foram removidos do Cloud Firestore, e o cadastro foi excluído do Firebase Authentication. | Sem aviso individual. A entrada com as credenciais é recusada como conta inexistente. |
| Atrasada | Servidor | O prazo da RN04 foi excedido sem conclusão. A fila continua tentando. | Sem aviso ao usuário. A execução sinaliza o atraso à equipe. |

- **Comunicação da conclusão (proposta D35):** o usuário é informado dos prazos no recebimento do pedido e não recebe aviso individual da conclusão, porque a sessão já foi encerrada e o aplicativo não tem canal para essa comunicação. Aplica-se aos passos C5 e C6.
- **Processamento remoto da exclusão:** o recebimento do pedido não representa a conclusão da exclusão remota. A conclusão depende da remoção dos dados e subcoleções do UID no Cloud Firestore e da exclusão do cadastro no Firebase Authentication, conforme a RN04. Aplica-se aos passos C5 e C6 e à EX08.

### Critérios de aceitação e cenários de teste da edição do perfil

Os cenários abaixo especificam os resultados esperados para o RF04.

| Cenário | Resultado esperado |
| --- | --- |
| Alteração de senha válida | A senha é atualizada e o e-mail permanece inalterado. |
| Solicitação de alteração de e-mail | A confirmação é enviada e a senha permanece inalterada. |
| Confirmação do novo e-mail | O novo endereço passa a ser utilizado na conta. |
| Senha alterada e posterior falha no envio da confirmação de e-mail | A nova senha é preservada e o e-mail atual permanece válido. |
| Solicitação de alteração de e-mail seguida de falha na alteração da senha | A solicitação de confirmação é preservada e a senha anterior permanece válida. |
| Dados inválidos | A operação selecionada não é executada e o motivo é apresentado. |
| Operação iniciada sem conexão | Nenhuma nova alteração é realizada. |
| Interrupção com resultado desconhecido | O sistema informa que não foi possível confirmar o resultado da operação. |
| Cancelamento antes da execução | Nenhuma nova alteração é realizada e as operações anteriores são preservadas. |

### Critérios de aceitação e cenários de teste da exclusão

| Cenário | Resultado esperado |
| --- | --- |
| Limpar dados sem conta em modo avião | Apaga os dados da base do modo sem conta. Preserva as bases vinculadas a contas. |
| Solicitar exclusão com conta, em modo avião | Pede conexão, mantém a sessão e os dados locais e não cria pedido enquanto o aparelho estiver offline. |
| Cancelar ou informar senha atual incorreta | Mantém a sessão e os dados locais e não cria pedido. |
| Confirmar exclusão com conexão | Registra um pedido pendente, mostra a confirmação do recebimento, encerra a sessão e apaga a base local da conta. |
| Sincronizar de outra instalação após o pedido | O Firestore recusa nova gravação do mesmo UID. |
| Interromper o app após o registro remoto e reabrir com o UID já removido | O app retoma a limpeza da base daquele UID. |
| Processar e repetir a fila | Remove os dados e as subcoleções, exclui o cadastro no Authentication e registra a conclusão. Uma reserva expirada volta a ser elegível. Pedidos já concluídos ficam fora da fila. |
| Atingir o prazo da RN04 com um pedido ativo | A execução sinaliza o atraso e ainda tenta processar o pedido. |
| Confirmar exclusão com conexão (mensagem) | A mensagem informa o recebimento, a limpeza no aparelho e os prazos de 30 e 60 dias da RN04. |
| Entrar na conta com pedido recebido, em processamento ou atrasado | O sistema informa que há uma exclusão em andamento e não inicia a sessão. |
| Entrar na conta depois da conclusão | A entrada é recusada como conta inexistente, e o e-mail pode ser usado em um novo cadastro. |

### Pontos para validação

- **Dados do perfil:** com o cadastro por e-mail e senha (UC10), o perfil exibe e permite editar o e-mail e a senha. Outros dados, como nome de exibição, não estão definidos; confirmar se o perfil terá algum.
- **Edição exige conexão (RF04):** o RN06 e o RNF34 não listam o RF04 entre as funcionalidades que exigem conexão, mas trocar e-mail ou senha depende do serviço de autenticação. O catálogo precisa ser ajustado.
- **Validade da ligação (RF04, RN23):** a ligação de confirmação do novo e-mail segue a mesma regra das ligações do UC10: prazo definido pelo serviço de autenticação, sem prazo fixo no aplicativo ([D34](decisoes.md#d34)).
- **Operação da fila (RN04):** em 08/12/2026, a execução na `main` processou os 2 pedidos encontrados no Firebase real, com 0 falhas e 0 pedidos vencidos na execução. A política e a expiração dos backups ainda precisam ser verificadas. [Log da execução](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/actions/runs/48196828464)
- **Estados e mensagens da exclusão ([D35](decisoes.md#d35)):** validar os textos das mensagens e a ausência de aviso individual da conclusão.
- **Situação da implementação:** após a edição do perfil no PR #135, o PR #137 integrou à `develop` a solicitação de exclusão de conta, a fila de remoção, a limpeza local do modo sem conta e o bloqueio da entrada durante a exclusão (EX14 do UC10). O commit `14e98b7` está na história da `main`. [PR #135](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/135) · [PR #137](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/137)
- **Evidências automatizadas:** [solicitação de remoção](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/blob/main/mobile/tests/service/conta/remocao-conta.test.ts), [bloqueio de sessão na EX14](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/blob/main/mobile/tests/service/conta/auth-conta.test.ts) e [mensagem na tela de entrada](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/blob/main/mobile/tests/screens/EntrarConta.test.tsx).
- **Login e novo cadastro:** após o recebimento do pedido, o app bloqueia a entrada na conta (EX14 do UC10). O cadastro com o mesmo e-mail retorna «e-mail já em uso» enquanto o cadastro anterior existir no Firebase Authentication. Após a remoção desse cadastro pela fila, o e-mail pode ser usado novamente. [D29](decisoes.md#d29) · [D35](decisoes.md#d35)
- **Validação e operação:** na R10, Leinad concordou com o prazo de até 30 dias para a remoção dos dados do servidor. A equipe apresentou as condições de conexão e confirmação por senha. A validação das condições restantes da D29 e dos estados e mensagens da D35 segue pendente. [R10](atas/posts/r10.md#perfil-uc11) · [Issue #151](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/151)
- **Prazo de remoção ([R10](atas/posts/r10.md)):** a cliente Leinad concordou com o prazo de até 30 dias para a remoção dos dados do servidor depois da solicitação.
- **Administrador único (RN04):** só se aplica quando os grupos forem implementados (D09).
- **Independência das operações de edição (issue #110):** a revisão propõe separar a alteração de e-mail da alteração de senha, evitando inconsistências em caso de falhas parciais. A solução deve ser alinhada com a equipe responsável pela implementação do UC11. Os cenários de teste documentados representam resultados esperados e ainda precisam ser verificados na implementação.

### Dependências planejadas (DoR)

- **Sessão e autenticação (UC10):** o fluxo C usa a sessão ativa e a reautenticação com a senha atual do Firebase Authentication.
- **Política de senha e mudança em relação à D12:** pendências do UC10. O formulário e a validação usam a função única de validação de e-mail e senha do UC10 e um perfil de exemplo.
- **Remoção no servidor (RN04, D29):** o app registra o pedido no Firestore. O processamento diário usa Firebase Admin SDK por meio de um workflow do GitHub Actions, com autenticação via Workload Identity Federation. A execução agendada depende da publicação na branch padrão e da configuração da identidade.
- **Trilha de auditoria (RNF16, proposto):** o contrato é `AuditLog.record({usuario, operacao, data})`. Usa versão simulada até as Security Rules da trilha existirem; o teste de que a trilha fica protegida e anonimizada depois dos prazos da RN04 fica como **integração posterior**.
- **Base local (RN06):** o SQLite mantém uma base do modo sem conta e bases separadas por UID. Cada operação de limpeza afeta apenas sua base de destino.
- **Grupos (RF22 a RF25, fora do MVP):** a verificação do passo C2 é implementada atrás de uma interface que, enquanto não houver grupos, informa que o usuário não é Administrador de nenhum.
- **Envio dos e-mails de confirmação:** usa o envio do Firebase Authentication; em desenvolvimento e testes, o Emulator Suite, sem enviar e-mails reais. A validade das ligações segue a RN23 e a proposta [D34](decisoes.md#d34).

### Requisitos e regras associados

- **Funcionais:** RF03, RF04, RF05. Relacionados: RF01, RF02, RF06, RF31 (UC10), RF62.
- **Não funcionais específicos:** RNF01, RNF02, RNF03, RNF04, RNF05, RNF14, RNF16, RNF32, RNF34, RNF38.
- **Regras de negócio:** RN01 (administrador único), RN04, RN06, RN11.




## UC12 - Gerenciar metas financeiras

- **Ator principal:** Usuário.
- **Valor:** definir objetivos de gasto ou de investimento e acompanhar quanto falta para alcançá-los.
- **Requisitos funcionais:** RF12, RF13, RF14, RF20, RF36.

### Delimitação e objetivos do ator

**Objetivo geral:** Administrar e acompanhar metas financeiras.

As operacoes abaixo possuem objetivos especificos e podem ser escolhidas separadamente, respeitando suas pre-condicoes.

| Objetivo especifico do ator | Fluxo | Condicao de entrada | Resultado esperado |
|---|---|---|---|
| Registrar meta | A | Dados validos | Meta registrada e progresso calculado |
| Acompanhar progresso | B | Meta existente | Progresso apresentado sem editar a meta |
| Editar meta | C | Meta existente e dados validos | Meta atualizada e progresso recalculado |
| Excluir meta | D | Meta existente e confirmacao | Meta excluida conforme as regras aplicaveis |

**Justificativa do agrupamento:** O agrupamento representa o ciclo de vida da mesma meta financeira, distinguindo consulta de alteracao dos dados.

Esta delimitacao complementa os fluxos e as pre e pos-condicoes existentes, que permanecem como especificacao detalhada das operacoes.

### Pré-condições

- A base local está disponível (RN06).
- O usuário abriu o aplicativo. A conexão só é necessária para sincronizar, não para operar localmente.
- O acesso à área de metas não exige a existência de metas registradas (FA02).

#### Condições específicas por operação

- **Registrar (A):** não exige a existência de metas anteriores.
- **Acompanhar (B), editar (C) ou excluir (D):** exige a seleção de uma meta existente e pertencente ao usuário.
- **Acompanhar o progresso (B):** a ausência de lançamentos ou a existência de prazo vencido não impede a consulta (FA08).

### Pós-condições

- **Condições de sincronização:** a gravação local independe de conta, sessão ou conexão. O envio remoto segue a RN06, o RF62 e o UC16. Somente registros elegíveis do UID autorizado integram a fila de envio. Sem sessão válida, sem conexão ou com envio automático pausado, as alterações elegíveis permanecem pendentes. Dados da base sem conta não são enviados sem adoção autorizada.

- **Registro (A):** a nova meta fica gravada na base local. Seu valor realizado e suas situações são calculados conforme a RN22, incluindo a avaliação dos alertas de limite, quando for meta de gasto.
- **Consulta (B):** o sistema apresenta o progresso, o valor realizado, o valor restante, o prazo e a situação da meta, sem alterar os dados financeiros.
- **Ausência de metas:** o sistema apresenta o estado vazio e oferece a ação "Nova meta" (FA02).
- **Edição (C):** as alterações ficam gravadas localmente e o valor realizado, o progresso, as situações, os alertas de limite e a pontuação aplicáveis são recalculados (RN22).
- **Exclusão (D):** a meta deixa de aparecer na lista, os lançamentos associados são mantidos, os alertas de limite da meta ainda não apresentados são descartados e a pontuação que dependia dela é retirada (RN22). O marcador de exclusão é preservado para sincronização (RN07, RN11).
- **Operação offline:** as alterações são preservadas localmente e seguem as condições de sincronização do UC16 (RN06, RF62).
- **Cancelamento:** os dados correspondentes à operação cancelada permanecem inalterados (FA03).
- **Falha na validação, gravação local ou recálculo:** nenhuma alteração parcial permanece na meta, nos indicadores ou nos alertas afetados (EX01, EX02).
- **Falha na sincronização:** a operação concluída localmente é preservada e o registro permanece pendente de sincronização (EX03).

### Fluxo principal

1. O usuário acessa a área de metas.
2. O sistema lista as metas com objetivo, tipo, valor alvo, prazo, valor realizado e situação atual (RF20). Caso não existam metas registradas, segue o FA02. Em caso de falha na leitura local ou no cálculo do progresso, segue a EX07.
3. O usuário pode concluir a consulta da lista sem realizar alterações ou escolher uma operação: **registrar** (A), **acompanhar o progresso** (B), **editar** (C) ou **excluir** (D).
4. Caso o usuário escolha uma operação, o sistema inicia o fluxo correspondente.

#### A - Registrar meta (RF12)

1. O usuário aciona "Nova meta".
2. O sistema apresenta o formulário com objetivo, valor alvo, prazo e tipo (gasto ou investimento). Para meta de investimento, oferece o valor acumulado opcional (RN22).
3. O usuário preenche os campos e solicita o registro.
4. O sistema valida no aparelho, antes da gravação na base local (RNF04): objetivo, tipo, valor alvo e prazo preenchidos; objetivo com 1 a 80 caracteres após remover espaços das pontas (RN10); valor alvo conforme a RN09; prazo igual ou posterior à data de criação, que é o início da vigência; valor acumulado igual ou maior que zero, quando informado, na meta de investimento (RN22). Caso algum dado seja inválido, segue a EX01.
5. O sistema persiste a meta na base local (RN06). Em caso de falha na gravação, segue a EX02.
6. Na mesma operação, o sistema calcula o valor realizado e a situação da meta. Se for meta de gasto, avalia também os alertas de limite (UC05), conforme as regras de funcionamento FA04 e FA05. O registro só é confirmado após a conclusão bem-sucedida da gravação e dos cálculos aplicáveis. Em caso de falha no cálculo, segue a EX02.
7. O sistema encaminha a meta para sincronização conforme as condições do UC16 (RN06, RF62). Caso existam registros elegíveis, e-mail confirmado e sessão válida e envio automático habilitado, mas não haja conexão, segue o FA01. Em caso de falha na sincronização, segue a EX03. Os conflitos são tratados conforme a regra de funcionamento EX04 e o UC16.
8. O sistema atualiza a lista de metas, apresentando a nova meta. A operação de registro é concluída.

#### B - Acompanhar progresso (RF36)

1. O usuário seleciona uma meta. Caso a meta esteja indisponível, segue a EX05. Caso pertença a outro usuário, segue a EX06.
2. O sistema compara o valor realizado com o valor alvo (RNF07) e apresenta o progresso em percentual com uma casa decimal (RN21), o valor realizado, o valor restante, o prazo, a situação do progresso e a situação do prazo (RN22). Na meta de gasto, apresenta o mês corrente, limitado ao último mês da vigência, e permite consultar os demais meses da vigência. Aplica as regras de funcionamento FA06 e FA08, quando pertinentes. Em caso de falha na leitura ou no cálculo do progresso, segue a EX07.
3. O usuário consulta as informações apresentadas, concluindo a operação de acompanhamento sem alterar os dados financeiros.

#### C - Editar meta (RF13)

1. O usuário seleciona a meta e aciona "Editar". Caso a meta esteja indisponível, segue a EX05. Caso pertença a outro usuário, segue a EX06.
2. O sistema apresenta o formulário preenchido com os dados atuais. Em caso de falha na leitura local, segue a EX07.
3. O usuário altera um ou mais parâmetros, exceto o tipo, que não pode ser alterado (RN22), e solicita o salvamento. Caso desista antes da efetivação da operação, segue o FA03.
4. O sistema valida os dados (RNF04, RN09, RN10, RN22). Caso algum dado seja inválido, segue a EX01.
5. O sistema persiste a alteração localmente e recalcula, na mesma operação, valor realizado, progresso, situação e, se for meta de gasto, a avaliação dos alertas de limite (UC05; RN03). Aplica as regras de funcionamento FA04 e FA05. Em caso de falha na gravação ou no recálculo, segue a EX02.
6. O sistema encaminha a alteração para sincronização conforme as condições do UC16 (RN06, RF62). Caso existam registros elegíveis, e-mail confirmado e sessão válida e envio automático habilitado, mas não haja conexão, segue o FA01. Em caso de falha na sincronização, segue a EX03. Os conflitos são tratados conforme a regra de funcionamento EX04 e o UC16.
7. O sistema confirma a edição após a conclusão bem-sucedida da gravação local e dos recálculos aplicáveis. A operação é concluída.

#### D - Excluir meta (RF14)

1. O usuário seleciona a meta e aciona "Excluir". Caso a meta esteja indisponível, segue a EX05. Caso pertença a outro usuário, segue a EX06.
2. O sistema solicita confirmação explícita e informa que os lançamentos associados serão mantidos (RN11).
3. O usuário confirma a exclusão. Caso desista ou não confirme, segue o FA03.
4. O sistema exclui a meta e, na mesma operação, descarta os alertas de limite da meta ainda não apresentados e retira a pontuação que dependia dela (RN11, RN22). O sistema mantém os lançamentos associados e preserva o marcador de exclusão para sincronização (RN07). Em caso de falha na gravação ou no recálculo, segue a EX02.
5. O sistema encaminha a exclusão para sincronização conforme as condições do UC16 (RN06, RF62). Caso existam registros elegíveis, e-mail confirmado e sessão válida e envio automático habilitado, mas não haja conexão, segue o FA01. Em caso de falha na sincronização, segue a EX03. Os conflitos são tratados conforme a regra de funcionamento EX04 e o UC16.
6. O sistema informa que a meta foi excluída após a conclusão bem-sucedida da operação local. A exclusão é definitiva (RN11). A operação é concluída.

### Fluxos alternativos

#### FA01 - Operação offline

**Origem:** A7, C6 ou D5.

**Condição:** a operação local foi concluída, existem registros elegíveis, e-mail confirmado e sessão válida e envio automático habilitado, mas não há conexão disponível.

1. O sistema preserva a operação realizada na base local (RN06).
2. O sistema mantém a alteração pendente de sincronização conforme as condições do UC16 (RF62).
3. O usuário continua utilizando o aplicativo sem depender da conexão.

**Continuidade:** A8, C7 ou D6, conforme a operação de origem, sem aguardar o restabelecimento da conexão. O envio posterior segue as condições do UC16.

#### FA02 - Nenhuma meta

**Origem:** passo 2 do fluxo principal.

**Condição:** não existem metas registradas na base local.

1. O sistema apresenta a mensagem "Nenhuma meta".
2. O sistema disponibiliza a ação "Nova meta".
3. O usuário pode escolher registrar uma meta ou concluir a consulta sem realizar alterações.

**Continuidade:** A1, caso o usuário escolha registrar uma meta. Caso contrário, a consulta é concluída sem alteração dos dados financeiros.

#### FA03 - Cancelamento

**Origem:** C3 ou D3.

**Condição:** o usuário desiste da edição antes do salvamento ou não confirma a exclusão da meta.

1. O usuário cancela a operação.
2. O sistema descarta as alterações ainda não gravadas ou interrompe a exclusão antes de sua realização.
3. O sistema preserva os dados correspondentes à operação cancelada (RN11).
4. O sistema preserva as alterações concluídas anteriormente em operações independentes.
5. O sistema apresenta novamente a lista de metas.

**Continuidade:** passo 3 do fluxo principal. A operação cancelada é encerrada sem alteração dos dados.

### Exceções

#### EX01 - Dados inválidos

**Origem:** A4 ou C4.

**Condição:** um ou mais dados informados não atendem às condições de validação aplicáveis (RN09, RN10, RNF04).

1. O sistema interrompe a operação antes da gravação.
2. O sistema identifica os campos inválidos.
3. O sistema apresenta o motivo ao lado de cada campo inválido (RNF14).
4. O sistema preserva os dados digitados para permitir a correção.

**Mensagens:**

- Objetivo não informado ou só com espaços: "Informe o objetivo da meta."
- Objetivo com mais de 80 caracteres: "O objetivo deve ter até 80 caracteres."
- Valor alvo não informado: "Informe o valor alvo da meta."
- Valor alvo menor ou igual a zero ou com mais de duas casas decimais: "O valor deve ser maior que zero, com no máximo duas casas decimais."
- Valor alvo acima do limite: "O valor máximo permitido é R$ 999.999.999,99."
- Prazo não informado: "Informe o prazo da meta."
- Prazo em formato inválido: "Informe um prazo válido."
- Prazo anterior ao início da meta: "O prazo deve ser igual ou posterior ao início da meta."
- Tipo não informado: "Selecione o tipo da meta."
- Tentativa de alterar o tipo na edição: "O tipo da meta não pode ser alterado após a criação."
- Valor acumulado negativo ou com mais de duas casas decimais: "O valor acumulado deve ser zero ou maior, com no máximo duas casas decimais."
- Valor acumulado acima do limite: "O valor acumulado máximo permitido é R$ 999.999.999,99."

**Resultado:** nenhuma meta é criada ou alterada pela operação rejeitada.

**Continuidade:** A3 ou C3, com os dados digitados preservados.

#### EX02 - Falha na gravação ou no recálculo

**Origem:** A5, A6, C5 ou D4.

**Condição:** ocorre uma falha durante a gravação local ou o recálculo dos dados afetados pela operação.

1. O sistema interrompe a operação.
2. O sistema garante que nenhuma alteração parcial permaneça na meta, nos indicadores ou nos alertas afetados (RN11, RNF05).
3. O sistema não confirma a operação.
4. O sistema informa: "Não foi possível salvar. Nenhuma alteração foi feita. Tente novamente."

**Resultado:** os dados anteriores à operação são preservados.

**Continuidade:** A3 ou C3, com os dados digitados preservados. No fluxo D, retorna ao passo 2 do fluxo principal.

#### EX03 - Falha na sincronização

**Origem:** A7, C6 ou D5.

**Condição:** a operação foi concluída localmente, mas ocorre uma falha na sincronização.

1. O sistema interrompe a tentativa de sincronização afetada.
2. O sistema preserva a operação concluída na base local.
3. O sistema mantém o registro pendente de sincronização.
4. O sistema realiza nova tentativa de envio conforme as condições do UC16.

**Resultado:** a operação local permanece válida, embora a sincronização não tenha sido concluída.

**Continuidade:** A8, C7 ou D6, conforme a operação de origem, sem aguardar a conclusão da sincronização.

#### EX05 - Meta inexistente ou já excluída

**Origem:** B1, C1 ou D1.

**Condição:** a meta selecionada não está mais disponível.

1. O sistema interrompe a operação solicitada.
2. O sistema informa: "Esta meta não está mais disponível."
3. O sistema atualiza a lista de metas.

**Resultado:** a operação solicitada não é realizada.

**Continuidade:** passo 2 do fluxo principal.

#### EX06 - Acesso a meta de outro usuário

**Origem:** B1, C1 ou D1.

**Condição:** a meta selecionada não pertence ao usuário.

1. O sistema nega o acesso à meta (RNF03).
2. O sistema informa: "Você não tem acesso a esta meta."
3. O sistema retorna à lista de metas do próprio usuário.

**Resultado:** nenhum dado de outro usuário é disponibilizado ou alterado.

**Continuidade:** passo 2 do fluxo principal.

#### EX07 - Falha na leitura local ou no cálculo do progresso

**Origem:** passo 2 do fluxo principal, B2 ou C2.

**Condição:** ocorre uma falha durante a leitura das metas ou o cálculo do progresso apresentado na consulta.

1. O sistema interrompe o carregamento ou o cálculo dos dados afetados.
2. O sistema informa: "Não foi possível carregar as metas. Tente novamente."
3. O sistema oferece a ação "Tentar novamente".

**Resultado:** a consulta ou o carregamento do formulário não é concluído, sem alteração dos dados existentes.

**Continuidade:** passo 1 do fluxo principal, caso o usuário solicite nova tentativa. Caso contrário, a operação permanece interrompida.

### Regras de funcionamento aplicáveis aos fluxos

- **EX04 - Conflito de sincronização (reclassificado como regra de funcionamento):** o sistema resolve alterações conflitantes conforme a RN07 e o UC16. Em caso de edição contra exclusão, a exclusão prevalece. Após a sincronização, a lista de metas reflete o resultado da resolução. Aplica-se a A7, C6 e D5, sem impedir a conclusão da operação local.

As condições abaixo representam regras de cálculo, apresentação ou funcionamento do sistema, e não sequências alternativas de interação. Os identificadores originais são preservados para manter a rastreabilidade.

- **FA04 - Meta de gasto (reclassificado como regra de funcionamento):** o valor alvo é o limite usado nos alertas de aproximação (80%) e de ultrapassagem (100%), emitidos a cada nova travessia de limiar, conforme as condições da RN03 e do UC05. Aplica-se aos passos A6 e C5 e aos recálculos dos indicadores e alertas aplicáveis.
- **FA05 - Meta de investimento (reclassificado como regra de funcionamento):** metas de investimento não geram alertas de limite, pois a RN03 se aplica somente às metas de gasto. Aplica-se aos passos A6 e C5.
- **FA06 - Valor realizado igual ou acima do valor alvo (reclassificado como regra de funcionamento):** quando o valor realizado alcança ou supera o valor alvo, o valor restante apresentado é zero, e o percentual pode passar de 100%. A meta de investimento fica "Alcançada"; a meta de gasto fica com "Limite atingido" ou "Limite ultrapassado" no mês (RN22). Aplica-se ao passo B2.
- **FA07 - Lançamento alterado ou excluído (reclassificado como regra de funcionamento):** após alterações ou exclusões de despesas, o valor realizado, o progresso e a situação das metas de gasto afetadas são recalculados (UC02). As metas de investimento não dependem dos lançamentos (RN22). As regras de cálculo são as mesmas utilizadas nos fluxos de registro, edição e acompanhamento.
- **FA08 - Prazo já vencido ou sem lançamentos (reclassificado como regra de funcionamento):** o sistema apresenta o progresso com os valores existentes, sem bloquear a operação pela ausência de lançamentos ou pela existência de prazo vencido. A situação do prazo passa a "Prazo vencido" no dia seguinte ao prazo, independentemente da situação do progresso. A meta de gasto vencida fica encerrada e mantém os meses da vigência consultáveis (RN22). Aplica-se ao passo B2.
- **Dados insuficientes para o cálculo:** a meta de investimento sem valor acumulado informado apresenta "Progresso indisponível", em vez de um valor zero (RN22). Aplica-se ao passo 2 do fluxo principal e ao passo B2.
- **Alteração de valor alvo, prazo ou valor acumulado:** a alteração recalcula progresso, situação, alertas de limite da meta de gasto e pontuação da meta de investimento na mesma operação (RN22). Aplica-se ao passo C5.
- **Integridade da operação:** a gravação ou exclusão da meta e os recálculos aplicáveis são realizados na mesma operação, sem permitir alterações parciais em caso de falha (RN11, RNF05, EX02).
- **Efeito na pontuação (D28, UC13):** apenas metas de investimento no estado `alcancada` contribuem para o total de pontos. A exclusão da meta ou a perda desse estado retira os pontos correspondentes no recálculo. A regra permanece vinculada à validação da D28.

### Conclusao de metas para fins de pontuacao

Conforme as propostas D28 e D33 e a RN22,
somente metas de investimento podem contribuir
para a pontuacao do UC13.

| Situacao | Contribuicao |
| --- | --- |
| Valor acumulado abaixo do alvo | 0 pontos |
| Valor acumulado igual ao alvo | 100 pontos |
| Valor acumulado acima do alvo | 100 pontos |
| Progresso indisponivel | 0 pontos |
| Meta de gasto | 0 pontos |
| Meta excluida | 0 pontos |

A comparacao utiliza os valores monetarios em
centavos, sem arredondamento do percentual exibido.

O prazo e independente do progresso. Uma meta
de investimento vencida continua elegivel enquanto
estiver no estado alcancada.

Cada ID de meta contribui uma unica vez para o total.
Superar o alvo nao gera pontos adicionais.

A edicao do valor acumulado ou do valor alvo pode
retirar ou restabelecer a contribuicao da meta.

A exclusao de uma meta retira somente os pontos
correspondentes. O selo Primeira meta concluida
permanece valido se existir outra meta de investimento
alcancada.

A ausencia de data comprovavel nao impede a pontuacao.

A gravacao da meta e a atualizacao dos dados derivados
devem respeitar as garantias de integridade da RN22.
Uma falha de notificacao nao invalida a meta nem
a pontuacao corretamente calculada.

Detalhamento da issue #107, sujeito ao aceite
das propostas D28 e D33.

### Pontos para validação

- **Regras das metas (RN22, [D33](decisoes.md#d33)):** a meta de gasto ampla, sobre o total de despesas, e as duas formas de registrar o valor guardado foram confirmadas na [R10](atas/posts/r10.md). Falta validar as situações do progresso e do prazo e a ausência de conclusão nas metas de gasto.
- **Situação da implementação:** o aplicativo ainda exige uma categoria na meta de gasto e mostra as mensagens de categoria no formulário ([issue #158](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/158)).
- **Efeito na pontuação (RF45, UC13):** apenas metas de investimento no estado `alcancada` contribuem para o total. A exclusão da meta ou a perda desse estado retira os pontos correspondentes no recálculo (D28).
- **Alertas das metas de gasto (RN03, [D31](decisoes.md#d31)):** a regra é mantida, mas o aplicativo ainda não emite esses alertas.

### Dependências planejadas (DoR)

- **Modelo da meta:** o contrato é `Meta` (id, objetivo, valor alvo em centavos inteiros, prazo, tipo, situação) e a função compartilhada `calcularProgresso(meta, lançamentos)`, aprovados no início do timebox. UC05, UC09 e UC13 consomem esse contrato e usam metas de exemplo até o UC12 ficar pronto.
- **Valor realizado e conclusão:** definidos na RN22 e na proposta [D33](decisoes.md#d33). O cálculo fica atrás da interface `ValorRealizadoCalculator`, por tipo de meta.
- **Lançamentos (UC01 e UC02):** o contrato é o modelo de lançamento (valor em centavos, data, categoria). Os testes usam lançamentos de exemplo; a integração com os registros reais é verificada depois que o UC01 e o UC02 estiverem prontos.
- **Alertas de limite (UC05):** o recálculo dos passos A6 e C5 deve avaliar os alertas da meta de gasto. A integração com o UC05 permanece como **integração posterior**. O UC09 não apresenta metas de gasto ([D31](decisoes.md#d31)).
- **Sincronização (UC16, RF62, RN06):** o contrato é o estado de sincronização do registro (sincronizado, pendente, erro), com serviço simulado.

### Requisitos e regras associados

- **Funcionais:** RF12, RF13, RF14, RF20, RF36. Relacionados: RF37 e RF38 (UC05), RF40 (UC03), RF44 e RF45 (UC13), RF55, RF58, RF62.
- **Não funcionais específicos:** RNF03, RNF04, RNF05, RNF07, RNF14, RNF29, RNF34, RNF35, RNF38.
- **Regras de negócio:** RN03, RN06, RN07, RN09, RN10, RN11, RN12, RN14, RN21, RN22.

---



## UC13 - Acompanhar conquistas e pontuação

- **Ator principal:** Usuário (o sistema concede selos e pontos e dispara as notificações).
- **Valor:** reconhecer o progresso financeiro do usuário com selos e pontos, para incentivar a continuidade da organização das finanças.
- **Requisitos funcionais:** RF44, RF45, RF46.

### Pré-condições

- A base local está disponível (RN06).
- A consulta não exige a existência de metas concluídas, selos ou pontos (FA01).

#### Condições específicas por operação

- **Avaliar conquistas e pontuação (A):** os critérios de concessão estão definidos na configuração do sistema, conforme a proposta D28 apresentada abaixo, pendente de validação pelas clientes.
- **Conceder selos (A):** os dados locais atendem aos critérios do marco financeiro correspondente.
- **Conceder pontos (A):** existe pelo menos uma meta de investimento no estado `alcancada`, conforme o UC12 e a proposta D28.
- **Consultar conquistas (B):** não exige a existência de selos ou pontos registrados.
- **Consultar detalhes de um selo (B):** exige a seleção de um selo válido.

### Marcos e pontuação propostos (D28)

| Item | Critério |
| --- | --- |
| **No verde em \<mês>** | Um selo por mês encerrado em que as receitas superem as despesas, usando os mesmos totais do Resumo. Saldo zero fica fora do critério. A data da conquista é o último dia do mês. |
| **Primeira meta concluída** | Um único selo enquanto houver pelo menos uma meta de investimento no estado `alcancada` do UC12. A data é a mais antiga em que os dados de origem comprovam o cumprimento do marco, quando determinável. |
| **Pontos por meta concluída** | 100 pontos por ID de meta de investimento enquanto ela estiver `alcancada`, mesmo sem data comprovável. Metas de gasto ficam fora da pontuação. |

### Pós-condições

- **Avaliação concluída (A):** os selos válidos e o total de pontos refletem os critérios de concessão e os dados locais, sem duplicidade, conforme a proposta D28.
- **Consulta (B):** o sistema apresenta os selos válidos e o total de pontos, sem alterar os dados financeiros.
- **Ausência de conquistas:** o sistema apresenta total igual a zero e a mensagem "Nenhuma conquista ainda" (FA01).
- **Notificação de conquista:** quando atendidas as condições de emissão, o primeiro desbloqueio do selo é notificado e sua emissão é registrada (RF46, RF58, UC14).
- **Notificação não emitida:** o cálculo e a consulta dos selos e pontos e o registro do histórico de desbloqueio permanecem disponíveis (FA04, FA09).
- **Perda ou reconquista:** os selos e pontos são recalculados conforme os critérios vigentes. O histórico de desbloqueio é preservado, e a reconquista não gera novo alerta (FA08, D28).
- **Sincronização do histórico:** quando a sincronização estiver habilitada, o histórico de desbloqueio é sincronizado. Os selos válidos e o total de pontos são recalculados localmente (RN07, RF62).
- **Operação offline:** o histórico de desbloqueio permanece no aparelho. Quando a sincronização estiver habilitada, seu envio fica pendente, sem impedir o cálculo local dos selos e pontos (FA06, RN06).
- **Falha na avaliação ou no registro:** nenhum selo nem ponto permanece parcialmente registrado, e os lançamentos, metas e saldo não são afetados (EX01).
- **Falha na emissão da notificação:** os selos e pontos já registrados são preservados, e a notificação não é marcada como emitida (EX02).
- **Falha na consulta:** o sistema informa que não foi possível carregar as conquistas e oferece nova tentativa (EX03).
- **Falha na sincronização do histórico:** o histórico permanece pendente para nova tentativa, sem impedir o cálculo local dos selos e pontos (EX05).

### Fluxo principal

1. O usuário acessa a área "Conquistas".
2. O sistema identifica os dados de conquistas e pontuação do próprio usuário, calculados conforme o fluxo A e os critérios da proposta D28.
3. O sistema inicia o fluxo B para apresentar os selos válidos e o total de pontos.
4. O usuário consulta as informações apresentadas e pode concluir a interação ou selecionar um selo para visualizar seus detalhes, conforme o FA10.

A avaliação e a concessão de selos e pontos (A) são realizadas automaticamente quando o usuário registra, edita ou exclui um lançamento ou uma meta (UC01, UC02, UC12), muda o mês ou quando são recebidas alterações pela sincronização (UC16). A consulta das conquistas não exige que o usuário realize previamente uma dessas operações.

#### A - Conceder selos e pontos (RF44, RF45, RF46)

1. O sistema avalia os marcos financeiros definidos, a partir dos lançamentos e das metas da base local (RF44). Calcula os selos válidos e registra o primeiro desbloqueio de cada selo no histórico, mesmo se a data for indeterminável. Usa a data comprovada pelos dados de origem quando disponível e preserva a data mais antiga na reconquista (RF44). Aplica as regras de funcionamento FA02, FA05, FA07 e FA08, quando pertinentes. Em caso de falha na avaliação ou no registro, segue a EX01.
2. O sistema recalcula o total com uma contribuição por ID de meta de investimento no estado `alcancada` do UC12. A disponibilidade da data independe da concessão de pontos (RF45). Aplica as regras de funcionamento FA03 e FA08. Em caso de falha no cálculo ou no registro, segue a EX01.
3. Se o tipo de alerta "conquistas" estiver ativado nas preferências (RF58) e a permissão de notificações do aparelho estiver concedida, o sistema notifica o primeiro desbloqueio de cada selo, identifica o marco atingido e registra a emissão (RF46). A concessão e a consulta dos selos e pontos independem dessas condições (UC14). A reconquista e a restauração de um desbloqueio já registrado seguem sem novo alerta. Aplica as regras de funcionamento FA04, FA05, FA08 e FA09, quando pertinentes. Em caso de falha na emissão, segue a EX02.
4. O sistema preserva o histórico de desbloqueio na base local e realiza sua sincronização conforme as condições do UC16 (RN06, RN07, RF62). Aplica as regras de funcionamento FA06 e FA07. Em caso de falha no envio do histórico, segue a EX05.
5. O sistema disponibiliza os selos válidos e o total de pontos atualizados para consulta. A avaliação é concluída sem exigir uma ação adicional do usuário.

#### B - Consultar conquistas e pontuação (RF44, RF45)

1. O usuário acessa a área "Conquistas". Caso seja identificado acesso a dados de outro usuário, segue a EX04.
2. O sistema exibe o total de pontos (RF45) e os selos válidos com o marco atingido. Exibe a data quando determinável e apresenta o selo sem data nos demais casos, conforme o protótipo (RF44). Caso não existam selos nem pontos, segue o FA01. Em caso de falha na leitura local, segue a EX03.
3. O usuário consulta os selos e o total de pontos apresentados. Caso deseje visualizar os detalhes de um selo, segue o FA10. Caso contrário, a consulta é concluída sem alteração dos dados financeiros.

### Fluxos alternativos

#### FA01 - Nenhum selo ou ponto

**Origem:** B2.

**Condição:** o usuário ainda não possui selos válidos nem pontos.

1. O sistema apresenta o total de pontos igual a zero.
2. O sistema apresenta a mensagem "Nenhuma conquista ainda."
3. O usuário consulta as informações disponíveis, sem necessidade de conquistar um selo ou concluir uma meta para acessar a área.

**Continuidade:** B3, permitindo concluir a consulta sem alterações. A seleção de detalhes somente está disponível quando houver um selo válido.

#### FA10 - Consultar detalhes de um selo

**Origem:** B3.

**Condição:** existe um selo válido e o usuário deseja consultar os detalhes do marco atingido.

1. O usuário seleciona um dos selos apresentados.
2. O sistema identifica o selo selecionado e verifica se pertence ao usuário. Caso seja identificado acesso a dados de outro usuário, segue a EX04.
3. O sistema apresenta os detalhes do marco atingido. Em caso de falha na leitura local, segue a EX03.
4. O usuário consulta os detalhes apresentados.

**Continuidade:** B3, permitindo consultar outro selo ou concluir a interação sem alterar os dados financeiros.

### Exceções

#### EX01 - Falha na avaliação ou no registro

**Origem:** A1 ou A2.

**Condição:** ocorre uma falha durante a avaliação dos marcos, o cálculo da pontuação ou o registro das conquistas.

1. O sistema interrompe a avaliação afetada.
2. O sistema garante que nenhum selo nem ponto permaneça parcialmente registrado.
3. O sistema preserva os lançamentos, as metas e os demais dados financeiros existentes.
4. O sistema realiza uma nova avaliação na próxima operação que acione o fluxo A.

**Resultado:** a avaliação não é concluída, sem comprometer os lançamentos, as metas ou o saldo do usuário.

**Continuidade:** A1, na próxima avaliação automática acionada por uma das operações previstas no fluxo principal.

#### EX02 - Falha ao emitir a notificação

**Origem:** A3.

**Condição:** ocorre uma falha durante a emissão de uma notificação de conquista.

1. O sistema identifica a falha na emissão.
2. O sistema preserva os selos e os pontos já registrados.
3. O sistema não marca a notificação afetada como emitida, permitindo uma nova tentativa.
4. O sistema mantém as conquistas disponíveis para consulta.

**Resultado:** a falha na notificação não invalida as conquistas nem a pontuação calculada.

**Continuidade:** A4. Uma nova tentativa de emissão respeita as condições do RF46, do RF58 e do UC14.

#### EX03 - Falha na leitura local

**Origem:** B2 ou passo 3 do FA10.

**Condição:** ocorre uma falha durante a leitura dos selos, da pontuação ou dos detalhes de uma conquista.

1. O sistema interrompe o carregamento dos dados afetados.
2. O sistema informa: "Não foi possível carregar as conquistas. Tente novamente."
3. O sistema oferece a ação "Tentar novamente".

**Resultado:** a consulta afetada não é concluída, sem alterar os dados financeiros, os selos ou os pontos registrados.

**Continuidade:** B1, caso o usuário solicite uma nova tentativa. Caso contrário, a consulta permanece interrompida.

#### EX04 - Acesso a dados de outro usuário

**Origem:** B1 ou passo 2 do FA10.

**Condição:** é identificado acesso a dados de conquistas que não pertencem ao usuário.

1. O sistema identifica que o acesso não é autorizado.
2. O sistema nega o acesso aos dados (RNF03).
3. O sistema informa: "Você não tem acesso a estas conquistas."
4. O sistema retorna à área "Conquistas" do próprio usuário.

**Resultado:** nenhum dado de conquistas de outro usuário é disponibilizado ou alterado.

**Continuidade:** B2, considerando somente os dados do próprio usuário.

#### EX05 - Falha no envio do histórico com sincronização habilitada

**Origem:** A4.

**Condição:** ocorre uma falha durante o envio do histórico de desbloqueio, quando a sincronização está habilitada.

1. O sistema identifica a falha no envio.
2. O sistema preserva o histórico de desbloqueio na base local.
3. O sistema mantém o histórico pendente para nova tentativa, conforme as condições do UC16 (RN07, RF62).
4. O sistema continua calculando os selos e os pontos com os dados locais.

**Resultado:** o histórico permanece disponível localmente, embora sua sincronização não tenha sido concluída. O cálculo e a consulta das conquistas continuam disponíveis.

**Continuidade:** A5. As tentativas posteriores de sincronização seguem as condições do UC16.

### Regras de funcionamento aplicáveis aos fluxos

As condições abaixo representam regras de concessão, cálculo, notificação, persistência ou sincronização, e não sequências alternativas de interação. Os identificadores originais são preservados para manter a rastreabilidade.

- **FA02 - Selo já concedido (reclassificado como regra de funcionamento):** o sistema não registra o mesmo selo duas vezes. Aplica-se ao passo A1.
- **FA03 - Meta já pontuada (reclassificado como regra de funcionamento):** o sistema não soma duas vezes os pontos da mesma meta. Cada ID de meta de investimento contribui uma única vez enquanto estiver no estado `alcancada`, conforme a proposta D28. Aplica-se ao passo A2.
- **FA04 - Alertas de conquista desativados (reclassificado como regra de funcionamento):** quando o tipo de alerta "conquistas" estiver desativado (RF58), o sistema não emite a notificação correspondente. O cálculo de selos e pontos e o registro do primeiro desbloqueio continuam disponíveis. Aplica-se ao passo A3.
- **FA05 - Vários marcos cumpridos na mesma operação (reclassificado como regra de funcionamento):** o sistema concede os selos válidos e aplica as condições do passo A3 a cada primeiro desbloqueio (RF46). Aplica-se aos passos A1 e A3.
- **FA06 - Uso local sem conta ou sem conexão (reclassificado como regra de funcionamento):** o sistema calcula os selos e os pontos e mantém o histórico de desbloqueio no aparelho (RN06). O envio do histórico segue as condições de sincronização do UC16, sem impedir o cálculo local. Aplica-se aos passos A1, A2 e A4.
- **FA07 - Sincronização ou restauração de dados (reclassificado como regra de funcionamento):** o sistema combina o histórico da mesma conta, preservando a data conhecida mais antiga por selo, e recalcula os selos e os pontos com os lançamentos e as metas recebidos. Uma restauração parcial não altera o histórico de desbloqueio nos outros aparelhos (RN07). Aplica-se aos passos A1, A2 e A4, em conjunto com o UC16.
- **FA08 - Lançamento ou meta alterado ou excluído depois da conquista (reclassificado como regra de funcionamento):** se o critério deixar de ser atendido, o sistema retira o selo ou os pontos correspondentes e preserva o histórico. Os demais aparelhos refletem a perda quando recebem a alteração de origem e recalculam. Se o selo for reconquistado, volta com a data mais antiga registrada e sem novo alerta. Aplica-se aos passos A1, A2 e A3.
- **FA09 - Permissão de notificações do aparelho negada (reclassificado como regra de funcionamento):** mesmo com o tipo "conquistas" ativado, o sistema não emite notificações pelo sistema operacional quando a permissão estiver negada. Os selos e pontos continuam sendo registrados e disponibilizados para consulta. A notificação não é registrada como emitida (UC14). Aplica-se ao passo A3.
- **Critérios de concessão (proposta D28):** os selos e os pontos são calculados conforme a tabela de marcos e pontuação deste caso de uso, cuja validação pelas clientes permanece pendente. Aplica-se aos passos A1 e A2.
- **Data da conquista:** a ausência de uma data comprovável não impede a concessão do selo ou dos pontos quando os critérios correspondentes forem atendidos. A data é apresentada somente quando determinável. Aplica-se aos passos A1, A2 e B2.
- **Independência das notificações:** a concessão e a consulta de selos e pontos não dependem da ativação das notificações nem da permissão do aparelho (RF46, RF58, UC14).

### Politica de validade e historico das conquistas

A proposta D28 distingue tres elementos:

| Elemento | Natureza |
| --- | --- |
| Selo valido | Condicao recalculada com os dados atuais |
| Pontuacao | Soma das contribuicoes das metas elegiveis |
| Historico de desbloqueio | Registro preservado do primeiro desbloqueio |

A retirada de um selo invalido nao apaga o registro
de que ele ja foi desbloqueado.

#### Selo No verde

O criterio utiliza o resultado mensal da RN15,
e nao o saldo acumulado ou o saldo inicial.

O mes deve estar encerrado e apresentar receitas
superiores as despesas.

Um mes com resultado zero ou negativo nao gera selo.

Alteracoes retroativas podem conceder, retirar ou
restabelecer o selo correspondente ao mes afetado.

A identidade do selo considera o ano e o mes,
evitando duplicidade entre avaliacoes e anos distintos.

A data apresentada para esse marco corresponde ao
ultimo dia do mes de referencia.

#### Selo Primeira meta concluida

Existe um unico selo valido enquanto houver pelo
menos uma meta de investimento no estado alcancada.

A exclusao ou alteracao de uma meta nao retira o
selo se outra meta continuar atendendo ao criterio.

Quando nenhuma meta permanecer alcancada, o selo
deixa de ser apresentado como valido.

O historico de desbloqueio permanece registrado.
Na reconquista, preservar a data conhecida mais
antiga, quando comprovavel.

#### Calculo da pontuacao

A pontuacao proposta corresponde a:

**Total = 100 x quantidade de IDs distintos de metas
de investimento no estado alcancada.**

Exemplo: tres metas de investimento alcancadas
correspondem a 300 pontos.

Se uma delas for excluida ou deixar de estar
alcancada, o total passa a 200 pontos.

Se uma meta voltar a estar alcancada, sua contribuicao
volta ao total, sem acumular pontos de avaliacoes
anteriores.

Metas de gasto nao geram pontos, mesmo quando
respeitam o limite durante toda a vigencia.

#### Notificacoes e sincronizacao

O primeiro desbloqueio de um selo pode gerar uma
notificacao, respeitando RF46, RF58 e UC14.

Mensagem proposta:

> Nova conquista! Voce desbloqueou o selo
> correspondente ao marco atingido.

A mensagem deve identificar o nome do selo.

A reconquista e a restauracao de um desbloqueio
ja registrado nao geram uma nova notificacao.

Uma falha na primeira tentativa de notificacao
pode permitir nova tentativa conforme EX02,
desde que o selo continue valido e as preferencias
e permissoes permitam a emissao.

O historico pertence exclusivamente ao usuario.
Os dispositivos recalculam selos e pontos com os
dados locais, sem somar totais recebidos de outros
aparelhos.

O historico de desbloqueio segue as condicoes
de sincronizacao da RN06, RN07 e UC16.

#### Criterios de aceitacao da issue #107

| ID | Cenario | Resultado esperado |
| --- | --- | --- |
| CA107-01 | Mes encerrado com receitas maiores que despesas | Um selo No verde para o ano e mes |
| CA107-02 | Mes encerrado com resultado zero ou negativo | Nenhum selo No verde |
| CA107-03 | Mes corrente com resultado positivo | Nenhum selo antes do encerramento |
| CA107-04 | Saldo inicial positivo e resultado mensal negativo | Nenhum selo No verde |
| CA107-05 | Edicao retroativa torna o resultado mensal negativo | Selo correspondente retirado |
| CA107-06 | Resultado mensal volta a ser positivo | Selo recuperado sem novo alerta |
| CA107-07 | Meta de investimento abaixo do alvo | Nenhum ponto por essa meta |
| CA107-08 | Meta de investimento exatamente no alvo | 100 pontos e selo quando elegivel |
| CA107-09 | Meta de investimento acima do alvo | 100 pontos sem bonus adicional |
| CA107-10 | Meta de gasto respeita seu limite | Nenhum ponto |
| CA107-11 | Duas metas de investimento alcancadas | 200 pontos e um selo Primeira meta concluida |
| CA107-12 | Excluir uma de duas metas alcancadas | 100 pontos e selo preservado |
| CA107-13 | Ultima meta deixa de estar alcancada | Pontos e selo retirados; historico preservado |
| CA107-14 | Meta volta a estar alcancada | Pontos e selo recuperados sem duplicidade |
| CA107-15 | Meta vencida continua alcancada | Pontos preservados |
| CA107-16 | Meta alcancada sem data comprovavel | Pontos concedidos; selo sem data quando indeterminavel |
| CA107-17 | Repetir avaliacao sem mudar os dados | Mesmo total e mesmos selos |
| CA107-18 | Notificacoes desativadas ou sem permissao | Conquistas disponiveis sem notificacao |
| CA107-19 | Receber exclusao de meta por sincronizacao | Recalculo local sem somar totais remotos |
| CA107-20 | Restaurar historico de selo ja desbloqueado | Sem duplicidade ou novo alerta |
| CA107-21 | Falha durante avaliacao das conquistas | Nenhum resultado parcial apresentado como valido |
| CA107-22 | Falha na emissao de notificacao | Selos e pontos preservados |

Os criterios representam cenarios especificados
para verificacao, nao testes executados.

A proposta depende da validacao das partes
interessadas, especialmente quanto aos marcos,
aos 100 pontos por meta e a retirada de conquistas.

### Pontos para validação

- **Marcos e pontuação (RF44, RF45):** confirmar com as clientes os critérios dos selos “No verde em \<mês>” e “Primeira meta concluída” e os 100 pontos por meta de investimento alcançada. Vincular à D28 a evidência de aceite na R07 ou em registro complementar.
- **Meta concluída (RF45):** usar o estado `alcancada` das metas de investimento do UC12. A data de conclusão é necessária apenas para exibir a data do selo quando puder ser comprovada.
- **Notificação de conquista (RF46):** o RF58 prevê o tipo de alerta "conquistas", mas não define o texto da mensagem.
- **Classificação do grupo (RF30, RNF22):** a pontuação alimenta a classificação do grupo, que está fora do MVP (D09).

### Dependências planejadas (DoR)

- **Metas concluídas (UC12):** usar a situação calculada pelo UC12 para identificar as metas de investimento no estado `alcancada`. A data de conclusão é opcional para a integração com o UC13.
- **Marcos e pontos:** proposta registrada na [D28](decisoes.md#d28) e na tabela deste caso de uso. Manter a pendência do DoR aberta até registrar o aceite das clientes.
- **Lançamentos e saldo (UC01, UC02, UC04):** o contrato é o modelo de lançamento e a função de resultado do mês (RN15). Os testes usam dados de exemplo.
- **Preferências de notificação (RF58, UC14):** o contrato é `NotificationPreferences.isEnabled('conquistas')`, com versão simulada até o UC14 ficar pronto; o envio real da notificação fica como **integração posterior**.
- **Sincronização (RF62):** sincronizar o histórico de desbloqueio quando habilitada e recalcular localmente os selos válidos e o total. Validar isolamento do histórico entre contas pelas Security Rules, retirada após sincronizar uma exclusão, reconquista com a data mais antiga sem novo alerta e concessão de selo e pontos quando a data for indeterminável. A classificação do grupo (RF30) fica fora do MVP.

### Requisitos e regras associados

- **Funcionais:** RF44, RF45, RF46. Relacionados: RF12 a RF14, RF20 e RF36 (UC12), RF30 e RF57 (grupos, fora do MVP), RF58, RF62.
- **Não funcionais específicos:** RNF03, RNF34, RNF38. RNF22 se aplica quando houver classificação do grupo (fora do MVP).
- **Regras de negócio:** RN06, RN07.



## UC14 - Configurar notificações

- **Ator principal:** Usuário.
- **Valor:** escolher quais avisos o aplicativo exibe, para receber só os alertas de que precisa.
- **Requisitos funcionais:** RF58.
- **Decisões:** [D25](decisoes.md#d25), [D27](decisoes.md#d27) (proposta).

### Pré-condições

- A base local está disponível (RN06).
- O usuário abriu a tela de Perfil.
- A consulta e a alteração das preferências não exigem conta vinculada, conexão com a internet ou permissão de notificações do aparelho.

#### Condições específicas por operação

- **Consultar:** utiliza as preferências disponíveis na base local.
- **Alterar:** o usuário seleciona um dos tipos configuráveis de alerta.
- **Solicitar permissão:** o usuário ativa um tipo de alerta e a permissão do aparelho ainda não foi solicitada.
- **Sincronizar:** exige as condições da RN06, distinguindo envio manual e automático (UC16, RF62).

### Pós-condições

- **Condições de sincronização:** a gravação local independe de conta, sessão ou conexão. O envio remoto segue a RN06, o RF62 e o UC16. Somente registros elegíveis do UID autorizado integram a fila de envio. Sem sessão válida, sem conexão ou com envio automático pausado, as alterações elegíveis permanecem pendentes. Dados da base sem conta não são enviados sem adoção autorizada.

- **Consulta:** o sistema apresenta as preferências atuais, sem alterar os registros.
- **Alteração concluída:** a escolha fica gravada na base local e vale a partir da próxima avaliação de alertas.
- **Permissão concedida:** as notificações dos tipos ativados podem ser emitidas quando atendidas as condições correspondentes.
- **Permissão negada:** a preferência gravada é preservada, mas as notificações pelo sistema operacional permanecem bloqueadas (FA06).
- **Tipo desativado:** as notificações correspondentes são suspensas, sem impedir o cálculo e a consulta dos indicadores e conquistas (FA02).
- **Sincronização concluída:** as preferências são enviadas ao servidor conforme as condições aplicáveis do UC16.
- **Operação sem sincronização disponível:** as preferências permanecem gravadas localmente, conforme FA05 e FA11.
- **Restauração:** as preferências anteriormente sincronizadas são recuperadas, sem restaurar a permissão de notificações do aparelho (FA09, FA10, proposta D27).
- **Cancelamento:** nenhuma preferência é alterada quando o usuário sai da tela sem modificar as escolhas (FA08).
- **Falha na gravação local:** a preferência anterior é preservada e o interruptor retorna ao estado anterior (EX01).
- **Falha na leitura:** o sistema informa a falha e oferece nova tentativa (EX02).
- **Falha na sincronização:** a preferência local é preservada e o registro permanece pendente ou com erro de sincronização (EX03).

### Fluxo principal

1. O usuário localiza a seção "Notificações" na tela de Perfil.
2. O sistema exibe os dois tipos configuráveis de alerta, cada um com um interruptor no estado atual:
   - Limite: abrange a aproximação (80%, RF37) e a ultrapassagem (100%, RF38) da RN03.
   - Conquistas: abrange as notificações de selos e conquistas (RF46).
   - Na primeira utilização, ambos começam desativados, conforme a D25.

   O sistema aplica as regras de funcionamento FA04, FA09 e FA10, quando pertinentes. Caso exista algum tipo ativado e a permissão do aparelho esteja negada, apresenta o aviso previsto no FA06. Em caso de falha na leitura local, segue a EX02. Caso seja identificado acesso a dados de outro usuário, segue a EX05.
3. O usuário consulta as preferências apresentadas. Caso deseje alterá-las, liga ou desliga um tipo de alerta. Caso deseje apenas consultar as configurações e sair sem realizar alterações, segue o FA08.
4. Se o usuário ativar um tipo e a permissão de notificações do aparelho ainda não tiver sido solicitada, o sistema solicita essa permissão e o usuário responde à solicitação. Caso a permissão seja negada, segue o FA06. Caso a permissão já tenha sido decidida, aplica-se a regra de funcionamento FA07.
5. O sistema grava a preferência na base local, independentemente da concessão da permissão do aparelho, e informa: "Preferência salva com sucesso." Em caso de falha na gravação, segue a EX01. Quando houver permissão negada e algum tipo ativado, apresenta a mensagem prevista no FA06 após a gravação bem-sucedida.
6. Se a preferência for elegível conforme a proposta D27 e as condições de envio automático da RN06 e do UC16 forem atendidas, o sistema sincroniza a preferência (RF62). Caso não estejam presentes as condições necessárias para a sincronização, aplica as regras de funcionamento FA05 e FA11. Em caso de falha na sincronização, segue a EX03. Caso sejam identificadas alterações conflitantes, aplica-se a regra de funcionamento EX04, conforme a RN07 e o UC16.
7. O sistema passa a respeitar a nova escolha nas próximas avaliações de alertas (UC05, UC13), conforme as regras de funcionamento FA02 e FA03.
8. O sistema apresenta as preferências atualizadas. A exibição de notificações pelo sistema operacional depende tanto da preferência ativada no aplicativo quanto da permissão concedida no aparelho (FA06, FA07, FA10).
9. O usuário pode concluir a configuração ou alterar outro tipo de alerta, conforme o FA01. Os indicadores financeiros, os saldos e as conquistas continuam disponíveis nas respectivas telas, independentemente das preferências e das permissões de notificações.

### Fluxos alternativos

#### FA01 - Alteração a qualquer momento

**Origem:** passo 9 do fluxo principal ou novo acesso à seção "Notificações".

**Condição:** o usuário deseja modificar novamente uma preferência de notificação.

1. O usuário permanece na seção "Notificações" ou retorna a ela posteriormente.
2. O sistema apresenta as preferências atualmente gravadas.
3. O usuário seleciona o tipo de alerta que deseja modificar.

**Continuidade:** passo 3 do fluxo principal, permitindo realizar uma nova alteração. O usuário pode modificar suas escolhas quantas vezes desejar (RF58).

#### FA06 - Permissão de notificações do aparelho negada

**Origem:** passo 4 do fluxo principal ou aplicação da regra de funcionamento FA07.

**Condição:** o usuário nega a permissão de notificações do aparelho ou essa permissão já se encontra negada.

1. O sistema identifica que a permissão de notificações do aparelho está negada.
2. O sistema mantém a escolha realizada pelo usuário, sem exigir a concessão da permissão para gravar a preferência.
3. O sistema encaminha a preferência selecionada para gravação no passo 5 do fluxo principal.
4. Após a gravação local bem-sucedida, o sistema informa: "Preferência salva. As notificações do aparelho estão bloqueadas. Para recebê-las, habilite a permissão nas configurações do aparelho."
5. O sistema mantém o aviso visível na seção enquanto houver algum tipo ativado e a permissão estiver negada.
6. O usuário pode continuar utilizando o aplicativo ou habilitar posteriormente a permissão nas configurações do aparelho.

**Resultado:** a preferência selecionada permanece gravada, mas as notificações pelo sistema operacional não são emitidas enquanto a permissão estiver negada. Os indicadores e as informações internas do aplicativo continuam disponíveis.

**Continuidade:** o passo 3 deste fluxo encaminha a execução ao passo 5 do fluxo principal. Após a gravação bem-sucedida e a apresentação do aviso, a execução continua no passo 6 do fluxo principal. Caso a gravação falhe, segue a EX01, sem apresentar mensagem de sucesso.

#### FA08 - Consulta sem alteração ou cancelamento

**Origem:** passo 3 do fluxo principal.

**Condição:** o usuário deseja apenas consultar as preferências ou sair da seção sem modificar nenhuma escolha.

1. O usuário consulta as preferências apresentadas.
2. O usuário sai da seção sem alterar os interruptores.
3. O sistema mantém as preferências anteriormente gravadas, sem realizar nova gravação.

**Continuidade:** a consulta é concluída sem alteração das preferências. As alterações concluídas anteriormente permanecem válidas.

### Exceções

#### EX01 - Falha na gravação

**Origem:** passo 5 do fluxo principal, inclusive quando acionado pelo FA06.

**Condição:** ocorre uma falha durante a gravação local da preferência selecionada.

1. O sistema interrompe a gravação.
2. O sistema preserva a preferência anteriormente registrada.
3. O sistema devolve o interruptor ao estado anterior.
4. O sistema não confirma o salvamento.
5. O sistema informa: "Não foi possível salvar a configuração. Nenhuma alteração foi feita. Tente novamente."

**Resultado:** a preferência anteriormente gravada permanece válida. A alteração solicitada não é confirmada.

**Continuidade:** passo 3 do fluxo principal, caso o usuário deseje realizar uma nova tentativa.

#### EX02 - Falha na leitura local

**Origem:** passo 2 do fluxo principal.

**Condição:** ocorre uma falha durante a leitura das preferências de notificação na base local.

1. O sistema interrompe o carregamento das preferências afetadas.
2. O sistema informa na seção: "Não foi possível carregar as notificações. Tente novamente."
3. O sistema oferece a ação "Tentar novamente".

**Resultado:** a consulta das preferências não é concluída, sem alteração dos registros existentes.

**Continuidade:** passo 2 do fluxo principal, caso o usuário solicite uma nova tentativa. Caso contrário, a consulta permanece interrompida.

#### EX03 - Falha na sincronização

**Origem:** passo 6 do fluxo principal.

**Condição:** a preferência foi gravada localmente, mas ocorre uma falha durante sua sincronização.

1. O sistema identifica a falha na sincronização.
2. O sistema preserva a preferência gravada localmente.
3. O sistema mantém o registro pendente ou com erro de sincronização.
4. O sistema informa: "Preferência salva neste aparelho. Não foi possível sincronizar."
5. O sistema realiza nova tentativa de envio conforme as condições do UC16.

**Resultado:** a preferência local permanece válida e continua sendo aplicada no aparelho, embora a sincronização não tenha sido concluída.

**Continuidade:** passo 7 do fluxo principal, sem aguardar a conclusão da sincronização.

#### EX05 - Acesso a dados de outro usuário

**Origem:** passo 2 do fluxo principal.

**Condição:** são identificadas preferências de notificação que não pertencem ao usuário.

1. O sistema identifica que o acesso não é autorizado.
2. O sistema nega o acesso aos dados (RNF03).
3. O sistema apresenta somente as preferências pertencentes ao próprio usuário.

**Resultado:** nenhuma preferência de outro usuário é disponibilizada ou alterada.

**Continuidade:** passo 2 do fluxo principal, considerando somente as preferências do próprio usuário.

### Regras de funcionamento aplicáveis aos fluxos

- **EX04 - Conflito de sincronização (reclassificado como regra de funcionamento):** o sistema combina alterações em campos diferentes e, no mesmo campo, aplica a alteração mais recente por ordem lógica, conforme a RN07 e o UC16. Após a sincronização, as preferências apresentadas na seção "Notificações" refletem o resultado da resolução. Aplica-se ao passo 6 do fluxo principal.

As condições abaixo representam regras de configuração, emissão de notificações, persistência ou sincronização, e não sequências alternativas de interação. Os identificadores originais são preservados para manter a rastreabilidade.

- **FA02 - Tipo desativado (reclassificado como regra de funcionamento):** o consumo do limite continua sendo calculado (UC09) e os selos continuam sendo concedidos (UC13). Os indicadores e as informações permanecem disponíveis nas telas do aplicativo; apenas a emissão de notificações do tipo desativado é suspensa. Aplica-se aos passos 7 e 9 do fluxo principal.
- **FA03 - Tipo reativado (reclassificado como regra de funcionamento):** o alerta volta a ser emitido na próxima avaliação, se a condição ainda existir e a emissão não estiver registrada no período (RN03, UC05). Para as conquistas, permanecem aplicáveis os critérios de emissão do UC13. Aplica-se ao passo 7 do fluxo principal.
- **FA04 - Alerta de saldo negativo (reclassificado como regra de funcionamento):** permanece ativo e não aparece entre os tipos configuráveis, conforme a RN18. O aviso de saldo negativo dentro do aplicativo independe da permissão de notificações do aparelho. A possibilidade de desativar esse alerta permanece pendente de validação com a cliente. Aplica-se aos passos 2, 7 e 9 do fluxo principal.
- **FA05 - Operação sem sincronização disponível (reclassificado como regra de funcionamento):** a preferência permanece gravada localmente e vale a partir da próxima avaliação de alertas. Sem conta, permanece exclusivamente local. Quando elegível conforme a proposta D27, permanece pendente até a confirmação do servidor, respeitando a RN06, o RF62 e o UC16. Aplica-se aos passos 5, 6 e 7 do fluxo principal.
- **FA07 - Permissão já decidida (reclassificado como regra de funcionamento):** se o usuário já concedeu ou negou a permissão antes, o sistema não volta a solicitá-la no passo 4. Com permissão negada, segue o FA06.
- **FA09 - Restauração das preferências (reclassificado como regra de funcionamento):** ao restaurar os dados da conta em um aparelho novo ou reinstalado (UC16), o sistema recupera as preferências anteriormente sincronizadas. Caso não existam preferências salvas, aplica os valores iniciais definidos na D25. Aplica-se à restauração realizada pelo UC16 e à apresentação das preferências no passo 2 do fluxo principal, conforme a proposta D27.
- **FA10 - Permissão em outro aparelho (reclassificado como regra de funcionamento):** a permissão de notificações do sistema operacional não é sincronizada nem restaurada. Cada aparelho possui sua própria permissão, que deve ser verificada independentemente das preferências recuperadas. Aplica-se aos passos 2, 4 e 8 do fluxo principal e à restauração realizada pelo UC16.
- **FA11 - Sincronização desabilitada (reclassificado como regra de funcionamento):** as preferências continuam funcionando localmente, sem envio ao servidor enquanto a sincronização estiver desabilitada. Aplica-se ao passo 6 do fluxo principal.
- **Estado inicial (D25):** os tipos limite e conquistas começam desativados na primeira utilização do aplicativo. Aplica-se ao passo 2 do fluxo principal e à restauração sem preferências previamente sincronizadas (FA09).
- **Independência entre preferência e permissão:** a preferência escolhida pelo usuário é gravada independentemente da permissão de notificações do aparelho. A emissão pelo sistema operacional exige a preferência ativada e a permissão concedida. Aplica-se aos passos 4, 5, 7 e 8 do fluxo principal e ao FA06.
- **Integridade da gravação:** o sistema somente confirma a alteração após a gravação local bem-sucedida. Uma falha de sincronização não invalida a preferência já gravada localmente (EX01, EX03).
- **Sincronização das preferências (proposta D27):** as preferências do aplicativo integram os dados sincronizados e restaurados da conta, sem incluir as permissões do sistema operacional. A proposta permanece sujeita à validação com a equipe e com a cliente.

### Critérios de aceitação e cenários de teste

Os cenários abaixo representam os resultados esperados, incluindo as propostas da issue #114 que ainda dependem de validação.

| Cenário | Resultado esperado |
| --- | --- |
| Primeira utilização do aplicativo | Os tipos limite e conquistas começam desativados (D25). |
| Ativação de um tipo com permissão concedida | A preferência é salva e as notificações correspondentes podem ser emitidas. |
| Ativação de um tipo com permissão negada | A preferência é salva, mas as notificações do aparelho permanecem bloqueadas. |
| Desativação dos alertas de limite | O consumo continua sendo calculado e apresentado no aplicativo. |
| Desativação dos alertas de conquistas | Selos e pontos continuam sendo concedidos e disponibilizados para consulta. |
| Transição para saldo negativo | O aviso interno permanece ativo, independentemente das preferências e da permissão do aparelho. |
| Alteração sem conta vinculada | A preferência é salva apenas no aparelho. |
| Alteração offline com conta vinculada | A preferência é salva localmente e permanece pendente de envio. |
| Falha na gravação local | A preferência anterior é preservada e o motivo da falha é informado. |
| Falha na sincronização | A preferência local é preservada e o registro permanece pendente ou com erro. |
| Restauração em outro aparelho | As preferências sincronizadas são recuperadas, sem restaurar as permissões do sistema operacional. |
| Restauração sem preferências previamente salvas | São utilizados os valores iniciais definidos na D25. |
| Conflito de sincronização | As alterações são combinadas conforme a RN07. |

### Pontos para validação

- **D25:** a união de aproximação e ultrapassagem em um único tipo e o estado inicial desativado seguem o protótipo e precisam de validação com a cliente.
- **Preferências e sincronização (issue #114):** propõe-se incluir as preferências do aplicativo entre os dados sincronizados e restaurados da conta, sem incluir as permissões do sistema operacional. A proposta deve ser validada com a equipe e com a cliente, considerando a integração com o UC16.
- **Itens do protótipo fora do catálogo:** "Lembrete diário de registro", "Aviso de mês sem movimentação" e "Prazos de metas" não têm requisito e ficam fora do escopo; "Atividade dos grupos" depende do CP7, fora do MVP (D25).

### Dependências planejadas (DoR)

- **Alertas (UC05) e conquistas (UC13):** consomem as preferências pelo contrato `NotificationPreferences.isEnabled(tipo)`, com os tipos `limite` e `conquistas` (D25). Até o UC14 ficar pronto, as duas frentes usam uma versão simulada.
- **Estado inicial:** os dois tipos começam desativados (D25); o valor inicial fica em uma constante única.
- **Sincronização (UC16):** o contrato é o estado de sincronização do registro; a sincronização real da preferência fica como **integração posterior**.
- **Permissão de notificações do aparelho:** o acesso à permissão fica atrás de uma interface (`NotificationPermission`), com versão simulada nos testes. O envio de notificações remotas (push) não faz parte deste caso de uso.

### Requisitos e regras associados

- **Funcionais:** RF58. Relacionados: RF37 e RF38 (UC05), RF46 (UC13), RF62.
- **Não funcionais específicos:** RNF03, RNF14, RNF34, RNF38.
- **Regras de negócio:** RN03, RN06, RN07, RN18.

---



## UC15 - Consultar tutorial inicial

- **Ator principal:** Usuário.
- **Valor:** entender o que o aplicativo faz e o que não faz e aprender, passo a passo, a registrar receitas, despesas e metas e a ler o resumo, em linguagem simples.
- **Requisitos funcionais:** RF55.

### Pré-condições

- A base local está disponível (RN06).
- O tutorial não exige conta, conexão com a internet ou lançamentos financeiros anteriores (FA03, FA05).

#### Condições específicas por operação

- **Abertura automática (A):** corresponde ao primeiro acesso ao aplicativo.
- **Reabertura (B):** o usuário aciona o tutorial pelo menu de ajuda ou pelo atalho do estado vazio do resumo.

### Pós-condições

- **Conclusão do tutorial:** todas as etapas são apresentadas, o tutorial é encerrado, o usuário é direcionado ao resumo inicial e o sistema registra no aparelho que o tutorial já foi oferecido.
- **Tutorial pulado:** o usuário é direcionado ao resumo inicial e o sistema registra que o tutorial já foi oferecido (FA01).
- **Encerramento antecipado:** o tutorial é fechado, os registros financeiros já concluídos são preservados e o sistema registra que o tutorial já foi oferecido (FA02).
- **Reabertura:** o tutorial é disponibilizado desde a primeira etapa.
- **Consulta:** o tutorial em si não altera dados financeiros. Os registros realizados durante as etapas seguem as regras dos casos de uso correspondentes (UC01, UC02, UC12).
- **Falha na abertura:** o aplicativo permanece utilizável e o tutorial pode ser acessado novamente (EX01).
- **Falha ao registrar que o tutorial foi oferecido:** o uso do aplicativo não é interrompido e o tutorial pode ser oferecido novamente no próximo acesso (EX02).
- **Falha no registro financeiro de uma etapa:** nenhuma alteração parcial da operação permanece, e o usuário pode tentar novamente ou avançar para a próxima etapa (EX03).

### Fluxo principal

1. O usuário abre o aplicativo pela primeira vez ou solicita a abertura do tutorial pelo menu de ajuda ou pelo atalho do estado vazio do resumo. No primeiro acesso, segue o fluxo A. Na reabertura, segue o fluxo B.
2. O sistema apresenta o tutorial interativo e o usuário inicia a consulta. Em caso de falha na abertura, segue a EX01.
3. O sistema informa o que o aplicativo faz e o que não faz: organiza e apresenta as informações financeiras, sem aumentar a renda nem garantir a redução de dívidas (RF55).
4. O sistema guia o usuário, etapa por etapa, por:
   - **Registrar receita** (RF07, UC01).
   - **Registrar despesa** (RF15, UC02).
   - **Criar meta financeira** (RF12, UC12).
   - **Ler o resumo inicial** (RF40, UC03).

   O sistema explica em linguagem simples os termos financeiros que aparecem, como saldo, receita, despesa e meta. Quando uma etapa solicitar um registro financeiro, segue o FA04. Na etapa de leitura do resumo, aplica-se a regra de funcionamento FA05. Em caso de falha no registro financeiro de uma etapa, segue a EX03.
5. O usuário consulta as orientações da etapa atual e escolhe avançar para a próxima etapa ou encerrar o tutorial. Caso escolha encerrar antes da última etapa, segue o FA02. Caso ainda existam etapas a apresentar, retorna ao passo 4.
6. Ao concluir a última etapa, o sistema encerra o tutorial e leva o usuário ao resumo inicial.
7. O sistema guarda no aparelho que o tutorial já foi oferecido. Em caso de falha nessa gravação, segue a EX02.
8. O usuário continua utilizando o aplicativo. A consulta do tutorial é concluída.

O tutorial permanece disponível sem conta ou conexão com a internet, conforme a regra de funcionamento FA03.

#### A - Abertura no primeiro acesso

1. O sistema detecta que é o primeiro acesso e oferece o tutorial antes do resumo inicial.
2. O usuário escolhe iniciar o tutorial ou pular. Caso escolha pular, segue o FA01.
3. Caso escolha iniciar, o sistema encaminha o usuário para a apresentação do tutorial.

**Continuidade:** passo 2 do fluxo principal, caso o usuário escolha iniciar o tutorial.

#### B - Reabertura pelo menu de ajuda

1. O usuário aciona "Tutorial" no menu de ajuda, ou o atalho exibido no estado vazio do resumo (UC03, FA02).
2. O sistema identifica a solicitação de reabertura e disponibiliza o tutorial desde a primeira etapa.

**Continuidade:** passo 2 do fluxo principal.

### Fluxos alternativos

#### FA01 - Tutorial pulado no primeiro acesso

**Origem:** A2.

**Condição:** o usuário escolhe não iniciar o tutorial oferecido no primeiro acesso ao aplicativo.

1. O usuário seleciona a opção de pular o tutorial.
2. O sistema encerra a apresentação inicial do tutorial.
3. O sistema direciona o usuário ao resumo inicial.
4. O sistema guarda no aparelho que o tutorial já foi oferecido. Em caso de falha nessa gravação, segue a EX02.
5. O sistema mantém o tutorial disponível no menu de ajuda, sem voltar a oferecê-lo automaticamente quando o registro local tiver sido concluído com sucesso.

**Continuidade:** passo 8 do fluxo principal. A interação com o tutorial é encerrada sem alteração dos dados financeiros.

#### FA02 - Encerramento em uma etapa

**Origem:** passo 5 do fluxo principal.

**Condição:** o usuário deseja encerrar o tutorial antes de concluir todas as etapas.

1. O usuário solicita o encerramento do tutorial.
2. O sistema interrompe a apresentação das etapas restantes.
3. O sistema preserva os registros financeiros já concluídos durante as etapas, conforme as regras dos casos de uso correspondentes (UC01, UC02, UC12).
4. O sistema fecha o tutorial e direciona o usuario ao resumo inicial.
5. O sistema guarda no aparelho que o tutorial já foi oferecido. Em caso de falha nessa gravação, segue a EX02.

**Continuidade:** a interação com o tutorial é encerrada e o usuário pode continuar utilizando o aplicativo. Caso deseje consultar o tutorial novamente, pode acionar o fluxo B.

#### FA04 - Etapa que orienta um registro

**Origem:** passo 4 do fluxo principal.

**Condicao:** a etapa orienta o registro de receita, despesa ou meta.

1. O sistema explica a finalidade do registro e informa se a atividade utiliza dados reais ou apenas um exemplo.
2. Antes de abrir um formulario real, o sistema informa que o salvamento confirmado altera os dados financeiros do usuario.
3. O usuario pode abrir o formulario correspondente ou avancar sem registrar dados.
4. O registro de receita segue o UC01; o registro de despesa segue o UC02; o registro de meta, quando integrado, segue o UC12.
5. O salvamento confirmado segue as validacoes, regras de persistencia e sincronizacao do caso de uso correspondente.
6. Ao salvar com sucesso ou voltar sem salvar, o usuario retorna a mesma etapa do tutorial.
7. Se ocorrer falha no registro, aplica-se a EX03.
8. O usuario pode repetir a atividade, avancar ou encerrar o tutorial.

**Continuidade:** passo 5 do fluxo principal.

**Exemplo guiado:** quando uma etapa for apenas demonstrativa, os valores apresentados nao sao gravados como lancamentos financeiros e nao alteram saldo, metas ou indicadores.

### Exceções

#### EX01 - Falha ao abrir o tutorial

**Origem:** passo 2 do fluxo principal.

**Condição:** ocorre uma falha que impede a abertura do tutorial.

1. O sistema interrompe a tentativa de abertura.
2. O sistema informa: "Não foi possível abrir o tutorial. Tente novamente."
3. O sistema oferece a ação "Tentar novamente".
4. Caso a falha ocorra no primeiro acesso, o sistema permite que o usuário prossiga para o resumo inicial.
5. O sistema mantém o aplicativo utilizável e permite uma nova tentativa de abertura do tutorial.

**Resultado:** a consulta do tutorial não é iniciada, mas o uso das demais funcionalidades do aplicativo não é impedido.

**Continuidade:** passo 1 do fluxo principal, caso o usuário solicite uma nova tentativa. No primeiro acesso, o usuário também pode seguir para o resumo inicial sem concluir o tutorial.

#### EX02 - Falha ao gravar que o tutorial foi oferecido

**Origem:** passo 7 do fluxo principal, passo 4 do FA01 ou passo 5 do FA02.

**Condição:** ocorre uma falha durante a gravação local da informação de que o tutorial já foi oferecido.

1. O sistema identifica a falha na gravação.
2. O sistema não considera concluído o registro local dessa informação.
3. O sistema não interrompe o uso do aplicativo.
4. O sistema preserva os registros financeiros anteriormente concluídos.
5. O tutorial pode ser oferecido novamente no próximo acesso, em decorrência da ausência do registro local.

**Resultado:** a informação de que o tutorial foi oferecido não é gravada com sucesso, mas o usuário continua utilizando o aplicativo normalmente.

**Continuidade:** o usuário segue para o resumo inicial, conforme o tratamento previsto para essa exceção.

#### EX03 - Falha no registro de uma etapa

**Origem:** passo 4 do fluxo principal, durante a execução do FA04.

**Condição:** ocorre uma falha durante o registro de uma receita, despesa ou meta financeira solicitado em uma etapa do tutorial.

1. O caso de uso correspondente identifica e trata a falha conforme suas próprias validações e exceções (UC01, UC02, UC12).
2. O sistema garante que nenhuma alteração parcial da operação afetada permaneça gravada.
3. O sistema preserva os registros financeiros concluídos anteriormente.
4. O sistema permite tentar novamente o registro ou retornar a etapa de origem e avancar sem registrar.

**Resultado:** o registro financeiro afetado não é concluído, sem comprometer os registros anteriores nem impedir a continuidade do tutorial.

**Continuidade:** FA04, caso o usuário escolha tentar novamente o registro; ou passo 5 do fluxo principal, caso escolha avançar ou encerrar o tutorial.

### Regras de funcionamento aplicáveis aos fluxos

As condições abaixo representam regras de disponibilidade, apresentação e persistência do tutorial, e não sequências alternativas de interação. Os identificadores originais são preservados para manter a rastreabilidade.

- **FA03 - Uso offline (reclassificado como regra de funcionamento):** o tutorial funciona sem conexão e sem conta (RN06, RF61). Aplica-se a todo o caso de uso.
- **FA05 - Resumo sem lançamentos (reclassificado como regra de funcionamento):** na etapa de leitura do resumo, o sistema explica cada valor mesmo que ainda seja zero (RF40). Aplica-se ao passo 4 do fluxo principal.
- **Oferta inicial do tutorial:** o sistema oferece automaticamente o tutorial no primeiro acesso. Após a gravação bem-sucedida da informação de que o tutorial já foi oferecido, não volta a apresentá-lo automaticamente. Aplica-se ao fluxo A, ao passo 7 do fluxo principal e aos FA01 e FA02, considerando a possibilidade de falha prevista na EX02.
- **Reabertura do tutorial:** o tutorial permanece disponível no menu de ajuda e no atalho do estado vazio do resumo. A reabertura apresenta o tutorial desde a primeira etapa, conforme a hipótese original, ainda sujeita à validação. Aplica-se ao fluxo B.
- **Preservação dos registros financeiros:** o tutorial em si não altera dados financeiros. Os registros realizados durante as etapas seguem as validações, regras e garantias dos casos de uso correspondentes (UC01, UC02, UC12). O encerramento do tutorial não desfaz registros anteriormente concluídos. Aplica-se aos FA02, FA04 e à EX03.
- **Linguagem simples:** o tutorial explica os termos financeiros e os limites das funcionalidades do aplicativo em linguagem simples, conforme o RF55. Aplica-se aos passos 3 e 4 do fluxo principal.

### Politica proposta para os dados do tutorial

A especificacao adota uma abordagem mista, sujeita a validacao com as clientes e representantes:

| Etapa | Tipo de dado | Efeito esperado |
|---|---|---|
| Apresentacao | Informativo | Nenhuma alteracao financeira |
| Receita | Real, mediante confirmacao | Registro e recalculo conforme UC01 |
| Despesa | Real, mediante confirmacao | Registro e recalculo conforme UC02 |
| Meta | Exemplo guiado ou formulario real integrado | Exemplo sem persistencia; registro real conforme UC12 |
| Resumo | Consulta aos dados existentes | Apresentacao dos indicadores sem criar lancamentos |

O PR #117 documenta a reutilizacao dos formularios de receita e despesa e o uso de exemplo guiado de meta enquanto o UC12 estava pendente. A integracao posterior da etapa de metas deve ser verificada antes de ser considerada concluida.

### Textos propostos para validacao

| Contexto | Texto apresentado |
|---|---|
| Receita | Receita e o dinheiro que voce recebe. Se salvar, o valor sera registrado nas suas financas. |
| Despesa | Despesa e o dinheiro que voce gasta. Se salvar, o valor sera registrado nas suas financas. |
| Meta real | Uma meta ajuda a acompanhar um objetivo financeiro. Se salvar, ela sera criada no aplicativo. |
| Meta demonstrativa | Este e apenas um exemplo. Nenhuma meta sera criada. |
| Resultado do mês | O resultado do mês mostra a diferença entre o que você recebeu e o que gastou no mês. |
| Saldo acumulado | O saldo acumulado mostra quanto dinheiro sobrou somando os meses, a partir do saldo inicial, quando informado. |
| Avancar | Voce pode continuar sem registrar nenhum valor. |
| Encerrar | Os registros que voce ja salvou serao mantidos. |

### Criterios de aceitacao

| ID | Cenario | Resultado esperado |
|---|---|---|
| UC15-CA01 | Primeiro acesso | Tutorial oferecido antes do resumo |
| UC15-CA02 | Pular tutorial | Abre o resumo sem criar registros e guarda a oferta |
| UC15-CA03 | Avancar sem registrar | Proxima etapa apresentada sem alterar dados |
| UC15-CA04 | Salvar receita real | Registro conforme UC01 e retorno a etapa de receita |
| UC15-CA05 | Salvar despesa real | Registro conforme UC02 e retorno a etapa de despesa |
| UC15-CA06 | Consultar exemplo de meta | Nenhuma meta ou lancamento criado |
| UC15-CA07 | Salvar meta real, quando integrada | Registro conforme UC12 e retorno a etapa de meta |
| UC15-CA08 | Voltar do formulario sem salvar | Retorno a etapa de origem sem novo registro |
| UC15-CA09 | Falha no registro | Sem gravacao parcial; permite tentar novamente ou avancar |
| UC15-CA10 | Encerrar antecipadamente | Preserva registros confirmados e abre o resumo |
| UC15-CA11 | Concluir tutorial | Abre o resumo e guarda a oferta localmente |
| UC15-CA12 | Reabrir tutorial | Inicia na primeira etapa sem duplicar registros |
| UC15-CA13 | Usar sem conta e sem internet | Tutorial permanece disponivel |
| UC15-CA14 | Consultar resumo vazio | Explica os indicadores sem criar dados de exemplo |
| UC15-CA15 | Falha ao guardar a oferta | Aplicativo permanece utilizavel conforme EX02 |
| UC15-CA16 | Abrir formulario real | Informa previamente o efeito financeiro do salvamento |

### Pontos para validacao

- Confirmar a politica mista de dados reais e demonstrativos com as clientes e representantes.
- Validar os textos propostos e os termos receita, despesa, resultado do mês, saldo acumulado e meta ([D30](decisoes.md#d30)).
- Confirmar a integracao da etapa de metas com o UC12.
- Verificar em dispositivo real o retorno a etapa de origem apos salvar ou cancelar.
- Confirmar a reabertura desde a primeira etapa, sem retomada automatica.

Os criterios acima representam resultados esperados, nao evidencias de testes executados. A [R09](atas/posts/r09.md) registra a avaliação positiva de Maria Vitória sobre o tutorial opcional. A equipe confirmou a aprovação do UC15 pelas clientes.

### Dependências planejadas (DoR)

- **Telas de destino (UC01, UC02, UC12 e UC03):** o contrato é a lista de rotas de destino de cada etapa (`registrar-receita`, `registrar-despesa`, `criar-meta`, `resumo`), aprovada no início do timebox. As duas frentes usam telas simuladas até os casos de uso correspondentes ficarem prontos; a integração real de cada etapa fica como **integração posterior**.
- **Menu de ajuda e estado vazio do resumo (UC03):** o contrato é o ponto de entrada `abrirTutorial()`, chamado pelos dois.
- **Estado "tutorial já oferecido":** guardado na base local por uma chave única, `tutorialOferecido`; sem dependência de conta.
- **Conteúdo do tutorial:** os textos ficam em um arquivo de conteúdo separado do código, para ajustar sem nova implementação.

### Requisitos e regras associados

- **Funcionais:** RF55. Relacionados: RF07 (UC01), RF15 (UC02), RF12 (UC12), RF40 (UC03), RF61.
- **Não funcionais específicos:** RNF20, RNF34, RNF38.
- **Regras de negócio:** RN06.

---



## UC16 - Acompanhar sincronização

- **Ator principal:** Usuário.
- **Valor:** saber se os dados registrados no aparelho já estão guardados na nuvem e enviá-los na hora, quando quiser.
- **Requisitos funcionais:** RF62, RF59.

### Critérios de aceitação da sincronização (issue #111)

| ID | Cenário | Resultado esperado |
| --- | --- | --- |
| CA-S01 | Uso sem conta com internet | Grava localmente sem envio remoto. |
| CA-S02 | Conta sem sessão válida | Preserva a base local e suspende o envio. |
| CA-S03 | Sessão ativa sem internet | Mantém alterações elegíveis pendentes. |
| CA-S04 | Conta vinculada, e-mail confirmado, sessão válida, internet e envio automático habilitado | Encaminha registros elegíveis para envio. |
| CA-S05 | E-mail não confirmado | Impede sincronização remota. |
| CA-S06 | Envio automático pausado | Preserva pendências sem envio automático. |
| CA-S07 | Envio manual com envio automático pausado | Envia registros elegíveis da conta sem alterar a pausa. |
| CA-S08 | Autorizar adoção inicial | Copia os dados autorizados para o UID, sem duplicidade. |
| CA-S09 | Recusar adoção inicial | Preserva os dados anteriores na base sem conta. |
| CA-S10 | Criar registro após recusar adoção | Grava na base da conta e mantém pendente enquanto o envio estiver pausado. |
| CA-S11 | Encerrar sessão com pendências | Preserva dados e pendências do UID, sem envio remoto. |
| CA-S12 | Entrar em outra conta | Utiliza exclusivamente a base do novo UID. |
| CA-S13 | Falha ou interrupção de envio | Preserva registros locais e permite nova tentativa. |
| CA-S14 | Confirmação pelo servidor | Atualiza o estado dos registros aceitos. |
| CA-S15 | Alterar registro durante envio | Mantém a nova alteração pendente. |
| CA-S16 | Repetir adoção autorizada | Não duplica registros já adotados. |
| CA-S17 | Tentar adotar origem reservada a outro UID | Impede a transferência indevida. |
| CA-S18 | Consultar dados sem conexão | Permite consulta local sem exigir sincronização. |

### Pré-condições

- A base local está disponível (RN06).
- A consulta do estado da sincronização não exige conexão com a internet ou sessão ativa (FA01, FA03).

#### Condições específicas por operação

- **Sincronizar agora (A):** exige conta vinculada, e-mail confirmado, sessão válida e conexão com a internet, independentemente da preferência de envio automático (UC10, RNF02, RF62).
- **Consultar alterações pendentes (B):** utiliza as informações disponíveis na base local.
- **Envio automático (C):** exige conta vinculada, e-mail confirmado, sessão válida, conexão disponível, envio automático habilitado e registros elegíveis pendentes.

### Pós-condições

- **Consulta do estado:** o sistema apresenta as informações disponíveis sobre a sincronização, sem alterar os dados financeiros.
- **Consulta de pendências (B):** o sistema apresenta as alterações ainda não aceitas pelo servidor e os motivos de erro, quando disponíveis.
- **Envio concluído (A e C):** os registros aceitos pelo servidor têm seu estado de envio atualizado e os dados recebidos são tratados conforme a RN07. Os registros ainda não aceitos permanecem pendentes ou com erro, conforme o resultado do envio.
- **Sincronização completa (A e C):** quando, ao fim do envio, não restam alterações pendentes nem registros com erro, a data e a hora da última sincronização são atualizadas e o estado passa a "Sincronizado". Um envio concluído com pendências ou erros não atualiza essa data ([D36](decisoes.md#d36)).
- **Recálculo:** os valores e indicadores afetados pelas alterações recebidas são recalculados conforme as regras vigentes.
- **Ausência de pendências:** o sistema informa que não existem alterações pendentes (FA02).
- **Nova alteração durante o envio:** a alteração permanece pendente para a próxima sincronização (FA05).
- **Sem conexão ou sessão válida:** os dados locais permanecem disponíveis e nenhum novo envio é realizado enquanto as condições necessárias não forem atendidas (FA01, FA03, EX01, EX02).
- **Falha ou interrupção no envio:** os registros não enviados permanecem na base local, pendentes ou com erro, sem perda nem duplicidade (EX03, EX05, RNF26, RNF36).
- **Registro recusado pelo servidor:** o registro permanece na base local com erro de sincronização, sem impedir o processamento dos demais registros (EX04).
- **Saída da área de sincronização:** o envio já iniciado continua em segundo plano (FA07).
- **Restauração:** os dados da conta são recuperados conforme as regras aplicáveis, incluindo a proposta de restauração das preferências de notificações, sem restaurar as permissões do sistema operacional (FA04, D27).

### Fluxo principal

1. O usuário acessa a área "Sincronização".
2. O sistema exibe o estado atual (sincronizado, pendente, sem conexão ou erro) ou a indicação "Sincronizando…", a data e a hora da última sincronização completa e o número de alterações pendentes (RF62), conforme a regra de funcionamento "Estados e mensagens". Aplica as regras de funcionamento FA01, FA02 e FA06, quando pertinentes. Caso não exista conta ou sessão ativa, segue o FA03. Em caso de falha na leitura local, segue a EX07.
3. O usuário consulta as informações apresentadas e pode concluir a interação sem realizar alterações ou escolher uma das operações disponíveis: **sincronizar agora** (A) ou **ver as alterações pendentes** (B).
4. Caso o usuário escolha uma operação, o sistema inicia o fluxo correspondente, respeitando as condições de sincronização.

O envio automático quando as condições da RN06 forem atendidas (C) não depende de uma ação do usuário nem da abertura da área "Sincronização".

#### A - Sincronizar agora (RF62)

1. O usuário aciona "Sincronizar agora", quando a ação estiver disponível.
2. O sistema confirma que há conta vinculada, e-mail confirmado, sessão válida e conexão (RNF02, RF62). Caso não exista conta ou sessão ativa, segue o FA03. Caso a sessão esteja inválida ou expirada, segue a EX02. Caso não haja conexão, segue a EX01.
3. O sistema envia as alterações pendentes ao Cloud Firestore, pelo SDK oficial e com conexão protegida (RNF19, RNF30), e aplica cada alteração de forma idempotente (RNF36). Durante o envio, aplica a regra de funcionamento FA06. Caso ocorra uma falha no envio, segue a EX03. Caso um registro seja recusado pelo servidor, segue a EX04. Caso o envio seja interrompido, segue a EX05. Caso seja identificado acesso a dados de outro usuário, segue a EX08.
4. O sistema combina as alterações recebidas com as locais conforme a RN07 e recalcula saldos, totais, progresso, pontos e selos válidos. Para o UC13, combina também o histórico de desbloqueio da conta e preserva a data conhecida mais antiga por selo. A retirada de selos e pontos é refletida após aplicar as alterações nos lançamentos e nas metas. Caso sejam identificadas alterações conflitantes, aplica a regra de funcionamento EX06. Caso seja identificado acesso a dados de outro usuário, segue a EX08.
5. O sistema atualiza o estado de envio dos registros e o estado geral da sincronização conforme o resultado da operação. Somente quando não restam alterações pendentes nem registros com erro, registra a data e a hora da sincronização completa. Caso novas alterações tenham sido realizadas durante o envio, aplica a regra de funcionamento FA05.
6. O sistema apresenta o estado "Sincronizado" somente quando não houver alterações pendentes nem registros com erro. Caso existam alterações pendentes ou registros recusados, mantém o estado "Pendente" ou "Erro de sincronização", com o número de pendências, e apresenta as informações previstas na regra de funcionamento FA05 e na EX04.
7. O usuário consulta o resultado da sincronização. Caso deseje consultar os registros pendentes ou com erro, segue o fluxo B. Caso contrário, a interação é concluída.

Durante o envio, caso o usuário saia da área "Sincronização", segue o FA07.

#### B - Ver alterações pendentes (RF62, RF59)

1. O usuário aciona "Alterações pendentes".
2. O sistema lista as alterações ainda não aceitas pelo servidor, com o tipo de registro (lançamento, categoria, meta e outros), a operação (criação, edição ou exclusão) e o estado de envio de cada uma (RF59). Caso não existam alterações pendentes nem registros com erro, aplica a regra de funcionamento FA02. Em caso de falha na leitura local, segue a EX07. Caso seja identificado acesso a dados de outro usuário, segue a EX08.
3. O usuário consulta a lista de alterações pendentes. Caso deseje consultar o motivo de um erro ou realizar uma nova tentativa de envio, segue o FA08. Caso contrário, a consulta é concluída sem alteração dos dados financeiros.

#### C - Enviar automaticamente quando as condições forem atendidas (RF59, RF62)

1. O sistema identifica que existem registros pendentes guardados no aparelho, pertencentes ao UID autorizado, decorrentes de operações locais ainda não confirmadas pelo servidor, conforme a RN06.
2. Quando as condições de envio automático da RN06 forem restabelecidas, o sistema verifica as condições necessárias para o envio, incluindo a existência de sessão válida. Caso as condições não sejam atendidas, aplica as regras de funcionamento FA01 e FA03 ou o tratamento da EX02, conforme a situação. Quando as condições forem atendidas, o sistema envia os registros pendentes ao Cloud Firestore, sem perda nem duplicidade (RNF26, RNF36). Em caso de falha no envio, segue a EX03. Caso um registro seja recusado pelo servidor, segue a EX04. Caso o envio seja interrompido, segue a EX05. Caso seja identificado acesso a dados de outro usuário, segue a EX08.
3. O sistema trata as alterações recebidas e os conflitos conforme as regras do passo A4, incluindo os recálculos aplicáveis e a regra de funcionamento EX06.
4. O sistema atualiza o estado de envio de cada registro e o estado geral da sincronização, conforme as regras dos passos A5 e A6. Caso novas alterações tenham sido realizadas durante o envio, aplica a regra de funcionamento FA05.
5. O sistema disponibiliza as informações atualizadas para consulta na área "Sincronização". A operação automática é concluída sem exigir uma ação adicional do usuário.

### Fluxos alternativos

#### FA03 - Sem conta ou sem sessão

**Origem:** passo 2 do fluxo principal, A2 ou C2.

**Condição:** não existe conta vinculada ou sessão ativa que permita a sincronização.

1. O sistema identifica que as condições de autenticação necessárias para a sincronização não estão atendidas.
2. O sistema informa que a sincronização está inativa e que os dados locais continuam disponíveis no aparelho.
3. O sistema não realiza novos envios (RNF02, RF61).
4. Quando o usuário estiver consultando a área "Sincronização", o sistema oferece as opções de entrar ou criar uma conta (UC10).
5. O usuário pode escolher uma operação de autenticação ou continuar utilizando o aplicativo localmente.

**Continuidade:** UC10, caso o usuário escolha entrar ou criar uma conta. Após a autenticação, a consulta pode ser retomada no passo 2 do fluxo principal. No envio automático, a operação permanece suspensa até que as condições necessárias sejam atendidas.

#### FA04 - Aparelho novo ou reinstalado

**Origem:** UC10, FA02, após o início de uma sessão válida em aparelho novo ou reinstalado.

**Condição:** o usuário entra em sua conta e existem dados disponíveis para restauração no Cloud Firestore.

1. O sistema identifica a necessidade de restaurar os dados da conta.
2. O sistema solicita os dados vinculados à conta no Cloud Firestore (RNF40).
3. O sistema apresenta o andamento da restauração na área "Sincronização".
4. O sistema aplica os dados recebidos conforme as regras de combinação e recálculo previstas no passo A4.
5. Conforme a proposta D27, o sistema restaura as preferências de notificações anteriormente sincronizadas (UC14, FA09).
6. O sistema não restaura as permissões de notificações do sistema operacional, que são específicas de cada aparelho (UC14, FA10).
7. O sistema atualiza as informações disponíveis sobre a sincronização, respeitando o resultado da restauração.

**Continuidade:** passo 2 do fluxo principal, caso o usuário consulte a área "Sincronização". O usuário também pode continuar a interação iniciada no UC10.

**Pendência de validação:** a inclusão das preferências de notificações entre os dados restaurados permanece vinculada à proposta D27.

#### FA07 - Saída da área durante a sincronização

**Origem:** durante a execução do fluxo A ou durante a consulta de uma sincronização automática em andamento.

**Condição:** o usuário sai da área "Sincronização" enquanto existe um envio em andamento.

1. O usuário sai da área "Sincronização".
2. O sistema mantém o envio em andamento em segundo plano.
3. O usuário continua utilizando as demais funcionalidades do aplicativo.
4. Ao concluir o processamento, o sistema atualiza o estado de envio dos registros e o estado geral da sincronização, conforme as regras aplicáveis.

**Continuidade:** o envio continua a partir da etapa em que se encontrava. Caso o usuário retorne à área "Sincronização", segue o passo 2 do fluxo principal.

**Resultado:** sair da área não representa o cancelamento do envio.

#### FA08 - Consultar motivo do erro ou tentar novamente

**Origem:** B3 ou EX04.

**Condição:** existe uma alteração com erro de sincronização e o usuário deseja consultar seu motivo ou solicitar uma nova tentativa de envio.

1. O usuário seleciona uma alteração com erro.
2. O sistema apresenta o motivo do erro em linguagem compreensível (RNF14).
3. O sistema disponibiliza a ação "Tentar de novo".
4. O usuário pode concluir a consulta do erro ou solicitar uma nova tentativa.
5. Caso solicite uma nova tentativa, o sistema verifica as condições necessárias para a sincronização.

**Continuidade:** A2, caso o usuário solicite uma nova tentativa de envio. Caso deseje apenas consultar o motivo do erro, retorna ao passo B3.

### Exceções

#### EX01 - Sem conexão ao sincronizar

**Origem:** A2.

**Condição:** o usuário solicita a sincronização, mas não existe conexão com a internet.

1. O sistema identifica a ausência de conexão.
2. O sistema não inicia o envio dos registros.
3. O sistema preserva as alterações guardadas no aparelho.
4. O sistema informa: "Sem conexão. Suas alterações continuam guardadas no aparelho e serão enviadas quando a conexão voltar." Quando o envio automático estiver pausado, informa: "Sem conexão. Suas alterações continuam guardadas no aparelho."
5. O sistema apresenta o estado "sem conexão".

**Resultado:** a sincronização solicitada não é iniciada e os dados locais permanecem disponíveis.

**Continuidade:** passo 2 do fluxo principal. Quando a conexão voltar e as demais condições forem atendidas, o envio poderá ser realizado pelo fluxo C.

#### EX02 - Sessão inválida ou expirada

**Origem:** A2 ou C2.

**Condição:** a sessão necessária para a sincronização está inválida ou expirada.

1. O sistema identifica que a sessão não permite a sincronização.
2. O sistema suspende a sincronização, sem bloquear o acesso aos dados locais (RNF02).
3. O sistema informa: "Sua sessão expirou. Entre novamente para sincronizar."
4. O sistema permite que o usuário realize uma nova autenticação.

**Resultado:** nenhum novo envio é realizado enquanto não existir uma sessão válida. Os dados locais são preservados.

**Continuidade:** UC10, fluxo B, caso o usuário escolha entrar novamente. Após a autenticação, retorna ao passo 2 do fluxo principal, e a sincronização pode ser retomada conforme as condições aplicáveis.

#### EX03 - Falha no envio

**Origem:** A3 ou C2.

**Condição:** ocorre uma falha durante o envio dos registros ao servidor.

1. O sistema identifica a falha no envio.
2. O sistema interrompe a tentativa afetada.
3. O sistema mantém os registros não enviados na base local.
4. O sistema atualiza o estado da sincronização para "erro".
5. O sistema informa: "Não foi possível sincronizar. Suas alterações continuam guardadas no aparelho."
6. O sistema disponibiliza a ação "Tentar de novo".

**Resultado:** os registros não enviados permanecem disponíveis localmente, sem perda dos dados.

**Continuidade:** passo 2 do fluxo principal. Caso o usuário solicite uma nova tentativa, segue A2, verificando novamente as condições de sincronização.

#### EX04 - Registro recusado pelo servidor

**Origem:** A3 ou C2.

**Condição:** o servidor recusa um registro durante a validação pelas Firebase Security Rules (RNF04).

1. O sistema identifica o registro recusado.
2. O sistema mantém o registro na base local com erro de sincronização.
3. O sistema registra a recusa e apresenta, junto ao registro: "As regras de acesso do servidor recusaram este registro. Confira os dados e tente de novo." (RNF14).
4. O sistema continua processando os demais registros, sem bloquear todo o envio.
5. O sistema atualiza os estados de envio conforme os resultados obtidos.
6. O sistema não apresenta o estado "Sincronizado" enquanto existirem registros com erro.

**Resultado:** o registro recusado permanece disponível localmente, com erro de sincronização, e os demais registros podem ser processados normalmente.

**Continuidade:** A3 ou C2, para processamento dos demais registros. Após o processamento, segue A4 ou C3, conforme a origem, para aplicar as alterações recebidas e realizar os recálculos antes da atualização dos estados de sincronização. O usuário pode consultar o motivo da recusa pelo fluxo B e pelo FA08.

#### EX05 - Interrupção durante o envio

**Origem:** A3 ou C2.

**Condição:** ocorre uma interrupção que impede a conclusão do envio em andamento.

1. O sistema identifica a interrupção e informa: "O envio foi interrompido. Os registros pendentes serão reenviados na próxima tentativa."
2. O sistema preserva os registros locais e as informações disponíveis sobre o envio.
3. O sistema mantém os registros ainda não aceitos disponíveis para uma nova tentativa.
4. Na próxima tentativa, o sistema reenvia os registros necessários, sem duplicar aqueles que já foram aceitos pelo servidor (RNF26, RNF36).

**Resultado:** a interrupção não provoca perda nem duplicidade dos registros.

**Continuidade:** A2, quando o usuário solicitar uma nova tentativa, ou C2, quando as condições para o envio automático forem novamente atendidas.

#### EX07 - Falha na leitura local

**Origem:** passo 2 do fluxo principal ou B2.

**Condição:** ocorre uma falha durante a leitura das informações locais de sincronização.

1. O sistema interrompe o carregamento das informações afetadas.
2. O sistema informa: "Não foi possível carregar o estado da sincronização. Tente novamente."
3. O sistema oferece a ação "Tentar novamente".

**Resultado:** a consulta afetada não é concluída, sem alteração dos registros financeiros existentes.

**Continuidade:** passo 1 do fluxo principal, caso o usuário solicite uma nova tentativa. Caso contrário, a consulta permanece interrompida.

#### EX08 - Acesso a dados de outro usuário

**Origem:** A3, A4, B2, C2 ou C3.

**Condição:** é identificado um registro que não pertence ao usuário autenticado.

1. O sistema identifica que o acesso ao registro não é autorizado.
2. O sistema nega o acesso aos dados (RNF03).
3. O sistema não envia, recebe ou disponibiliza o registro não autorizado.
4. O sistema preserva o isolamento dos dados pertencentes a cada usuário.

**Resultado:** nenhum dado de outro usuário é disponibilizado ou incorporado à base do usuário atual.

**Continuidade:** passo 2 do fluxo principal, considerando somente os dados autorizados. No envio automático, a operação afetada é interrompida.

### Regras de funcionamento aplicáveis aos fluxos

As condições abaixo representam regras de disponibilidade, apresentação, integridade ou sincronização, e não sequências alternativas de interação. Os identificadores originais são preservados para manter a rastreabilidade.

- **FA01 - Sem conexão (reclassificado como regra de funcionamento):** o estado é "sem conexão"; as alterações continuam guardadas no aparelho e o usuário continua operando normalmente (RN06, RNF34). Aplica-se ao passo 2 do fluxo principal e aos fluxos A e C, considerando a EX01 quando houver uma tentativa manual de envio.
- **FA02 - Nada pendente (reclassificado como regra de funcionamento):** quando não existem alterações pendentes nem registros com erro, a lista informa "Nenhuma alteração pendente." O estado "sincronizado" é apresentado quando as condições de sincronização estiverem atendidas. A ausência de pendências não substitui as informações sobre ausência de conta, sessão ou conexão. Aplica-se ao passo 2 do fluxo principal, A6 e B2.
- **FA05 - Alteração feita durante a sincronização (reclassificado como regra de funcionamento):** o sistema inclui a alteração na próxima sincronização e mantém seu estado "pendente" até que seja processada. Aplica-se aos passos A5, A6 e C4.
- **FA06 - Operação em andamento (reclassificado como regra de funcionamento):** durante o envio, o sistema mostra um indicador de progresso e desativa a ação "Sincronizar agora" até terminar. Aplica-se ao passo 2 do fluxo principal e durante a execução dos fluxos A e C.
- **EX06 - Conflito de sincronização (reclassificado como regra de funcionamento):** o sistema aplica a RN07 para combinar alterações. Alterações em campos diferentes são combinadas; no mesmo campo, prevalece a alteração mais recente por ordem lógica; em edição contra exclusão, a exclusão prevalece. Os valores derivados são recalculados com os dados resultantes. Aplica-se aos passos A4 e C3. A resolução de um conflito conforme a RN07 não representa, por si só, uma falha que impeça a conclusão da sincronização.
- **Condições de envio:** seguir a RN06 e o RF62. O envio manual exige conta vinculada, e-mail confirmado, sessão válida e conexão. O envio automático exige adicionalmente sua habilitação. A consulta local independe dessas condições. Aplica-se aos fluxos A, B e C.
- **Integridade e idempotência:** a sincronização deve preservar os dados locais e evitar perda ou duplicidade de registros, inclusive em caso de falha, interrupção ou nova tentativa (RNF26, RNF36). Aplica-se aos passos A3 e C2 e às EX03 e EX05.
- **Resultado da sincronização:** o sistema apresenta o estado "Sincronizado" somente quando não houver alterações pendentes nem registros com erro. Os registros não aceitos pelo servidor mantêm o estado correspondente. Aplica-se aos passos A5, A6 e C4.
- **Estados e mensagens ([D36](decisoes.md#d36)):** o estado apresentado segue a tabela abaixo. Aplica-se ao passo 2 do fluxo principal, aos fluxos A, B e C e às exceções.

| Situação | Estado ou indicação apresentada | Mensagem |
| --- | --- | --- |
| Sem conta ou sem sessão | "Sincronização inativa", sem o estado "Pendente" | "A sincronização está inativa. Seus dados estão só neste aparelho." |
| Sessão expirada | "Pendente" | "Sua sessão expirou. Entre novamente para sincronizar." (EX02) |
| Envio em andamento | "Sincronizando…" | Indicador de progresso; "Sincronizar agora" desativado (FA06). |
| Sem conexão | "Sem conexão" | Mensagem da EX01. |
| Alterações não confirmadas, inclusive as feitas durante o envio, ou nenhuma sincronização completa | "Pendente" | Número de pendências. |
| Falha no envio ou interrupção | "Erro de sincronização" | Mensagens da EX03 ou da EX05, com a ação "Tentar de novo". |
| Registro recusado pelo servidor | "Erro de sincronização" | Mensagem da EX04, junto ao registro. |
| Nenhuma pendência nem erro, após sincronização completa | "Sincronizado" | Data e hora da última sincronização completa; a lista informa "Nenhuma alteração pendente." |

**Situação da #152:** na `main`, a tela dedicada renderiza o estado retornado pela consulta local e, sem sessão, acrescenta a mensagem de sincronização inativa. Quando a consulta retorna `pendente`, ambos aparecem. O teste sem sessão cobre as ações de entrar, criar conta e repetir a leitura local. Falta verificar que a indicação «Sincronização inativa» aparece e que «Pendente» fica ausente nesse cenário. [Tela do UC16](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/blob/8a26cb26b5a2132dac3b9dd529a5d6e0cfc1a8c5/mobile/src/app/sincronizacao.tsx) · [Teste da tela](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/blob/8a26cb26b5a2132dac3b9dd529a5d6e0cfc1a8c5/mobile/tests/screens/sincronizacao/Sincronizacao.test.tsx)

- **Registro recusado:** o usuário pode solicitar uma nova tentativa (FA08) ou corrigir o registro pela tela do próprio registro, o que gera uma nova alteração pendente. O descarte da alteração local não é oferecido, para não haver perda de dados ([D36](decisoes.md#d36)). Aplica-se à EX04 e ao FA08.
- **Novas tentativas automáticas:** o envio é tentado novamente ao entrar na conta, ao voltar o aplicativo para o primeiro plano, ao restabelecer a conexão e, depois de uma falha, a cada 30 segundos enquanto o aplicativo estiver aberto, sem duplicar registros já aceitos (RNF26, RNF36, [D36](decisoes.md#d36)). Aplica-se ao fluxo C e às EX03 e EX05.
- **Restauração em aparelho com dados locais:** os dados do modo sem conta permanecem separados e só entram na conta por adoção autorizada (RN06). Se a base da mesma conta já existir no aparelho, os dados recebidos são combinados com os locais conforme a RN07, sem duplicar registros. As bases de outras contas não são alteradas ([D36](decisoes.md#d36)). Aplica-se ao FA04 e ao passo A4.
- **Recálculo dos valores derivados:** saldos, totais, progresso, pontos e selos válidos são recalculados com os dados resultantes da sincronização, conforme a RN07 e as regras dos casos de uso correspondentes. Aplica-se aos passos A4 e C3.
- **Histórico de desbloqueio (D28, UC13):** o sistema combina o histórico da mesma conta, preservando a data conhecida mais antiga por selo. A retirada de selos e pontos é refletida após aplicar as alterações nos lançamentos e nas metas. Aplica-se aos passos A4 e C3.
- **Preferências de notificações (proposta D27):** a restauração inclui as preferências anteriormente sincronizadas, mas não as permissões de notificações do sistema operacional, que são específicas de cada aparelho. Aplica-se ao FA04, em conjunto com o UC14.

### Pontos para validação

- **Estados, mensagens e resultado parcial ([D36](decisoes.md#d36)):** validar os estados e as indicações complementares, a regra da última sincronização completa, a correção sem descarte dos registros recusados e os textos das mensagens.
- **Aparelho único (RNF40):** com uso em um só aparelho, a sincronização serve de cópia e restauração; o texto mantém a RN07 para conflitos, mas não há desempate entre aparelhos.
- **Situação da implementação:** sem conta, o aplicativo apresenta o estado "Pendente" junto com a mensagem de sincronização inativa; a proposta é apresentar apenas a indicação "Sincronização inativa".

### Dependências planejadas (DoR)

- **Sessão (UC10):** o contrato é o `SessionState`, aprovado no início do timebox; as duas frentes usam uma sessão simulada até o UC10 ficar pronto.
- **Projeto Firebase (acessos e ambientes):** o desenvolvimento e os testes usam o Firebase Emulator Suite (RNF30); nenhuma tarefa depende do projeto de produção.
- **Registros pendentes (UC01, UC02, UC06, UC12, UC14):** o contrato é o campo de estado de sincronização de cada registro e a fila de pendências (`SyncService`: `getStatus`, `pendingChanges`, `syncNow`, `onStatusChange`). Os casos de uso que gravam registros preenchem esse contrato; os testes usam registros de exemplo.
- **Resolução de conflitos (RN07):** o contrato é a função compartilhada de combinação de alterações por campo, com a ordem lógica (relógio lógico híbrido). Até existir, usa-se uma versão simulada; a verificação com duas réplicas reais fica como **integração posterior**.
- **Estados do RF62 e motivos de erro:** definidos na proposta [D36](decisoes.md#d36).

### Requisitos e regras associados

- **Funcionais:** RF62, RF59. Relacionados: RF07 e RF15 (UC01 e UC02), RF01, RF02 e RF06 (UC10), RF61.
- **Não funcionais específicos:** RNF02, RNF03, RNF04, RNF14, RNF19, RNF20, RNF26, RNF30, RNF34, RNF35, RNF36, RNF38, RNF40.
- **Regras de negócio:** RN06, RN07.

</div>



## Histórico de versões

| Versão | Data | Descrição | Autor |
|---|---|---|---|
| 1.0 | 27/10/2026 | Adiciona UC01 | Natan França |
| 1.1 | 27/10/2026 | Atualiza UC01 | Natan França |
| 1.2 | 27/10/2026 | Remove texto redundante | Natan França |
| 1.3 | 27/10/2026 | Adiciona UC02 | Natan França |
| 1.4 | 27/10/2026 | Adiciona UC03 | Natan França |
| 1.5 | 27/10/2026 | Adiciona UC04 | Natan França |
| 1.6 | 27/10/2026 | Altera símbolo do UC04 | Natan França |
| 1.7 | 27/10/2026 | Adiciona UC05 | Natan França |
| 1.8 | 28/10/2026 | Atualiza os casos de uso com o RNF38 | Natan França |
| 1.9 | 31/10/2026 | Ajusta RNFs à arquitetura com Firebase e app móvel | Bruno Duarte |
| 1.10 | 31/10/2026 | Adiciona mais detalhes aos casos de usos 1-5 | Natan França |
| 1.11 | 31/10/2026 | Adiciona consulta rápida de requisitos e plugins de navegação | Bruno Duarte |
| 1.12 | 01/11/2026 | Adiciona mais detalhes ao uc02 | Natan França |
| 1.13 | 01/11/2026 | Adiciona mais detalhes ao uc03 | Natan França |
| 1.14 | 03/11/2026 | Inclui o histórico de versões | Bruno Duarte |
| 1.15 | 07/11/2026 | Ajusta a validação dos UC01 e UC02 à gravação local e retira o RNF06, fundido ao RNF35 (issue #21) | Dante Scarpati |
| 1.16 | 26/11/2026 | Alinha o UC14 ao protótipo do Perfil: seção de notificações, tipos "limite" e "conquistas", estado inicial desativado e pedido de permissão do aparelho na primeira ativação (D25) | Bruno Duarte |
| 1.17 | 27/11/2026 | Revisa o tratamento de falhas parciais na edição do perfil (UC11, issue #110) | Evellyn Rocha |
| 1.18 | 27/11/2026 | Revisa o comportamento inicial, a abrangência, a sincronização e a restauração das preferências de notificações (issue #114) | Evellyn Rocha |
| 1.19 | 27/11/2026 | Alinha o fluxo de exclusão e os cenários do UC11 à D29 | Equipe UniCash |
| 1.20 | 29/11/2026 | Revisa as pré e pós-condições dos UC01 a UC16, diferenciando operações, situações sem dados, resultados esperados e garantias de falha (issue #102) | Evellyn Rocha |
| 1.21 | 29/11/2026 | Compatibiliza os fluxos principais dos UC01, UC02, UC12 e UC16 com as garantias de falha e os resultados das operações (issue #102) | Evellyn Rocha |
| 1.22 | 29/11/2026 | Reestrutura os fluxos principais, alternativos e de excecao dos UC01 a UC16, indicando origens, condicoes, continuidades e resultados, e diferenciando regras de funcionamento de fluxos de interacao (issue #101) | Evellyn Rocha |
| 1.23 | 29/11/2026 | Revisa o diagrama dos 16 casos de uso, delimita seu escopo, identifica a notação Mermaid e justifica os relacionamentos (issue #99) | Evellyn Rocha |
| 1.24 | 29/11/2026 | Revisa a delimitacao e justifica o agrupamento dos UC01, UC02, UC06, UC10, UC11 e UC12 (issue #100) | Evellyn Rocha |
| 1.25 | 29/11/2026 | Completa a especificacao do tutorial inicial e seus criterios de aceitacao (issue #115) | Evellyn Rocha |
| 1.26 | 29/11/2026 | Uniformiza as condicoes de sincronizacao dos casos de uso e inclui criterios de aceitacao (issue #111) | Evellyn Rocha |
| 1.27 | 30/11/2026 | Distingue resultado do mês, saldo anterior e saldo acumulado no UC03, UC04, UC08, UC13 e UC15, conforme a proposta D30 (issue #103) | Dante Scarpati |
| 1.28 | 30/11/2026 | Define, no UC05 e no UC09, o limite percentual em mês sem receitas, a fronteira de 100%, a reemissão de alertas e os indicadores sem dependência de cores; restringe o UC09 aos limites de categoria (issue #113) | Dante Scarpati |
| 1.29 | 30/11/2026 | Define, no UC01 e no UC02, as datas inexistentes nas recorrências e a edição de séries com ocorrências alteradas; inclui os lançamentos previstos no UC01, UC02, UC03, UC05 e UC09 (issue #104) | Dante Scarpati |
| 1.30 | 30/11/2026 | Atualiza o UC12 com as regras de cálculo, situações e conclusão das metas da RN22, as mensagens de validação implementadas e as dependências resolvidas (issue #106) | Dante Scarpati |
| 1.31 | 30/11/2026 | Atualiza o UC10, e a validade das ligações no UC11, com a proposta D34 e a RN23: e-mail na conta opcional, política de senha, validade das ligações sem prazo fixo, falha parcial no cadastro e dados locais (issue #108) | Dante Scarpati |
| 1.32 | 30/11/2026 | Inclui no UC11 os estados, as mensagens e a comunicação da exclusão de conta e a situação da implementação; inclui no UC10 a EX14, conta com exclusão em andamento (issue #109) | Dante Scarpati |
| 1.33 | 30/11/2026 | Define no UC16 os estados e as mensagens da sincronização, a diferença entre envio concluído e sincronização completa, a correção de registros recusados, as novas tentativas e a restauração em aparelho com dados locais (issue #112) | Dante Scarpati |
| 1.34 | 30/11/2026 | Registra as evidencias de implementacao do UC03, os incrementos posteriores e as pendencias de validacao (issue #89) | Evellyn Rocha |
| 1.35 | 30/11/2026 | Detalha exclusao de categorias, efeitos historicos, integridade e criterios de aceitacao (issue #105) | Evellyn Rocha |
| 1.36 | 30/11/2026 | Detalha conclusao de metas, selos, pontuacao e 22 criterios de aceitacao (issue #107) | Evellyn Rocha |
| 1.37 | 30/11/2026 | Complementa vinculos de recorrencia e rastreabilidade (issue #116) | Evellyn Rocha |
| 1.38 | 01/12/2026 | Atualiza no UC11 a situação da exclusão de conta após o PR #137 e registra o prazo de 30 dias aceito na R10 (issue #109) | Dante Scarpati |
| 1.39 | 01/12/2026 | Registra no UC04 e no UC14 a confirmação, na R10, de que o alerta de saldo negativo fica sempre ligado (issue #103) | Dante Scarpati |
| 1.40 | 01/12/2026 | Atualiza o FA04 do UC05 para a regra de nova travessia, conforme a R10 e a D31 (issue #113) | Dante Scarpati |
| 1.41 | 01/12/2026 | Atualiza o UC12 para a meta de gasto sobre o total de despesas e as duas formas de registrar o valor guardado, conforme a R10 (issue #106) | Dante Scarpati |
| 1.42 | 01/12/2026 | Registra no UC03 a preferência pelo calendário manifestada na R10 | Dante Scarpati |
| 1.43 | 08/12/2026 | Detalha no UC11 as evidências e pendências da exclusão de conta (#151). | Equipe UniCash |
| 1.44 | 08/12/2026 | Esclarece as condições de entrada e reutilização do e-mail após o pedido de exclusão. | Equipe UniCash |
| 1.45 | 08/12/2026 | Registra o processamento confirmado da fila de exclusão no Firebase real (#151). | Equipe UniCash |
| 1.46 | 08/12/2026 | Distingue o comportamento da main do esperado para a tela sem sessão no UC16 (#152). | Equipe UniCash |
| 1.49 | 08/12/2026 | Substitui o diagrama Mermaid por PlantUML/SVG em notação UML, remove as relações formais sem justificativa semântica e registra a revisão dos relacionamentos e das associações dos 16 UCs (issue #176) | Leonardo Ramiro Alves de Oliveira |

> **Ordenação das versões:** a base usa 1.43 a 1.46 para as issues #151 e #152. O PR #177 usa 1.43 no texto atual; o PR #182 também usa 1.43 para a #175, em conflito com o #177. Os dois precisarão ser renumerados na integração. O PR #181 usa 1.48. A #176 usa 1.49 para não criar versão duplicada; nenhum dos PRs publicados usa esse número. A ordem final depende da integração dos PRs.
