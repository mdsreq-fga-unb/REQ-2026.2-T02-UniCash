# Requisitos Funcionais

Os requisitos funcionais descrevem os comportamentos e funcionalidades que o usuário poderá executar ou observar no sistema.

**Premissa de escopo:** os lançamentos são inseridos de forma declarativa pelo usuário, manualmente. Não há integração por API com bancos ou cartões de crédito.

## Características de Produto

| Código | Característica |
|---|---|
| CP1 | Gestão de movimentações financeiras |
| CP2 | Organização e análise dos gastos |
| CP3 | Planejamento financeiro pessoal |
| CP4 | Visualização da situação financeira |
| CP5 | Gestão da identidade do usuário |
| CP6 | Suporte ao uso e operação |
| CP7 | Colaboração em grupo de amigos ou família |
| CP8 | Engajamento e incentivo ao cumprimento de metas |

## Situação dos requisitos { #situacao-dos-requisitos }

A coluna **Origem** aponta a ata em que o requisito surgiu ou foi alterado e a decisão que o motivou, registrada no [Registro de decisões](decisoes.md). [R04](atas/posts/r04.md) indica a primeira versão consolidada pela equipe, quando não houve reunião específica de origem.

A coluna **Situação** separa o que está valendo do que ainda é proposta:

| Situação | Significado |
|---|---|
| **Proposto** | Incluído pela equipe e ainda não confirmado com a cliente. Consta em [Pontos para validação](#pontos-para-validacao). |
| **Vigente** | Integra o escopo atual e não tem pendência de confirmação. |
| **Entregue** | Implementado no aplicativo e aceito conforme a [Definition of Done](dor_dod.md). Nenhum requisito está nesta situação ainda. |
| **Retirado** | Fundido a outro requisito ou removido do escopo. O código não é reutilizado e fica na tabela de requisitos retirados. |

A inclusão no MVP é uma informação à parte, registrada no [Escopo do MVP](mvp.md).

## Requisitos Funcionais

A tabela está ordenada por Característica de Produto.

| Código | Nome e descrição | Característica de Produto | Origem | Situação |
|---|---|---|---|---|
| <span id="rf07"></span>**RF07** | **Registrar receita:** Permitir informar valor, data, título, descrição opcional e recorrência opcional para uma receita (RN08, RN10, RN19); validar e salvar o lançamento. | CP1 | [R01](atas/posts/r01.md), [R03](atas/posts/r03.md) | Vigente |
| <span id="rf08"></span>**RF08** | **Consultar receitas:** Exibir as receitas registradas pelo usuário, com consulta por período e detalhe de cada lançamento. | CP1 | [R03](atas/posts/r03.md) | Vigente |
| <span id="rf09"></span>**RF09** | **Editar receita:** Permitir alterar os dados de uma receita existente e recalcular os totais afetados após salvar. | CP1 | [R04](atas/posts/r04.md) | Vigente |
| <span id="rf10"></span>**RF10** | **Excluir receita:** Permitir remover uma receita mediante confirmação e atualizar os totais relacionados. | CP1 | [R04](atas/posts/r04.md) | Vigente |
| <span id="rf15"></span>**RF15** | **Registrar despesa:** Permitir informar valor, data, título, descrição opcional, categoria opcional, classificações opcionais (fixa ou variável, essencial ou não essencial, RN13) e recorrência opcional para uma despesa (RN08, RN10, RN19); validar e salvar o lançamento. | CP1 | [R01](atas/posts/r01.md), [R03](atas/posts/r03.md) | Vigente |
| <span id="rf16"></span>**RF16** | **Consultar despesas:** Exibir as despesas registradas pelo usuário, com consulta por período, categoria e detalhe. | CP1 | [R03](atas/posts/r03.md) | Vigente |
| <span id="rf17"></span>**RF17** | **Editar despesa:** Permitir alterar os dados de uma despesa existente e salvar as mudanças após a validação. | CP1 | [R04](atas/posts/r04.md) | Vigente |
| <span id="rf18"></span>**RF18** | **Excluir despesa:** Permitir remover uma despesa mediante confirmação e atualizar os cálculos dependentes. | CP1 | [R04](atas/posts/r04.md) | Vigente |
| <span id="rf21"></span>**RF21** | **Importar extrato bancário:** Permitir selecionar um arquivo de extrato em um dos formatos aceitos (RN05), apresentar prévia dos lançamentos reconhecidos, solicitar revisão quando a leitura for ambígua e confirmar sua incorporação aos dados financeiros. | CP1 | [R03](atas/posts/r03.md) | Retirado |
| <span id="rf32"></span>**RF32** | **Definir lançamento recorrente:** Permitir marcar receita ou despesa como fixa ou recorrente e informar sua periodicidade para gerar lançamentos nos meses seguintes. | CP1 | [R03](atas/posts/r03.md) | Vigente |
| <span id="rf33"></span>**RF33** | **Editar ocorrência de lançamento recorrente:** Permitir alterar apenas o lançamento de um mês específico sem modificar as demais ocorrências da série. | CP1 | [R03](atas/posts/r03.md) | Vigente |
| <span id="rf48"></span>**RF48** | **Identificar lançamento duplicado:** Comparar cada registro importado com os lançamentos já registrados e considerar possível duplicidade quando o valor for idêntico e a data diferir em até 1 dia; para cada possível duplicidade, exibir os dois registros lado a lado e pedir ao usuário que escolha entre descartar o importado ou mantê-lo como lançamento distinto, antes de consolidar. | CP1 | [R03](atas/posts/r03.md), [D23](decisoes.md#d23) | Retirado |
| <span id="rf50"></span>**RF50** | **Registrar despesa por comprovante:** Permitir fotografar ou selecionar um comprovante, anexá-lo ao lançamento e confirmar ou informar os dados da despesa antes de salvar. | CP1 | [R03](atas/posts/r03.md), [D23](decisoes.md#d23) | Retirado |
| <span id="rf59"></span>**RF59** | **Registrar lançamento sem conexão:** Permitir registrar receita ou despesa na base local independentemente de conta, sessão ou conexão. Registros elegíveis da conta permanecem pendentes até a confirmação pelo servidor. O envio manual e automático segue as condições da RN06, do RF62 e do UC16. | CP1 | [R07](atas/posts/r07.md), [D07](decisoes.md#d07), [D10](decisoes.md#d10), [D20](decisoes.md#d20), [D21](decisoes.md#d21) | Vigente |
| <span id="rf60"></span>**RF60** | **Extrair dados de comprovante:** Ler a imagem do comprovante indicado no RF50 e sugerir valor, data e descrição da despesa para confirmação ou correção pelo usuário. | CP1 | [R03](atas/posts/r03.md), [D07](decisoes.md#d07), [D23](decisoes.md#d23) | Retirado |
| <span id="rf19"></span>**RF19** | **Criar categoria de despesas:** Permitir cadastrar uma categoria para classificar despesas e, quando aplicável, definir seu limite de gasto. | CP2 | [R01](atas/posts/r01.md), [R03](atas/posts/r03.md) | Vigente |
| <span id="rf47"></span>**RF47** | **Classificar lançamentos importados:** Sugerir a categoria de cada registro importado a partir de palavras-chave da descrição associadas às categorias do usuário e de lançamentos anteriores com a mesma descrição, permitindo revisão antes da confirmação; quando não houver correspondência, deixar o registro sem categoria sugerida. | CP2 | [R03](atas/posts/r03.md), [D23](decisoes.md#d23) | Retirado |
| <span id="rf65"></span>**RF65** | **Consultar categorias:** Exibir ao usuário a lista de categorias disponíveis (padrão e próprias), identificando as categorias padrão e o limite de gasto de cada uma, quando definido, com a opção de ver os lançamentos classificados em cada categoria. | CP2 | [D16](decisoes.md#d16) | Proposto |
| <span id="rf66"></span>**RF66** | **Editar categoria:** Permitir alterar o nome e o limite de gasto de uma categoria própria, validar a unicidade do nome (RN13), salvar as mudanças e recalcular os indicadores e alertas de limite afetados (RF37, RF38 e RF39). Nas categorias padrão, o nome não pode ser alterado; o limite pode ser definido, alterado ou removido (RN13). | CP2 | [D16](decisoes.md#d16), [D24](decisoes.md#d24) | Proposto |
| <span id="rf67"></span>**RF67** | **Excluir categoria:** Permitir remover uma categoria própria mediante confirmação (RN11), mantendo os lançamentos associados, que passam a constar como “Sem categoria” (RN13), e atualizar os indicadores e alertas dependentes. A confirmação deve esclarecer os efeitos sobre todos os períodos e o histórico, conforme o complemento proposto da RN13. As categorias padrão não podem ser excluídas (RN13). | CP2 | [D16](decisoes.md#d16), [D24](decisoes.md#d24) | Proposto |
| <span id="rf12"></span>**RF12** | **Criar meta financeira:** Permitir definir objetivo, valor alvo, prazo e tipo de meta de gasto ou investimento (RN22). | CP3 | [R05](atas/posts/r05.md) | Vigente |
| <span id="rf13"></span>**RF13** | **Editar meta financeira:** Permitir alterar os parâmetros de uma meta existente e salvar as mudanças após a validação (RN22). | CP3 | [R04](atas/posts/r04.md) | Vigente |
| <span id="rf14"></span>**RF14** | **Excluir meta financeira:** Permitir remover uma meta mediante confirmação, sem excluir os lançamentos financeiros associados (RN22). | CP3 | [R04](atas/posts/r04.md) | Vigente |
| <span id="rf20"></span>**RF20** | **Visualizar metas financeiras:** Exibir as metas do usuário com valor alvo, prazo, valor realizado e situação atual (RN22). | CP3 | [R04](atas/posts/r04.md) | Vigente |
| <span id="rf36"></span>**RF36** | **Acompanhar progresso da meta:** Comparar o valor realizado com o valor alvo e apresentar progresso e valor restante da meta (RN22). | CP3 | [R05](atas/posts/r05.md) | Vigente |
| <span id="rf37"></span>**RF37** | **Notificar aproximação do limite:** Emitir alerta quando o gasto atingir o limiar de aproximação definido na RN03 para a meta de gasto ou categoria, apresentando apenas os valores envolvidos (gasto, limite e categoria ou meta), sem termos de julgamento, e respeitando as preferências do RF58. | CP3 | [R01](atas/posts/r01.md), [R03](atas/posts/r03.md) | Vigente |
| <span id="rf38"></span>**RF38** | **Notificar ultrapassagem do limite:** Emitir alerta quando o gasto superar o limite definido na RN03 para a meta de gasto ou categoria, apresentando apenas os valores envolvidos (gasto, limite e categoria ou meta), sem termos de julgamento, e respeitando as preferências do RF58. | CP3 | [R01](atas/posts/r01.md), [R03](atas/posts/r03.md) | Vigente |
| <span id="rf39"></span>**RF39** | **Exibir indicador de consumo do limite da categoria:** Apresentar, para cada categoria com limite definido, um indicador visual do consumo do limite no período selecionado, conforme as faixas da RN02. | CP3 | [R01](atas/posts/r01.md), [R03](atas/posts/r03.md) | Vigente |
| <span id="rf11"></span>**RF11** | **Calcular total de receitas:** Exibir ao usuário a soma das receitas do período selecionado como valor de entrada correspondente. | CP4 | [R03](atas/posts/r03.md), [D21](decisoes.md#d21) | Vigente |
| <span id="rf34"></span>**RF34** | **Calcular resultado e saldo do mês:** Exibir ao usuário o resultado do mês, igual às receitas menos as despesas registradas no período, e o saldo acumulado ao fim do mês, calculado a partir do saldo inicial, quando informado, e dos resultados mensais (RN15, RN16). | CP4 | [R03](atas/posts/r03.md), [D21](decisoes.md#d21), [D30](decisoes.md#d30), [R10](atas/posts/r10.md) | Vigente |
| <span id="rf35"></span>**RF35** | **Exibir saldo anterior:** Exibir ao usuário, como referência na apresentação do mês, o saldo anterior, correspondente ao saldo acumulado no fim do mês anterior, e permitir informar o saldo inicial com seu mês de referência (RN16). | CP4 | [R03](atas/posts/r03.md), [D21](decisoes.md#d21), [D30](decisoes.md#d30), [R10](atas/posts/r10.md) | Vigente |
| <span id="rf40"></span>**RF40** | **Gerar resumo financeiro inicial:** Ao abrir o aplicativo, exibir ao usuário o saldo, o total de receitas, o total de despesas e o progresso das metas do período selecionado, sendo o mês corrente o período padrão; quando não houver lançamentos, exibir estado vazio com atalho para o tutorial (RF55). | CP4 | [R04](atas/posts/r04.md), [D21](decisoes.md#d21) | Vigente |
| <span id="rf41"></span>**RF41** | **Exibir gráfico de despesas:** Exibir ao usuário um gráfico de barras com o total de despesas por categoria no período selecionado, com o valor de cada barra apresentado como rótulo e a categoria identificada na legenda. | CP4 | [R01](atas/posts/r01.md), [D21](decisoes.md#d21) | Vigente |
| <span id="rf42"></span>**RF42** | **Exibir percentual por categoria:** Exibir ao usuário o percentual do total de despesas do período que cada categoria representa; quando não houver despesas no período, não apresentar percentual. | CP4 | [R04](atas/posts/r04.md), [D21](decisoes.md#d21) | Vigente |
| <span id="rf43"></span>**RF43** | **Exibir previsão de despesas recorrentes:** Exibir ao usuário as despesas recorrentes já cadastradas (RF32) previstas para os próximos 30 dias, identificadas como valores previstos. | CP4 | [R03](atas/posts/r03.md), [D21](decisoes.md#d21) | Vigente |
| <span id="rf68"></span>**RF68** | **Consultar evolução mensal:** Apresentar um gráfico de receitas e despesas do mês selecionado e dos cinco meses anteriores, com totais mensais calculados a partir dos lançamentos locais. Permitir alterar o mês de referência, mantendo o alinhamento com o resumo financeiro (RN06, RN12). | CP4 | [UC07](casos_de_uso.md#uc07-consultar-evolucao-mensal), [Issue #44](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/44), [Issue #86](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/86) | Proposto |
| <span id="rf49"></span>**RF49** | **Consolidar extratos de contas:** Exibir ao usuário, em uma visão única, os lançamentos confirmados de diferentes extratos importados, identificando em cada um a instituição de origem informada na importação. | CP4 | [R03](atas/posts/r03.md), [D23](decisoes.md#d23) | Retirado |
| <span id="rf01"></span>**RF01** | **Cadastrar usuário:** Permitir que uma pessoa crie uma conta opcional ao informar e-mail e senha; após a validação, registrar o perfil e ativar a conta somente depois da confirmação do e-mail (RN23). | CP5 | [R03](atas/posts/r03.md), [R07](atas/posts/r07.md), [D12](decisoes.md#d12), [D34](decisoes.md#d34) | Proposto |
| <span id="rf02"></span>**RF02** | **Autenticar usuário:** Permitir o acesso com credenciais válidas, iniciar a sessão e informar o motivo quando a autenticação for rejeitada. | CP5 | [R03](atas/posts/r03.md) | Vigente |
| <span id="rf03"></span>**RF03** | **Visualizar perfil de usuário:** Exibir ao usuário autenticado os dados do próprio perfil. | CP5 | [R04](atas/posts/r04.md) | Vigente |
| <span id="rf04"></span>**RF04** | **Editar perfil de usuário:** Permitir ao usuário autenticado alterar seus dados de perfil e salvar as mudanças após a validação. | CP5 | [R04](atas/posts/r04.md) | Vigente |
| <span id="rf05"></span>**RF05** | **Excluir perfil de usuário:** Com sessão ativa e conexão, confirmar com a senha atual e solicitar a exclusão da conta. Após o recebimento no servidor, apagar a base daquela conta no aparelho e encerrar a sessão, conforme a RN04. No modo sem conta, oferecer a limpeza da base local mediante confirmação, inclusive offline. | CP5 | [R04](atas/posts/r04.md), [D29](decisoes.md#d29) | Vigente |
| <span id="rf06"></span>**RF06** | **Encerrar sessão:** Permitir ao usuário sair da conta e invalidar a sessão ativa no aplicativo. | CP5 | [R04](atas/posts/r04.md) | Vigente |
| <span id="rf31"></span>**RF31** | **Recuperar senha:** Permitir solicitar redefinição pelo e-mail confirmado da conta e cadastrar uma nova senha por meio de ligação temporária de uso único, com prazo definido pelo serviço de autenticação (RN23). | CP5 | [R04](atas/posts/r04.md), [D34](decisoes.md#d34) | Proposto |
| <span id="rf61"></span>**RF61** | **Usar sem conta:** Permitir utilizar todas as funcionalidades financeiras individuais (lançamentos de CP1, categorias de CP2, metas de CP3, consultas e resumos de CP4, tutorial de CP6 e conquistas pessoais de CP8) sem cadastro ou autenticação, mantendo os dados exclusivamente no dispositivo; a conta é necessária apenas para sincronização em nuvem e colaboração em grupos (CP7 e ranking do RF30). | CP5 | [R07](atas/posts/r07.md), [D10](decisoes.md#d10), [D12](decisoes.md#d12), [D20](decisoes.md#d20) | Vigente |
| <span id="rf55"></span>**RF55** | **Apresentar tutorial inicial:** No primeiro acesso, oferecer tutorial interativo que informe o que o aplicativo faz e o que não faz (organiza e apresenta as informações financeiras, sem aumentar a renda nem garantir a redução de dívidas) e guie o usuário por registrar receita (RF07), registrar despesa (RF15), criar meta financeira (RF12) e ler o resumo inicial (RF40), explicando em linguagem simples os termos financeiros usados e com opção de avançar ou encerrar a qualquer etapa; permitir reabrir o tutorial pelo menu de ajuda. | CP6 | [R04](atas/posts/r04.md) | Vigente |
| <span id="rf56"></span>**RF56** | **Avisar manutenção programada:** Exibir aos usuários, ao abrir o aplicativo, aviso prévio com período e impacto previsto de uma manutenção programada, informada pela equipe de operação por configuração do sistema, sem tela de cadastro no produto. | CP6 | [R04](atas/posts/r04.md) | Vigente |
| <span id="rf58"></span>**RF58** | **Configurar notificações:** Permitir ao usuário ativar ou desativar cada tipo de alerta (limite, que abrange a aproximação e a ultrapassagem da RN03, e conquistas) e alterar a escolha a qualquer momento. Os dois tipos começam desativados, conforme a D25. Na R10, Maria Vitória propôs ativar os avisos ao criar a primeira meta, com opção de desativação, e Leinad concordou. A ata não definiu quais tipos seriam ativados, o comportamento quando o usuário já tiver desativado notificações, a relação com a permissão do sistema operacional, a persistência da escolha nem a sincronização das preferências. A implementação permanece pendente (#147). | CP6 | [D07](decisoes.md#d07), [D25](decisoes.md#d25), [R10](atas/posts/r10.md) | Vigente |
| <span id="rf62"></span>**RF62** | **Acompanhar sincronização:** Exibir o estado (sincronizado, pendente, sem conexão, erro), a última sincronização e as alterações pendentes. Permitir envio manual quando houver conta vinculada, e-mail confirmado, sessão válida e conexão disponível. O envio automático exige também sua habilitação. Respeitar a RN06 e o UC16; a mesclagem de alterações e a resolução de conflitos seguem a RN07; generaliza o estado de envio do RF59. | CP6 | [R07](atas/posts/r07.md), [D10](decisoes.md#d10), [D20](decisoes.md#d20) | Vigente |
| <span id="rf63"></span>**RF63** | **Gerar backup:** Criar um arquivo completo e restaurável dos dados do usuário, sem exigir conexão, e permitir salvá-lo fora do aplicativo. | CP6 | [R07](atas/posts/r07.md), [D10](decisoes.md#d10), [D20](decisoes.md#d20), [D21](decisoes.md#d21), [D23](decisoes.md#d23) | Retirado |
| <span id="rf64"></span>**RF64** | **Restaurar backup:** Validar o arquivo, mostrar prévia e permitir substituir ou mesclar com os dados atuais. | CP6 | [R07](atas/posts/r07.md), [D10](decisoes.md#d10), [D20](decisoes.md#d20), [D23](decisoes.md#d23) | Retirado |
| <span id="rf22"></span>**RF22** | **Criar grupo de amigos ou família:** Permitir ao usuário criar um grupo, definir seu nome e assumir o papel inicial de administração. | CP7 | [R03](atas/posts/r03.md) | Vigente |
| <span id="rf23"></span>**RF23** | **Entrar em grupo de amigos ou família:** Permitir ao usuário aceitar um convite válido para integrar um grupo e passar a acessar o conteúdo permitido ao seu papel (RN01). | CP7 | [R03](atas/posts/r03.md) | Vigente |
| <span id="rf24"></span>**RF24** | **Convidar membro para grupo:** Permitir ao Administrador do grupo (RN01) enviar convite e acompanhar sua situação até o aceite ou cancelamento. | CP7 | [R03](atas/posts/r03.md) | Vigente |
| <span id="rf25"></span>**RF25** | **Sair de grupo de amigos ou família:** Permitir ao membro sair do grupo, com confirmação e atualização de suas permissões de acesso. | CP7 | [R03](atas/posts/r03.md) | Vigente |
| <span id="rf26"></span>**RF26** | **Tornar controle financeiro privado:** Permitir ao usuário marcar seus dados financeiros como privados para impedir sua visualização pelos demais integrantes do grupo. | CP7 | [R03](atas/posts/r03.md) | Vigente |
| <span id="rf27"></span>**RF27** | **Visualizar metas de membros do grupo:** Exibir aos integrantes do grupo as metas compartilhadas pelos membros, conforme o papel de quem consulta (RN01) e a privacidade definida no RF26. | CP7 | [R03](atas/posts/r03.md) | Vigente |
| <span id="rf28"></span>**RF28** | **Criar meta do grupo:** Permitir ao Administrador do grupo (RN01) definir objetivo, valor alvo e prazo para uma meta coletiva. | CP7 | [R03](atas/posts/r03.md) | Vigente |
| <span id="rf29"></span>**RF29** | **Visualizar metas do grupo:** Exibir as metas coletivas com seu progresso e prazo aos integrantes do grupo (RN01). | CP7 | [R03](atas/posts/r03.md) | Vigente |
| <span id="rf51"></span>**RF51** | **Definir papel de membro:** Permitir ao administrador do grupo atribuir ou alterar o papel de cada integrante (Administrador ou Membro) e aplicar as permissões do papel, conforme a RN01. | CP7 | [R03](atas/posts/r03.md) | Vigente |
| <span id="rf52"></span>**RF52** | **Consolidar dados do grupo:** Exibir aos integrantes do grupo o total de receitas, o total de despesas e o saldo dos lançamentos que cada integrante tornou compartilhados, respeitando a privacidade definida no RF26; a comparação entre membros é tratada no RF53. | CP7 | [R03](atas/posts/r03.md) | Vigente |
| <span id="rf53"></span>**RF53** | **Comparar gastos do grupo:** Exibir aos integrantes do grupo, no período selecionado, um gráfico de barras com o total de despesas compartilhadas e o percentual de participação nas despesas do grupo dos membros que optaram por participar da comparação, de acordo com a escolha registrada no RF57. | CP7 | [R03](atas/posts/r03.md) | Vigente |
| <span id="rf57"></span>**RF57** | **Configurar participação em comparações do grupo:** Permitir ao usuário escolher se seus dados aparecem na classificação do grupo (RF30) e na comparação de gastos do grupo (RF53), mantendo a participação desativada por padrão e permitindo alterar a escolha a qualquer momento. | CP7 | [D07](decisoes.md#d07) | Proposto |
| <span id="rf30"></span>**RF30** | **Classificar usuários do grupo:** Ordenar os membros que optaram por participar da classificação, conforme a pontuação acumulada, e exibir sua posição no grupo, de acordo com a escolha registrada no RF57. | CP8 | [R03](atas/posts/r03.md) | Vigente |
| <span id="rf44"></span>**RF44** | **Conceder conquistas financeiras:** Exibir os selos dos marcos cumpridos e retirá-los se o critério deixar de ser atendido. Exibir a data comprovada pelos dados de origem quando determinável. Na reconquista, preservar a data mais antiga registrada. Os critérios propostos constam na D28. | CP8 | [R01](atas/posts/r01.md), [R03](atas/posts/r03.md), [D28](decisoes.md#d28) | Vigente |
| <span id="rf45"></span>**RF45** | **Atribuir pontuação por metas:** Calcular e exibir a soma dos pontos atribuídos uma vez por ID de meta de investimento no estado `alcancada` do UC12, inclusive quando sua data de conclusão for indeterminável. Excluir do total os pontos de metas removidas ou que deixarem de estar alcançadas. O valor proposto consta na D28. | CP8 | [R01](atas/posts/r01.md), [R03](atas/posts/r03.md), [D28](decisoes.md#d28) | Vigente |
| <span id="rf46"></span>**RF46** | **Notificar conquista obtida:** Informar ao usuário quando um selo ou conquista for concedido, com identificação do marco atingido, respeitando as preferências do RF58 e as permissões do aparelho. Conforme a proposta D28, a reconquista e a restauração de desbloqueio anterior não geram novo alerta. | CP8 | [R01](atas/posts/r01.md), [R03](atas/posts/r03.md) | Vigente |

### Requisitos retirados

Os códigos retirados não são reutilizados.

| Código | Situação | Destino | Decisão |
|---|---|---|---|
| <span id="rf54"></span>RF54 | Retirado | Fundido ao RF21; os formatos aceitos passaram para a RN05. | [D07](decisoes.md#d07) |

## Feedback do grupo Cybersetor

Esta planilha reúne os feedbacks e as contribuições do grupo Cybersetor sobre os requisitos funcionais do UniCash.

<!-- markdownlint-disable MD033 -->
<iframe src="https://docs.google.com/spreadsheets/d/1i8MpzD3WsmCZDgpqmq5NLsuR3ytNymDENCd4NgwdNRg/edit?usp=sharing&rm=minimal" width="100%" height="600" frameborder="0" title="Feedback do grupo Cybersetor sobre os requisitos funcionais"></iframe>
<!-- markdownlint-enable MD033 -->

[Abrir o feedback do grupo Cybersetor em uma nova página](https://docs.google.com/spreadsheets/d/1i8MpzD3WsmCZDgpqmq5NLsuR3ytNymDENCd4NgwdNRg/edit?usp=sharing).

## Regras de Negócio

### RN01: Papéis e permissões do grupo

| Ação | Administrador | Membro |
|---|---|---|
| Atribuir ou alterar papéis (RF51) | Sim | Não |
| Convidar membro (RF24) | Sim | Não |
| Criar meta do grupo (RF28) | Sim | Não |
| Visualizar metas do grupo (RF29) e metas de membros (RF27, conforme privacidade do RF26) | Sim | Sim |
| Ver consolidado e comparação (RF52, RF53) | Sim | Sim |

O criador do grupo começa como Administrador, e o grupo deve ter sempre ao menos um Administrador.

### RN02: Faixas do indicador de consumo do limite (RF39)

| Consumo do limite da categoria | Indicador | Texto apresentado |
|---|---|---|
| Abaixo de 50% | Verde | Consumo baixo |
| De 50% até abaixo de 80% | Amarelo | Atenção |
| De 80% a 90%, inclusive | Laranja | Próximo do limite |
| Acima de 90% | Vermelho | Acima de 90% do limite |

- **Comparação:** o consumo (RN14) é comparado com as faixas sem arredondamento. O percentual exibido segue a RN21 e não altera a faixa.
- **Compreensão sem depender de cores:** o indicador apresenta o percentual de consumo e o texto da faixa; a cor complementa essas informações (RNF38). Categorias sem limite apresentam "Sem limite", e limites percentuais em mês sem receitas apresentam "Limite indisponível" (RN14).
- **Origem dos textos:** os textos da tabela são propostas da [D31](decisoes.md#d31), pendentes de validação.

### RN03: Disparo dos alertas de limite (RF37 e RF38)

Os alertas se aplicam a categorias com limite e a metas de gasto, usando os mesmos percentuais da RN02:

- **Aproximação (RF37):** o consumo é igual ou maior que 80% do limite da categoria ou do valor alvo da meta de gasto;
- **Ultrapassagem (RF38):** o consumo é maior que 100% do limite da categoria ou do valor alvo da meta de gasto;
- **Limite atingido:** consumo de exatamente 100% conta como aproximação, e não como ultrapassagem;
- **Salto entre faixas:** se uma única operação fizer o gasto passar de abaixo de 80% para acima de 100%, emite-se apenas um alerta (o de ultrapassagem).
- **Frequência:** um novo alerta é emitido a cada nova travessia de limiar, inclusive no mesmo mês: a aproximação, sempre que o consumo passa de abaixo de 80% para 80% ou mais; a ultrapassagem, sempre que passa de até 100% para acima de 100%. Enquanto o consumo apenas permanece na faixa, não há novo alerta. Uma alteração de despesa, de receita (no limite percentual) ou de limite pode provocar a travessia.
- **Consumo que diminui:** depois de uma ultrapassagem, o retorno à faixa de 80% a 100% não é uma travessia de aproximação e não gera alerta. Se o consumo cair abaixo de 80% e voltar a atingir 80%, há nova aproximação.
- **Alerta ainda não apresentado:** um alerta registrado e ainda não apresentado, por falta de permissão ou por falha na emissão, é revalidado antes da apresentação e descartado se o consumo atual não estiver mais na faixa correspondente.
- **Mês sem receitas:** limites percentuais não geram alertas enquanto não houver receitas no mês (RN14).
- **Novo mês:** a avaliação de cada mês é independente, e os alertas podem ser emitidos novamente no mês seguinte.

A frequência, o tratamento do consumo que diminui e o limite atingido detalham a regra validada na [D22](decisoes.md#d22) e constam da proposta [D31](decisoes.md#d31). A repetição dos avisos no mês foi aceita na [R10](atas/posts/r10.md).

### RN04: Política de retenção na exclusão de perfil (RF05)

- **Removidos:** dados de perfil, lançamentos, categorias, metas, conquistas, pontuação e preferências do usuário, e sua participação em grupos;
- **Anonimizados:** registros da trilha de auditoria (RNF16), que mantêm a operação, a data e o horário sem identificar o usuário;
- **Dados no aparelho:** no modo sem conta, o sistema apaga apenas a base do modo local após a confirmação. Com conta, a base do UID é apagada no aparelho solicitante após o servidor confirmar o recebimento do pedido.
- **Processamento:** o registro do pedido bloqueia novas gravações do UID. A fila automática roda diariamente, prioriza os pedidos mais antigos e retoma pedidos interrompidos. O servidor registra a solicitação e a conclusão para verificar o prazo.
- **Prazo:** a remoção no Cloud Firestore ocorre em até 30 dias a partir do recebimento do pedido confirmado. Esse é o prazo máximo. A execução da fila acontece diariamente. Os backups do servidor devem deixar de conter os dados do usuário em até 60 dias após a mesma confirmação, considerando a retenção de até 30 dias por backup (RNF17).
- **Administrador único:** o usuário que é o único Administrador de um grupo deve designar outro Administrador antes da exclusão (RN01).
- **Estados do pedido:** solicitação não enviada, recebida, em processamento, concluída e atrasada. Somente o recebimento confirmado pelo servidor cria o pedido, e somente a remoção no Cloud Firestore e a exclusão no Firebase Authentication o concluem ([D35](decisoes.md#d35)).
- **Comunicação ao usuário:** no recebimento, o aplicativo informa os prazos desta regra. Não há aviso individual da conclusão. Enquanto o pedido não for concluído, a tentativa de entrar na conta informa que há uma exclusão em andamento e não inicia a sessão; depois da conclusão, a entrada é recusada como conta inexistente ([D35](decisoes.md#d35)).

### RN05: Formatos de extrato aceitos (RF21)

A importação de extratos está fora do escopo atual do produto (Won't have now), conforme a [D23](decisoes.md#d23). Este requisito foi retirado junto com o RF21.

### RN06: Princípio offline-first e disponibilidade

A base local é a cópia principal dos dados; o servidor serve à sincronização e aos grupos. Funcionam offline: CP1 a CP4, categorias, metas, conquistas e pontos pessoais. Exigem conexão: cadastro e recuperação de senha (RF01, RF31), solicitação de exclusão de conta (RF05) e operações de grupo (RF22 a RF25, RF51). A limpeza dos dados do modo sem conta funciona offline (RF05). Dados de outros membros (RF27, RF29, RF30, RF52, RF53) aparecem offline com a data da última atualização. Uma operação é concluída ao ser gravada na base local (RNF35); a aceitação pelo Cloud Firestore é exibida como estado de sincronização (RF62).


**Condições de sincronização e vinculação de dados**

| Situação | Persistência e sincronização |
| --- | --- |
| Uso sem conta | Dados exclusivamente locais, mesmo com internet. Não integram a fila de envio de uma conta. |
| Conta sem sessão válida | A última base local permanece disponível. Alterações elegíveis ficam pendentes no respectivo UID, sem envio remoto. |
| Sessão ativa sem conexão | Alterações elegíveis permanecem pendentes. |
| Sessão ativa com conexão e envio automático habilitado | Registros elegíveis são encaminhados para sincronização. |
| Envio automático pausado ou desabilitado | Registros elegíveis permanecem pendentes. O envio manual pode ocorrer sem reativar o envio automático. |
| Falha ou interrupção | Dados locais preservados; registros não aceitos permanecem pendentes ou com erro. |

- **Elegibilidade:** somente registros sincronizáveis pertencentes ao UID autorizado podem ser enviados. A conexão isoladamente não autoriza a sincronização.
- **Estado pendente:** criações, edições e exclusões elegíveis ficam pendentes desde a gravação local até a confirmação do servidor.
- **Dados anteriores ao cadastro:** permanecem na base sem conta e somente são incorporados à conta mediante autorização expressa. A adoção preserva a origem e evita duplicidades e transferências indevidas.
- **Dados posteriores à vinculação:** são gravados na base da conta autenticada. Se a adoção inicial for recusada, o envio automático permanece pausado e os novos registros elegíveis ficam pendentes.
- **Envio manual:** Sincronizar agora envia somente registros elegíveis da conta atual, preservando a pausa automática. Não autoriza a importação dos dados anteriores.
- **Retomada automática:** exige sessão válida, e-mail confirmado, conexão e envio automático habilitado.
- **Isolamento:** encerrar a sessão não transfere nem exclui dados locais. Entrar em outra conta utiliza a base do respectivo UID.
- **Conclusão local:** a indisponibilidade da sincronização não invalida uma operação local concluída.

### RN07: Resolução de conflitos

Alterações em campos diferentes do mesmo registro se combinam; no mesmo campo vale a mais recente por ordem lógica das alterações, não só pela hora do aparelho; em edição contra exclusão, a exclusão prevalece.

Saldo, totais, progresso, pontos e selos válidos são recalculados localmente a partir dos lançamentos e das metas, conforme o cálculo aplicável. Quando a sincronização estiver habilitada, o histórico de desbloqueio é sincronizado por conta e por selo, preservando a data conhecida mais antiga e o registro do primeiro desbloqueio, inclusive se a data for indeterminável. A validade do selo e a pontuação são recalculadas em cada aparelho após a sincronização dos dados de origem ([D28](decisoes.md#d28)).


**Validade das conquistas e pontuacao (D28):**
os selos validos e os pontos representam condicoes
recalculadas, nao premios acumulados irreversivelmente.

O historico registra o desbloqueio anterior e
permanece preservado quando o selo perde validade.

O total proposto corresponde a 100 pontos por ID
distinto de meta de investimento alcancada.

A exclusao ou perda dessa situacao retira a
contribuicao correspondente.

O selo Primeira meta concluida permanece valido
enquanto existir pelo menos uma meta elegivel.

O selo No verde utiliza o resultado mensal da RN15
em meses encerrados, sem considerar o saldo inicial.

A reconquista nao duplica o historico nem gera
novo alerta.

Detalhamento da issue #107, pendente de validacao
da D28. Consultar UC12 e UC13.

### RN08: Campos obrigatórios de receita e despesa

- **Campos obrigatórios:** data, título e valor são obrigatórios nos formulários de receita e despesa; descrição é opcional.
- **Validação:** os campos são validados no cliente e nas Firebase Security Rules (RNF04).
- **Rejeição:** a rejeição informa o motivo por campo (RNF14).

### RN09: Valor monetário

- **Valor permitido:** maior que zero, com no máximo duas casas decimais e até R$ 999.999.999,99.
- **Tipo de lançamento:** receita ou despesa é definida pelo tipo do lançamento, nunca pelo sinal do valor.
- **Cálculos:** utilizam tipo decimal e as regras de arredondamento da RN21 (RNF07).

### RN10: Tamanho dos textos

- **Título:** de 1 a 80 caracteres após remover espaços das pontas; não pode conter apenas espaços.
- **Descrição:** opcional, com até 255 caracteres.

### RN11: Exclusão com confirmação

- **Confirmação:** exige confirmação explícita do usuário.
- **Recálculo:** após a exclusão, totais, saldo, indicadores e alertas são recalculados na mesma operação.
- **Integridade:** falha em qualquer etapa não deixa o registro nem o saldo alterado (RNF05).
- **Definitividade:** a exclusão é definitiva; a recuperação de registros excluídos fica fora do escopo atual.

### RN12: Datas e períodos

- **Consulta padrão:** sem filtro, mostra os registros do mês corrente.
- **Filtros:** permite consulta por data única ou período, com data inicial menor ou igual à data final.
- **Ordenação:** da data mais recente para a mais antiga.
- **Datas futuras:** são aceitas e contabilizadas no mês correspondente à própria data do lançamento.
- **Lançamentos previstos:** o lançamento com data posterior à data atual é previsto e passa a ser realizado na sua data. Os previstos entram no resultado do mês, nos saldos, no consumo dos limites, nos alertas e no progresso das metas do mês da sua data. As listas e o resumo identificam esses lançamentos como "Previsto" ([D32](decisoes.md#d32), confirmado na [R10](atas/posts/r10.md)).
- **Gráfico de evolução mensal:** mostra no máximo 6 meses consecutivos. Ao abrir, mostra o mês selecionado (o mês corrente) e os 5 anteriores. Selecionar um mês que já está entre os 6 exibidos não altera o gráfico; selecionar um mês fora deles faz o gráfico passar a mostrar esse mês e os 5 anteriores.

### RN13: Categorias

- **Categorias padrão:** Casa, Alimentação, Mobilidade, Estudos, Saúde, Lazer e Reserva financeira.
- **Proteção:** as categorias padrão não podem ser renomeadas nem excluídas; é permitido definir, alterar e remover o limite delas (RN14).
- **Categorias próprias:** o usuário pode criar e editar categorias próprias, com nome único por usuário, sem diferenciar letras maiúsculas de minúsculas, e com no máximo 30 caracteres.
- **Categoria opcional:** uma despesa pode não possuir categoria. Nesse caso, aparece como “Sem categoria” e não entra no cálculo dos limites por categoria. Receitas não possuem categoria.
- **Classificação de despesas:** despesas podem ser classificadas como fixas ou variáveis e essenciais ou não essenciais; esses campos são opcionais.
- **Exclusão de categorias próprias:** o usuário pode excluir categorias próprias mediante confirmação (RN11). Os lançamentos associados não são excluídos e passam a aparecer como “Sem categoria”. A categoria excluída perde todo o seu histórico (limite, indicadores e alertas); criar depois uma categoria com o mesmo nome não recupera esse histórico.
- **Efeito na edição e exclusão:** ao editar o nome ou o limite, ou ao excluir uma categoria, os indicadores de consumo e os alertas de limite são recalculados na mesma operação (RN14).


#### Complemento da RN13 - Issue #105

Detalhamento proposto, pendente de validacao com as
partes interessadas:

- **Abrangencia temporal:** a exclusao de categoria
  propria afeta as associacoes das despesas de todos
  os periodos, inclusive anteriores e futuros.
- **Preservacao financeira:** as despesas passam a
  Sem categoria, mantendo valores, datas e demais
  atributos financeiros. Totais mensais e saldo
  permanecem inalterados.
- **Historico:** os limites, indicadores e registros
  de alertas da categoria excluida deixam de existir
  nas consultas. A distribuicao historica por
  categoria reflete a classificacao atual.
- **Confirmacao:** informar essas consequencias
  antes de solicitar a confirmacao definitiva.
- **Atomicidade local:** as gravacoes dependentes
  devem ser atomicas. Falhas anteriores a confirmacao
  local preservam o estado anterior.
- **Sincronizacao:** preservar o marcador de exclusao
  e as pendencias elegiveis, conforme RN06, RN07 e UC16.
- **Dependencias:** validar o tratamento das metas
  de gasto vinculadas antes de considerar a politica
  integralmente aprovada.

Consultar o UC06 e os criterios CA105-01 a CA105-12.

### RN14: Limite por categoria e renda

- **Limite opcional:** definido por categoria, inclusive nas categorias padrão, em valor monetário (R$) ou percentual da renda mensal.
- **Percentual:** de 1% a 100%, com até duas casas decimais. A faixa foi definida pela equipe na [D24](decisoes.md#d24), e a homologação da cliente está pendente ([issue #71](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/71)).
- **Renda mensal:** soma das receitas com data no mês consultado.
- **Consumo:** corresponde às despesas da categoria no mês divididas pelo limite efetivo.
- **Categorias sem limite:** não geram alertas nem indicadores de consumo.
- **Mês sem receitas:** um limite percentual tem limite efetivo igual a zero. O consumo não é calculado, o indicador informa "Limite indisponível" e nenhum alerta é emitido. Quando houver receita no mês, o consumo é recalculado e os alertas são avaliados ([D31](decisoes.md#d31)).
- **Limite e meta de gasto:** o limite de cada categoria e a meta de gasto (RF12, UC12), que vale para o total de despesas do mês, são acompanhamentos independentes. Cada um tem seu consumo e seus alertas, avaliados com as regras da RN03 ([D31](decisoes.md#d31), [D33](decisoes.md#d33)).
- **Percentuais:** os percentuais de 50%, 70% e 90% citados na entrevista não são aplicados. Valem os percentuais definidos na RN02 e na RN03.


**Exclusao de categoria:** conforme o complemento
da RN13, os limites e indicadores da categoria
excluida deixam de ser apresentados em todos os
periodos. Os totais financeiros permanecem preservados.
Os recalculos obrigatorios seguem a garantia de
integridade local do UC06.

### RN15: Resultado do mês

- **Cálculo:** resultado do mês = total de receitas do mês − total de despesas do mês.
- **Abrangência:** considera somente os lançamentos com data no mês. O saldo anterior e o saldo inicial não entram no cálculo.
- **Nome anterior:** até a [D30](decisoes.md#d30), este valor era chamado de "saldo mensal".

### RN16: Saldo anterior, saldo inicial e saldo acumulado

- **Saldo inicial:** o usuário pode informar um saldo inicial, inclusive negativo, com mês de referência. O valor corresponde ao saldo no início do mês de referência.
- **Saldo anterior:** corresponde ao saldo acumulado no fim do mês anterior ao mês apresentado. No mês de referência, corresponde ao saldo inicial.
- **Saldo acumulado:** saldo anterior + resultado do mês (RN15).
- **Sem saldo inicial:** o saldo anterior é a soma dos resultados de todos os meses anteriores que possuem lançamentos. Sem lançamentos anteriores, o sistema informa que não há dados de saldo anterior, e o saldo acumulado corresponde ao resultado do mês.
- **Meses anteriores ao mês de referência:** não apresentam saldo anterior nem saldo acumulado. Os lançamentos desses meses entram no resultado de cada mês, mas não entram no saldo anterior nem no saldo acumulado dos meses seguintes.
- **Alteração do saldo inicial:** a alteração do valor ou do mês de referência recalcula o saldo anterior e o saldo acumulado a partir do mais antigo entre o mês de referência anterior e o novo. O resultado de cada mês, o indicador da RN17 e os alertas da RN18 já emitidos não são alterados.

### RN17: Cores do resultado do mês

| Resultado do mês em relação às receitas do mês | Cor |
|---|---|
| Acima de 90% | Verde |
| Acima de 80% até 90% | Amarelo |
| De 50% a 80% | Laranja |
| Abaixo de 50% | Vermelho |

O indicador é calculado pela proporção do resultado do mês (RN15) em relação ao total de receitas do mês. Quando não houver receitas no mês, o indicador é preto. O saldo anterior e o saldo acumulado (RN16) não alteram o indicador.

As faixas percentuais e as cores dos indicadores devem ser definidas na configuração do sistema, seguindo os valores estabelecidos nesta regra de negócio.

### RN18: Alerta de saldo negativo

- **Disparo:** ocorre quando o resultado do mês (RN15) passa de maior ou igual a zero para negativo, isto é, quando as despesas do mês passam a superar as receitas do mês. O saldo acumulado (RN16) não é considerado.
- **Nome:** o nome "alerta de saldo negativo" é mantido por constar em decisões e casos de uso anteriores, mas o alerta se refere ao resultado do mês, e não ao saldo acumulado ([D30](decisoes.md#d30)).
- **Frequência:** no máximo uma vez por mês para cada transição de resultado não negativo para negativo. Se o resultado do mês voltar a zero ou a um valor positivo e ficar negativo novamente, um novo alerta será emitido.
- **Conteúdo:** a mensagem apresenta apenas valores monetários, sem termos de julgamento.
- **Preferências:** o alerta permanece sempre ativo e não aparece entre as preferências do RF58, conforme confirmado na [R10](atas/posts/r10.md).

### RN19: Recorrência de receitas e despesas

- **Opção de recorrência:** o usuário pode definir uma recorrência ao cadastrar ou editar uma receita ou despesa.
- **Configuração:** quando habilitada, a recorrência deve permitir definir a periodicidade do lançamento e, opcionalmente, uma data de término. Ao indicar a recorrência, o sistema abre um formulário para informar o intervalo (um número) e a unidade (dias, meses ou anos).
- **Ausência de recorrência:** quando não configurada, a receita ou despesa é considerada um lançamento único.
- **Geração de lançamentos:** os lançamentos recorrentes devem ser gerados conforme a periodicidade definida, respeitando a data de início e, quando informada, a data de término.
- **Integridade:** cada ocorrência deve ser registrada individualmente, para que os totais, saldos, indicadores e alertas sejam calculados corretamente em cada período.
- **Edição de recorrência:** quando solicitada a edição de uma despesa ou receita, deve-se solicitar se a edição ou exclusão será aplicada a todos os lançamentos registrados, todos os lançamentos futuros ou apenas ao selecionado.
- **Contagem das ocorrências:** as ocorrências são contadas sempre a partir da data de início da série, e não a partir da ocorrência anterior.
- **Dia inexistente no mês:** em recorrências mensais, quando o dia não existe no mês, a ocorrência cai no último dia do mês e volta ao dia original nos meses em que ele existe (por exemplo, 31/01, 28/02, 31/03). Em recorrências anuais, 29 de fevereiro cai em 28 de fevereiro nos anos não bissextos.
- **Alteração de uma ocorrência:** a alteração com alcance "só esta" muda apenas a ocorrência selecionada, que continua vinculada à série.
- **Alteração de dados da série:** a alteração de valor, título ou descrição com alcance "esta e as próximas" ou "todas" substitui esses dados em todas as ocorrências abrangidas, inclusive nas alteradas individualmente, e preserva a data de cada ocorrência.
- **Alteração da data ou da repetição:** com alcance "esta e as próximas", a série original termina antes da data mais cedo entre a antiga e a nova, e uma nova série começa na nova data. Com alcance "todas", a série é refeita: sem mudança de data, a partir da data de início original; com mudança de data, seguindo o dia da nova data, com as ocorrências anteriores à editada recalculadas para trás a partir dela. Nos dois casos, as alterações e exclusões individuais anteriores no trecho refeito não são preservadas.
- **Retirada da repetição:** com alcance "esta e as próximas", a série passa a terminar na ocorrência selecionada. Com alcance "todas", a ocorrência selecionada passa a ser um lançamento único, e as demais são excluídas.
- **Origem das regras de datas e de edição:** detalhamento proposto na [D32](decisoes.md#d32). Na [R10](atas/posts/r10.md), as participantes confirmaram o último dia do mês para as recorrências mensais.

### RN20: Edição de receitas e despesas

- **Campos editáveis:** na edição de uma receita ou despesa, todos os campos do formulário podem ser alterados.
- **Recálculo:** após a edição, totais, saldo, indicadores e alertas são recalculados na mesma operação (RN07, RN11).

### RN21: Precisão dos valores monetários (RNF07)

- **Entrada:** valores monetários devem ser informados com exatamente duas casas decimais.
- **Persistência e cálculos:** os valores registrados mantêm duas casas decimais; não há arredondamento de casas decimais posteriores.
- **Exibição:** valores em reais são apresentados com duas casas decimais.
- **Percentuais:** percentuais derivados são apresentados com uma casa decimal, sem alterar o valor monetário armazenado.
- **Soma dos percentuais:** a soma dos percentuais por categoria (RF42) não é ajustada a 100%.

### RN22: Metas financeiras

- **Campos:** objetivo, tipo (gasto ou investimento), valor alvo e prazo são obrigatórios. As metas não são vinculadas a categorias. A meta de investimento aceita um valor acumulado opcional, igual ou maior que zero, com os limites da RN09.
- **Vigência:** começa na data de criação da meta e termina no prazo, ambos inclusivos. O prazo deve ser igual ou posterior ao início.
- **Meta de gasto:** o valor alvo é um limite mensal para o total de despesas. O valor realizado de cada mês é a soma de todas as despesas com data no mês e dentro da vigência, de qualquer categoria ou sem categoria, inclusive as previstas (RN12). No primeiro e no último mês da vigência, o valor alvo não é rateado. Por padrão, apresenta-se o mês corrente, limitado ao último mês da vigência; os demais meses podem ser consultados e são calculados no momento da consulta, sem armazenamento de histórico.
- **Meta de investimento:** o valor realizado é o valor acumulado informado pelo usuário, que pode aumentar, diminuir e superar o valor alvo. O usuário pode informar o novo total guardado ou adicionar um valor guardado, que é somado ao total. Os lançamentos não alteram esse valor. A data do último informe é registrada.
- **Progresso:** valor realizado ÷ valor alvo, comparado sem arredondamento. O percentual é apresentado com uma casa decimal (RN21) e pode passar de 100%. O valor restante é o valor alvo menos o valor realizado, ou zero quando o valor realizado alcança ou supera o valor alvo.
- **Situações do progresso:**

| Tipo | Situação | Critério |
|---|---|---|
| Gasto | Dentro do limite | Valor realizado abaixo de 80% do valor alvo |
| Gasto | Próximo do limite | De 80% até abaixo de 100% |
| Gasto | Limite atingido | Exatamente 100% |
| Gasto | Limite ultrapassado | Acima de 100% |
| Investimento | Em andamento | Abaixo de 100% |
| Investimento | Alcançada | 100% ou mais |
| Ambos | Progresso indisponível | Meta sem data de início válida (registros anteriores à RN22) ou meta de investimento sem valor acumulado informado |

- **Prazo:** a situação do prazo é independente da situação do progresso. A meta fica com "Prazo em vigor" até o dia do prazo, inclusive, e com "Prazo vencido" a partir do dia seguinte. A meta vencida continua consultável e não é excluída automaticamente.
- **Conclusão:** a meta de investimento está concluída enquanto estiver na situação "Alcançada" e deixa de estar quando uma alteração do valor acumulado ou do valor alvo deixa o valor realizado abaixo do alvo. A meta de gasto não tem conclusão: é acompanhada mês a mês, o limite ultrapassado em um mês não afeta os meses seguintes, e, depois do prazo, a meta fica encerrada, com os meses da vigência ainda consultáveis.
- **Alteração:** o tipo não pode ser alterado depois da criação. A alteração do valor alvo, do prazo ou do valor acumulado recalcula, na mesma operação, o progresso, a situação, os alertas de limite da meta de gasto (RN03) e a pontuação da meta de investimento ([D28](decisoes.md#d28)). O prazo alterado deve continuar igual ou posterior ao início.
- **Exclusão:** a exclusão da meta mantém os lançamentos, descarta os alertas de limite da meta ainda não apresentados e retira os pontos correspondentes e recalcula a validade do selo, preservando-o quando outra meta de investimento continuar alcançada ([D28](decisoes.md#d28)).
- **Limites das categorias:** a meta de gasto, que vale para o total de despesas, e os limites das categorias são acompanhados de forma independente (RN14).
- **Abrangência e formas de registro (R10):** a meta de gasto ampla e as duas formas de registrar o valor guardado foram confirmadas na [R10](atas/posts/r10.md).
- **Origem:** regras propostas na [D33](decisoes.md#d33).

### RN23: Conta, senha e confirmação de e-mail

- **Uso sem conta:** o uso do aplicativo não exige cadastro nem dado pessoal (D12, D20).
- **Dados do cadastro:** a conta opcional, usada para sincronizar e restaurar os dados, exige e-mail e senha. O CPF não é solicitado.
- **Política de senha:** no mínimo 8 caracteres, com ao menos uma letra maiúscula, uma letra minúscula e um caractere especial. É especial qualquer caractere que não seja letra nem número. A mesma política vale para a redefinição e para a troca de senha.
- **Confirmação do e-mail:** a conta é ativada e a sessão é iniciada somente depois da confirmação do e-mail. Enquanto não houver confirmação, o usuário pode solicitar uma nova ligação.
- **Ligações temporárias:** as ligações de confirmação do e-mail e de redefinição de senha têm prazo de validade definido pelo serviço de autenticação. A ligação de redefinição só pode ser usada uma vez. O aplicativo informa que as ligações têm prazo de validade, sem indicar uma duração.
- **Falha parcial no cadastro:** se a criação do perfil ou o envio da confirmação falhar depois da criação da conta, o sistema desfaz a conta e o perfil. Se o desfazimento também falhar, a conta permanece sem confirmação; uma nova tentativa de cadastro com o mesmo e-mail e a mesma senha retoma essa conta, sem criar outra.
- **Dados locais:** se o usuário recusar o envio dos dados existentes no aparelho, eles permanecem na base sem conta. Ao encerrar a sessão, a base da conta permanece no aparelho e não é transferida nem excluída (RN06).
- **Origem:** regras propostas na [D34](decisoes.md#d34), que substitui parcialmente a [D12](decisoes.md#d12).

## Conciliação com a implementação do MVP (issue #162) { #conciliacao-mvp-162 }

Esta seção confronta as regras vigentes com o comportamento da tag `v1.0.0` (`694a995f617743070934523aef69ca61cea1db82`) e da `main` (`ea651c658495ae9b84f6af53fd7f3d1486f66b91`). O diretório `mobile/` é idêntico nas duas versões; as diferenças entre elas são documentais. A conciliação não altera requisitos para justificar o produto: onde há divergência, a regra permanece vigente e a correção é atribuída à issue responsável.

**Estados usados na matriz.**

| Estado | Significado |
| --- | --- |
| Implementado conforme a regra | O comportamento da versão analisada corresponde à regra vigente. |
| Implementado parcialmente | Parte da regra está presente, mas falta um elemento funcional previsto. |
| Implementado com divergência | O comportamento existe, mas contraria a regra vigente. |
| Não implementado | Não há comportamento correspondente na versão analisada. |
| Sem evidência suficiente | O código ou o teste existe, mas não comprova a regra no ambiente-alvo. |
| Proposta pendente de validação | A regra ainda depende de confirmação da cliente ou das representantes. |

**Testes nesta análise.** Foram executados 98 testes com a configuração oficial do projeto, em um worktree separado da `main`: 58 testes em `tests/service/saldo.test.ts`, `tests/service/saldoInicial.test.ts`, `tests/service/metas.calculadoras.test.ts`, `tests/service/alertas-uc05.test.ts` e `tests/features/notificacoes/preferencias.test.ts`; 8 testes em `tests/service/conta/remocao-conta.test.ts`; e 32 testes em `tests/screens/Resumo.test.tsx` e `tests/screens/ResumoFinanceiro.test.tsx`. Todos passaram. A execução exige as dependências do `package-lock.json`; os stubs usados em uma tentativa anterior foram descartados. A coluna "Teste" identifica o que cada arquivo cobre, não substitui a execução em aparelho nem a homologação.

### Matriz de conciliação funcional

| Grupo | Requisito | Regra vigente ou proposta | Origem e validação | UC, RN e critério existente | Comportamento na `v1.0.0` e na `main` | Evidência no código e PR | Teste existente | Divergência | Acompanhamento e correção |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Saldos | **RF34 e RF35** | Resultado do mês = receitas − despesas; saldo anterior = saldo acumulado no fim do mês anterior; saldo acumulado = saldo anterior + resultado; saldo inicial com mês de referência (RN15 e RN16). | [D30](decisoes.md#d30), validada na [R10](atas/posts/r10.md); RF34 e RF35 Vigentes. | UC04 e UC08; RN15 a RN18; passos 3 a 6 e FA01 a FA03 do UC04. | Exibe "Saldo do mês" para o resultado e "Saldo anterior" para o resultado do mês anterior, ou para o saldo inicial no mês de referência. Não exibe saldo acumulado. Meses anteriores à referência apresentam resultado zero. | `mobile/src/features/saldo/calculo.ts` (`calcularSaldo`, `calcularSaldoAnterior`); `mobile/src/features/saldo/service.ts` (`consultarResumoMensal`); `mobile/src/components/saldo/PainelSaldo.tsx`; PR #68 e PR #119. | `tests/service/saldo.test.ts` e `tests/screens/ResumoFinanceiro.test.tsx` foram executados e passaram; cobrem saldo anterior, recálculo e rótulos, não o saldo acumulado. | **Implementado com divergência.** A regra foi validada, mas o produto ainda usa a apresentação anterior à D30. | [#143](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/143): implementar o saldo acumulado, o novo cálculo do saldo anterior e os nomes; atualizar testes. Correção não integrada. |
| Metas | **RF12, RF13, RF14, RF20 e RF36** | Meta de gasto é um limite mensal para o total de despesas do mês, sem vínculo obrigatório com categoria; inclui despesas sem categoria e previstas. Meta de investimento usa o valor acumulado informado, com total ou aporte (RN22). | [D33](decisoes.md#d33); R10 confirmou a meta ampla e as duas formas de registro; RFs Vigentes. | UC12; RN22; fluxos A a E do UC12. | A meta de gasto exige uma categoria ativa e soma apenas as despesas dessa categoria. A meta de investimento aceita total ou aporte. Progresso, prazo e situações são calculados. | `mobile/src/features/metas/calculadoras.ts` (`calcularRealizadoGasto` exige `categoria_id`); `mobile/src/features/metas/validation.ts` (categoria obrigatória); `mobile/src/features/metas/service.ts`; PR #120 e PR #138. | `tests/service/metas.calculadoras.test.ts` foi executado e passou; confirma a dependência de categoria e não cobre despesas sem categoria na meta ampla. | **Implementado com divergência.** O requisito está correto; a implementação da meta de gasto é anterior à D33 revista. | [#158](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/158): retirar a categoria, somar todas as despesas do mês, tratar metas já gravadas e atualizar testes e sincronização. Correção não integrada. |
| Alertas | **RF37 e RF38** | Alerta de aproximação a partir de 80% e de ultrapassagem acima de 100%, para categoria e meta de gasto; novo alerta a cada nova travessia; mensagem sem julgamento; respeito ao RF58 (RN03). | [D31](decisoes.md#d31), revista após a R10. A R10 confirmou a repetição e os alertas de metas; mês sem receitas, fronteira de 100%, detalhes da travessia e textos não foram integralmente discutidos. | UC05, UC09 e UC12; RN02, RN03 e RN14. | Emite alertas apenas para categorias; mantém no máximo um alerta de cada tipo por categoria e mês; usa `preferencias_alertas_por_tipo`, e não a preferência "limite" do UC14; não emite alertas de metas de gasto. | `mobile/src/features/alertas/service.ts` (`consumos`, `classificar`, `comRecalculoDeAlertas`); `mobile/src/features/alertas/notificacoes.ts`; PR #118. | `tests/service/alertas-uc05.test.ts` foi executado e passou; cobre 80%, 100%, mês sem renda, categorias sem limite e deduplicação mensal. Não cobre metas nem nova travessia. | **Implementado parcialmente.** D31 não está integralmente homologada nem integralmente implementada. | [#146](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/146) para alertas de metas; [#157](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/157) para nova travessia; [#147](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/147) para a preferência; [#145](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/145) para o percentual com uma casa decimal. Nenhuma correção integrada. |
| Notificações | **RF58** | Dois tipos configuráveis, "limite" (aproximação e ultrapassagem) e "conquistas"; ambos começam desativados, conforme a D25. A R10 registra uma revisão posterior: Maria Vitória propôs ativar os avisos ao criar a primeira meta, com opção de desativação, e Leinad concordou. Não foram definidos os tipos ativados, o comportamento se o usuário já tiver desativado notificações, a permissão do sistema, a persistência nem a sincronização. | [D25](decisoes.md#d25) e [D27](decisoes.md#d27); revisão registrada na [R10](atas/posts/r10.md), sem detalhamento. | UC05, UC12, UC13 e UC14; RF46; RN03; RN18. | As preferências do UC14 começam desativadas; conquistas respeitam a preferência e a permissão do aparelho. O UC05 usa configuração própria e ignora a preferência "limite". Não há ativação na primeira meta. A gravação com conta fica com `estado_sync = 'pendente'`, mas não há envio nem restauração das preferências. | `mobile/src/features/notificacoes/padroes.ts`; `mobile/src/features/notificacoes/preferencias.ts`; `mobile/src/features/notificacoes/useNotificacoes.ts`; `mobile/src/features/conquistas/emissao.ts`; `mobile/src/features/alertas/service.ts`; PR #127. | `tests/features/notificacoes/preferencias.test.ts` foi executado e passou; cobre estado inicial, alteração, isolamento por dono e marcação de pendência. Não cobre a ativação na primeira meta nem a sincronização/restauração. | **Implementado parcialmente.** A preferência existe, mas não é consumida pelo UC05 e não há evidência de sincronização. A revisão da R10 não foi implementada. | [#147](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/147): consumir "limite" no UC05. A ativação na primeira meta e a sincronização das preferências não têm issue específica; devem ser incluídas no escopo da #147 ou em issue própria, sem retirar o RF58. |
| Conta | **RF05** | Sem conta: limpeza da base local mediante confirmação, inclusive offline. Com conta: conexão e senha atual, pedido registrado no servidor, limpeza da base da conta após o recebimento e encerramento da sessão; fila diária de remoção; prazos de 30 e 60 dias (RN04). | [D29](decisoes.md#d29) e [D35](decisoes.md#d35); R10 concordou com o prazo de 30 dias; estados, mensagens e ausência de aviso individual seguem pendentes. A [#142](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/142) registra a publicação das Security Rules e a validação da sincronização real, mas não a fila de exclusão. | UC10 e UC11; RN04 e RN06; RNF17 e RNF34. | A solicitação com senha, o pedido e o comprovante, o bloqueio de novas gravações, a limpeza local, a retomada e o bloqueio de entrada estão implementados. O script e o workflow da fila existem. A publicação das Rules foi relatada; o processamento remoto da exclusão não foi comprovado. | `mobile/src/features/conta/remocao.ts`; `firestore.rules` (`pedidos_remocao`, `comprovantes_remocao`, `semPedidoDeRemocao`); `scripts/remocao-conta/processar.mjs`; `.github/workflows/processar-remocao-conta.yml`; PR #137, integrado pelo PR #154. | `tests/service/conta/remocao-conta.test.ts` tem 8 testes; foi executado com a configuração oficial e passou 8/8. Os testes de Rules existem; a #142 confirma a publicação das regras, mas não executa a fila de exclusão. | **Implementado parcialmente / sem evidência suficiente.** O código local está presente; a execução remota nunca foi comprovada. As 7 execuções agendadas entre 02/12 e 08/12/2026 falharam na etapa "Autenticar no Google Cloud"; a mais recente registra `invalid_target`; não há execução bem-sucedida. | [#151](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/151): corrigir a identidade federada do workflow, executar na `main` e registrar a evidência; validar D29/D35 e a política de backups. Correção não integrada. |
| Lançamentos previstos | **RF07, RF09, RF10, RF15, RF17, RF18 e RF43** | Lançamento com data futura é previsto, entra no mês da data e deve ser identificado como "Previsto" nas listas e no resumo (RN12). | [D32](decisoes.md#d32); R10 confirmou a identificação e a soma imediata. Recorrência anual em 29/02 e edição de séries não foram tratadas. | UC01, UC02, UC03, UC05, UC09 e UC12; RN12 e RN19. | Os lançamentos futuros já entram nos totais do mês, mas não são identificados como "Previsto" nas listas nem no resumo. | `mobile/src/features/resumo/service.ts` (totais por data); telas de receitas, despesas e resumo; PR #48, PR #55 e PR #69. | Não há teste específico da marcação "Previsto". | **Implementado parcialmente.** O valor entra nos cálculos; a identificação visual está ausente. | [#140](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/140): identificar os previstos nas listas e no resumo e atualizar testes. Correção não integrada. |
| Conquistas | **RF44, RF45 e RF46** | Selos "No verde" e "Primeira meta concluída"; 100 pontos por meta de investimento alcançada; notificação de conquista respeitando o RF58 e a permissão do aparelho (D28). | [D28](decisoes.md#d28); R10 registrou a preferência por níveis de bronze, prata e ouro, sem definir os critérios. | UC13; RF44 a RF46. | Os selos, a pontuação e os níveis simbólicos estão implementados; a notificação de conquista respeita a preferência e a permissão. Os critérios e a forma final dos níveis dependem de validação. | `mobile/src/features/conquistas/avaliacao.ts`; `mobile/src/features/conquistas/emissao.ts`; `mobile/src/components/conquistas/CartaoPontos.tsx`; PR #132. | `tests/screens/Conquistas.test.tsx` e o roteiro `tests/MANUAL-UC13.md` existem; não foram executados nesta análise. | **Implementado parcialmente / proposta pendente de validação.** Não há divergência funcional comprovada; faltam aceite e definição dos níveis. | [#149](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/149): validar D28 e D33 e registrar a evidência. |
| Autenticação | **RF01 e RF31** | Conta opcional com e-mail e senha, confirmação de e-mail, política de senha e ligações temporárias (RN23). | [D34](decisoes.md#d34); a R10 demonstrou o fluxo, mas não registrou concordância sobre exigir e-mail. | UC10; RN23. | O cadastro, a confirmação, a recuperação e a política de senha seguem a proposta D34. | `mobile/src/features/conta/auth.firebase.ts`; `mobile/src/features/conta/validation.ts`; PR #81. | Testes de conta existem; não foram executados nesta análise. | **Implementado conforme a proposta, com validação pendente.** Não há divergência de código; a substituição parcial da D12 não foi aceita formalmente. | Validação com a cliente e as representantes; sem issue de código específica. |
| Resumo | **RF40 / UC03 (calendário)** | O resumo apresenta receitas por dia; na R10, Leinad preferiu o calendário. A transcrição não registra a escolha de Maria Vitória. | Preferência registrada na [R10](atas/posts/r10.md); UC03. | UC03; RF11 e RF40. | O resumo usa o calendário de receitas por dia, sem alternância entre lista e calendário. | `mobile/src/components/resumo/CalendarioReceitas.tsx`; `mobile/src/app/index.tsx`; commit `c5174ef` (PR #139), integrado à `main`; o PR #69 criou o resumo. | `tests/screens/Resumo.test.tsx` foi executado e passou; verifica o calendário, a seleção de dias e os totais. | **Implementado conforme a preferência registrada; validação parcial.** Falta registrar a posição de Maria Vitória. | [#144](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/144): o texto da issue está desatualizado; a implementação já existe. Manter aberta apenas para validação, se a equipe assim decidir. |

### Alcance da validação de sincronização da #142

A [#142](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/142) registra, conforme relato da equipe, a publicação das Security Rules no Firebase real e a validação do envio e da restauração em aparelho com conta nos UC01, UC02, UC06, UC08, UC12 e UC16, além da convergência entre dois aparelhos (RNF26 e RNF36). O registro está em [Requisitos não funcionais](requisitos_nao_funcionais.md#verificacao-da-sincronizacao-no-firebase-real).

| Comportamento | Coberto pela #142? | Limite da evidência |
| --- | --- | --- |
| Publicação das Security Rules no Firebase real | Sim, conforme relato da equipe. | O relato não substitui a inspeção do console nem comprova cada regra individualmente. |
| Envio e restauração em aparelho com conta | Sim, nos UC01, UC02, UC06, UC08, UC12 e UC16. | Não há detalhamento por fluxo neste documento. |
| Convergência entre réplicas | Sim, entre dois aparelhos. | Não abrange todos os casos de conflito da RN07. |
| Sincronização das preferências de notificação | Não. | `preferencias_notificacao` não é enviada nem restaurada pelo código analisado. |
| Isolamento entre contas | Não explicitamente. | A #142 não registra troca de conta nem acesso cruzado. |
| Solicitação de exclusão de conta | Não. | O fluxo do RF05 não faz parte dos UCs validados pela #142. |
| Processamento remoto da exclusão | Não. | As 7 execuções do workflow falharam na autenticação federada; não há execução bem-sucedida. |

Portanto, a publicação das Rules e a validação da sincronização **não comprovam** a solicitação nem o processamento remoto da exclusão de conta. A #142 também não comprova a sincronização das preferências de notificação nem o isolamento entre contas.

### Cenários de teste necessários para os saldos (RF34 e RF35)

Os cenários abaixo não foram implementados nesta análise; ficam registrados para a correção da [#143](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/143).

1. **Mês sem saldo inicial:** o saldo anterior soma os resultados de todos os meses anteriores com lançamentos; sem lançamentos anteriores, não há dados de saldo anterior e o saldo acumulado é igual ao resultado do mês.
2. **Múltiplos meses anteriores:** o saldo anterior de cada mês corresponde ao acumulado do mês imediatamente anterior, e não apenas ao resultado desse mês.
3. **Saldo inicial com mês de referência:** no mês de referência, o saldo anterior é o próprio saldo inicial; o saldo acumulado é o saldo inicial mais o resultado do mês.
4. **Meses anteriores ao mês de referência:** não apresentam saldo anterior nem saldo acumulado; os lançamentos continuam entrando apenas no resultado de cada mês.
5. **Alteração do saldo inicial:** alterar o valor ou o mês de referência recalcula o saldo anterior e o saldo acumulado desde o mês mais antigo entre a referência anterior e a nova, sem alterar o resultado, o indicador e os alertas já emitidos.
6. **Resultado negativo com saldo acumulado positivo:** o alerta de saldo negativo considera apenas o resultado do mês; o saldo acumulado positivo não impede o alerta.

### Responsáveis pelas divergências

| Divergência | Issue | Responsável observado | Situação |
| --- | --- | --- | --- |
| Saldo acumulado e novos nomes | [#143](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/143) | Sem responsável no GitHub em 08/12/2026 | Aberta; correção não integrada. |
| Meta de gasto sobre o total de despesas | [#158](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/158) | Sem responsável no GitHub em 08/12/2026 | Aberta; correção não integrada. |
| Alertas de metas de gasto | [#146](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/146) | Sem responsável no GitHub em 08/12/2026 | Aberta; correção não integrada. |
| Repetição de alertas por nova travessia | [#157](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/157) | Sem responsável no GitHub em 08/12/2026 | Aberta; correção não integrada. |
| Preferência "limite" no UC05 | [#147](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/147) | Sem responsável no GitHub em 08/12/2026 | Aberta; correção não integrada. |
| Identificação de lançamentos previstos | [#140](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/140) | Sem responsável no GitHub em 08/12/2026 | Aberta; correção não integrada. |
| Execução remota da exclusão de conta | [#151](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/151) | Natan França no GitHub | Aberta; código local integrado, workflow sem execução bem-sucedida. |
| Validação das conquistas e níveis | [#149](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/149) | Sem responsável no GitHub em 08/12/2026 | Aberta; implementação existe, aceite pendente. |
| Calendário no resumo | [#144](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/144) | Sem responsável no GitHub em 08/12/2026 | Implementação existe; texto da issue e validação parcial pendentes. |

A issue #162 não pode ser considerada integralmente atendida enquanto essas divergências permanecerem sem correção integrada ou sem decisão formal de retirada do recorte. Nenhum requisito foi retirado do MVP nesta análise.

## Pontos para validação

Os seguintes pontos ainda precisam ser confirmados com a cliente:

- RF57, incluído na revisão da avaliação cruzada para mitigar riscos ([D07](decisoes.md#d07)), ainda sem confirmação da cliente;
- RF65, RF66 e RF67, requisitos latentes de categoria identificados pela equipe na escrita dos casos de uso ([D16](decisoes.md#d16));
- Faixa percentual de 1% a 100% da RN14 e normalização dos limites antigos fora dela ([D24](decisoes.md#d24), [issue #71](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/71));
- Limite percentual em mês sem receitas, fronteira de 100%, regra de travessia dos alertas e textos das faixas do indicador ([D31](decisoes.md#d31));
- Regras de datas das recorrências, edição de séries com ocorrências alteradas e identificação dos lançamentos previstos ([D32](decisoes.md#d32));
- E-mail e senha no cadastro da conta opcional (RF01), que substituem parcialmente a [D12](decisoes.md#d12), com a política de senha, a confirmação do e-mail e a validade das ligações da RN23 ([D34](decisoes.md#d34));
- Estados, mensagens e comunicação da exclusão de conta na RN04 ([D35](decisoes.md#d35));
- Contas diferentes no mesmo aparelho (RF06, RF59, RF61 e RF62): definir o isolamento dos dados locais por conta, incluindo dados criados durante o uso sem cadastro; o tratamento das alterações ainda não sincronizadas ao encerrar uma sessão ou alternar contas; e a possibilidade de associação ou mesclagem dos dados locais com a conta autenticada. A limpeza prevista no RF05 segue a separação de bases da RN04 e da D29. O tratamento de transferências e mesclagem entre contas permanece pendente de validação.
- Distinção, no RF12, entre meta de investimento ou poupança e orientação sobre investimentos ([D01](decisoes.md#d01)), preservada a redação vigente;
- Regras de apuração do valor realizado, situações e conclusão das metas financeiras na RN22, que detalham o RF36 ([D33](decisoes.md#d33));
- Aceite das clientes sobre os marcos de concessão de selos (RF44) e os 100 pontos por meta de investimento alcançada (RF45), conforme a proposta da [D28](decisoes.md#d28);
- Vínculos das características CP7 e CP8 com os objetivos específicos, registrados na [Solução Proposta, seção 2.3](solucao.md#23-caracteristicas-de-produto-mapeadas-com-os-objetivos-especificos-do-produto): CP7 contribui principalmente para o OE4 e secundariamente para o OE2, e CP8 contribui da mesma forma para o OE4 e o OE2. **Estado de validação: proposto, pendente de confirmação pela cliente.** Nenhuma ata registra a confirmação; a [R07](atas/posts/r07.md) registra apenas que os grupos (CP7) ficam fora do MVP. O estado dos vínculos está detalhado na [seção 5.5 de Engenharia de requisitos](engenharia_de_requisitos.md#estado-de-validacao-dos-vinculos-com-os-objetivos).

## Histórico de versões

| Versão | Data | Descrição | Autor |
|---|---|---|---|
| 1.0 | 22/09/2026 | Adiciona requisitos funcionais e não funcionais | Evellyn Rocha |
| 1.1 | 22/09/2026 | Ajusta relação CP/RF conforme a versão atual das CPs | Dante Scarpati |
| 1.2 | 28/09/2026 | Correção inicial de requisitos e formatação [RNF05/RNF23, RNF (tabela), RNF08/RNF09/RNF31, RNF14, RF (lista), RF22/RF30/RF51/RF53, RF39, RF42] | Caio Pacheco |
| 1.3 | 28/09/2026 | Reverte "correção inicial de requisitos e formatação [RNF05/RNF23, RNF (tabela), RNF08/RNF09/RNF31, RNF14, RF (lista), RF22/RF30/RF51/RF53, RF39, RF42]" | Caio Pacheco |
| 1.4 | 28/09/2026 | Ajuste de requisitos de acordo com o feedback do grupo anterior | Erick Alves |
| 1.5 | 28/09/2026 | Atualiza os requisitos funcionais com o feedback do monitor e do grupo externo | Erick Alves |
| 1.6 | 29/09/2026 | Adiciona correção dos requisitos | Natan França |
| 1.7 | 10/10/2026 | Adiciona feedback do grupo Cybersetor | Natan França |
| 1.8 | 13/10/2026 | Corrige a seção 2.5, adiciona requisitos e regras de negócio e adiciona o vídeo da apresentação da Unidade II | Dante Scarpati |
| 1.9 | 26/10/2026 | Adiciona novas regras de negócio | Natan França |
| 1.10 | 26/10/2026 | Corrige a fórmula da RN15 | Natan França |
| 1.11 | 26/10/2026 | Corrige RN02 | Natan França |
| 1.12 | 27/10/2026 | Adiciona regra de negócio de recorrência de despesas e receitas | Natan França |
| 1.13 | 27/10/2026 | Adiciona requisitos latentes de categoria | Natan França |
| 1.14 | 27/10/2026 | Ajusta regra de negócio em relação às cores | Natan França |
| 1.15 | 27/10/2026 | Atualiza regras de negócio | Natan França |
| 1.16 | 31/10/2026 | Ajusta RNFs à arquitetura com Firebase e app móvel | Bruno Duarte |
| 1.17 | 03/11/2026 | Inclui as colunas Origem e Situação, a legenda da situação, a tabela de requisitos retirados e novos pontos para validação; inclui o histórico de versões | Bruno Duarte |
| 1.18 | 05/11/2026 | Relaciona os requisitos de uso local, backup e sincronização à decisão D20 | Equipe UniCash |
| 1.19 | 07/11/2026 | Ajusta os requisitos ao modelo local-first (issue #21): retira a regra de precedência da RN06 e a exigência de usuário autenticado dos RF11, RF34, RF35, RF40 a RF43 e RF59; ajusta RF63 e RN04; inclui a RN21 | Dante Scarpati |
| 1.20 | 10/11/2026 | Confirma o RF59 como requisito vigente do MVP e remove sua pendência de validação. | Equipe UniCash |
| 1.21 | 10/11/2026 | Retira do escopo atual os fluxos de importação, extração, anexos de comprovantes e backup por arquivo (Won't have now), conforme a D23. | Erick Alves |
| 1.22 | 11/11/2026 | Define a apresentação dos percentuais com uma casa decimal na RN21 (issue #21) | Dante Scarpati |
| 1.23 | 12/11/2026 | Registra o estado de validação dos vínculos de CP7 e CP8 com os objetivos específicos nos pontos para validação (issue #19) | Equipe UniCash |
| 1.24 | 16/11/2026 | Revisa requisitos (issue #20): campos de RF07 e RF15 conforme RN08, RN10 e RN19; harmoniza RF59, RF61 e RF62 com o uso local sem conta (D20, D21); registra pendências de RF01, RF12, RF36, RF44 e RF45 nos pontos para validação | Leonardo Alves |
| 1.25 | 17/11/2026 | Complementa o RF62 com referência à RN07 e registra pendência sobre contas diferentes no mesmo aparelho (issue #20) | Leonardo Alves |
| 1.26 | 26/11/2026 | Ajusta o RF58 ao protótipo: um tipo "limite" para aproximação e ultrapassagem e estado inicial desativado (D25) | Bruno Duarte |
| 1.27 | 27/11/2026 | Alinha RF05, RN04 e RN06 à exclusão de conta e à limpeza local da D29 | Equipe UniCash |
| 1.28 | 29/11/2026 | Harmoniza RF59, RF62 e RN06 quanto a persistencia local, elegibilidade, vinculacao e sincronizacao (issue #111) | Evellyn Rocha |
| 1.29 | 30/11/2026 | Distingue resultado do mês, saldo anterior, saldo acumulado e saldo inicial no RF34, no RF35 e nas RN15 a RN18, conforme a proposta D30 (issue #103) | Dante Scarpati |
| 1.30 | 30/11/2026 | Define as fronteiras e os textos das faixas da RN02, a frequência e a reemissão dos alertas da RN03, o limite percentual em mês sem receitas e a relação entre limites e metas de gasto na RN14, conforme a proposta D31 (issue #113) | Dante Scarpati |
| 1.31 | 30/11/2026 | Define os lançamentos previstos na RN12 e as datas inexistentes e a edição de séries na RN19, conforme a proposta D32 (issue #104) | Dante Scarpati |
| 1.32 | 30/11/2026 | Inclui a RN22, com as regras de cálculo, situações e conclusão das metas financeiras, e a referência nos RF12, RF13, RF14, RF20 e RF36, conforme a proposta D33 (issue #106) | Dante Scarpati |
| 1.33 | 30/11/2026 | Inclui a RN23 sobre conta, senha e confirmação de e-mail e ajusta o RF01 e o RF31, que passam a Proposto, conforme a proposta D34 (issue #108) | Dante Scarpati |
| 1.34 | 30/11/2026 | Inclui na RN04 os estados do pedido de exclusão e a comunicação ao usuário, conforme a proposta D35 (issue #109) | Dante Scarpati |
| 1.35 | 30/11/2026 | Registra na RN14 e nos pontos para validação que a faixa percentual de 1% a 100% depende da homologação da cliente (issue #87) | Dante Scarpati |
| 1.36 | 30/11/2026 | Complementa RF67, RN13 e RN14 com a politica proposta de exclusao de categorias (issue #105) | Evellyn Rocha |
| 1.37 | 30/11/2026 | Complementa RN07, RN22 e RF46 com as regras de conquistas e pontuacao (issue #107) | Evellyn Rocha |
| 1.38 | 30/11/2026 | Formaliza RF68 como proposta associada a CP4 e ao UC07 (issue #86) | Evellyn Rocha |
| 1.39 | 01/12/2026 | Passa o RF34 e o RF35 a Vigente e registra o alerta de saldo negativo sempre ativo na RN18, validados na R10 (issue #103) | Dante Scarpati |
| 1.40 | 01/12/2026 | Revisa a frequência dos alertas da RN03 para nova travessia, conforme a R10 e a D31 (issue #113) | Dante Scarpati |
| 1.41 | 01/12/2026 | Registra na RN12 e na RN19 as confirmações da R10 sobre lançamentos previstos e recorrências mensais (issue #104) | Dante Scarpati |
| 1.42 | 01/12/2026 | Revisa a RN22 e a RN14 para a meta de gasto sobre o total de despesas e as duas formas de registrar o valor guardado, conforme a R10 (issue #106) | Dante Scarpati |
| 1.43 | 08/12/2026 | Inclui a conciliação entre requisitos, decisões e implementação da tag v1.0.0 e da main, com matriz por RF, cenários de teste de saldo, alcance da validação de sincronização da #142 e responsáveis pelas divergências; registra a revisão da R10 sobre notificações na primeira meta (issue #162) | Leonardo Ramiro Alves de Oliveira |
