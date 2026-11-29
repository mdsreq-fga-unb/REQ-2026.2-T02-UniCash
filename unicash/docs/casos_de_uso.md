# Casos de Uso

## Visão geral

O diagrama a seguir apresenta o ator principal, os casos de uso do UniCash e os relacionamentos de inclusão e extensão entre eles.


```mermaid
flowchart LR
    U(("👤<br/>Usuário"))
 
    subgraph UniCash["Sistema UniCash"]
        UC01([UC01<br/>Gerenciar receitas])
        UC02([UC02<br/>Gerenciar despesas])
        UC03([UC03<br/>Consultar resumo financeiro])
        UC04([UC04<br/>Gerenciar saldo mensal])
        UC05([UC05<br/>Monitorar limites de gastos])
        UC06([UC06<br/>Gerenciar categorias])
        UC07([UC07<br/>Consultar evolução mensal])
        UC08([UC08<br/>Gerenciar saldo inicial])
        UC09([UC09<br/>Monitorar consumo por categoria])
        UC10([UC10<br/>Autenticar usuário])
        UC11([UC11<br/>Gerenciar perfil])
    end
 
    U --- UC01
    U --- UC02
    U --- UC03
    U --- UC04
    U --- UC05
    U --- UC06
    U --- UC07
    U --- UC08
    U --- UC09
    U --- UC10
    U --- UC11
 
    UC04 -.->|"«include»"| UC01
    UC04 -.->|"«include»"| UC02
    UC03 -.->|"«include»"| UC04
    UC05 -.->|"«include»"| UC09
    UC07 -.->|"«extend»"| UC03
    UC08 -.->|"«extend»"| UC04
    UC05 -.->|"«extend»"| UC02
    UC05 -.->|"«extend»"| UC06
    UC11 -.->|"«include»"| UC10
```

<div class="pagina-casos-de-uso" markdown="1">
## UC01 - Gerenciar receitas
 
- **Ator principal:** Usuário.
- **Valor:** manter o registro fiel das entradas de dinheiro, para que totais, saldo e indicadores reflitam a realidade.
- **Requisitos funcionais:** RF07, RF08 , RF09, RF10.
 

### Pré-condições

- A base local está disponível (RN06).
- O usuário abriu o aplicativo. A conexão só é necessária para sincronizar, não para operar localmente.

#### Condições específicas por operação

- **Registrar (A):** não exige a existência de receitas anteriores.
- **Filtrar (B):** pode ser realizado mesmo quando não existem receitas registradas ou resultados para o período selecionado (FA04).
- **Detalhar (B), editar (C) ou excluir (D):** exige a seleção de uma receita existente e pertencente ao usuário.

### Pós-condições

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
2. O sistema lista as receitas do mês corrente, da data mais recente para a mais antiga (RN12), mostrando data completa (dia, mês e ano), título e valor.
3. O usuário escolhe uma operação: **registrar** (A), **filtrar ou detalhar** (B), **editar** (C) ou **excluir** (D).
#### A - Registrar receita (RF07)
 
1. O usuário aciona "Nova receita".
2. O sistema apresenta o formulário com valor, data, título, descrição (opcional) e a opção de recorrência (RN19). Se o usuário indica recorrência, o sistema abre um formulário para informar o intervalo (um número) e a unidade (dias, meses ou anos) e, opcionalmente, a data de término (RN19).
3. O usuário preenche os campos e solicita o registro.
4. O sistema valida no aparelho, antes da gravação na base local: data, título e valor são obrigatórios (RN08); o valor respeita a RN09; título e descrição respeitam a RN10. Se houver recorrência, o intervalo deve ser maior que zero e a data de término, quando informada, deve ser igual ou posterior à data de início (RN19).

5. O sistema persiste a receita na base local. Se houver recorrência, as ocorrências são geradas conforme a periodicidade e cada uma é registrada individualmente (RN19).
6. Na mesma operação, o sistema recalcula totais, saldo e indicadores afetados. O registro só é confirmado após a conclusão bem-sucedida da gravação e do recálculo (RNF35, EX03).

7. Se houver conexão, o sistema sincroniza a receita com o servidor.
8. A nova receita aparece na lista.
#### B - Filtrar e detalhar (RF08)
 
1. O usuário informa uma data única ou um período.
2. O sistema valida o filtro (data inicial menor ou igual à final) e apresenta as receitas correspondentes (RN12).
3. O usuário seleciona uma receita e o sistema exibe todos os seus dados.
#### C - Editar receita (RF09)
 
1. O usuário seleciona a receita e aciona "Editar".
2. O sistema apresenta o formulário preenchido com os dados atuais.
3. O usuário altera um ou mais campos, qualquer um deles (RN20), inclusive a recorrência, e solicita o salvamento. Se a receita pertence a uma série recorrente, o sistema pergunta o alcance da alteração: só esta, esta e as próximas ou todas (FA08).
4. O sistema valida os dados (RN08, RN09, RN10) e, se houver recorrência, o intervalo e a data de término (RN19).
5. O sistema persiste a alteração localmente e recalcula todos os totais afetados, inclusive o mês de origem e o de destino quando a data muda de mês (RN07, RN12).
6. Se houver conexão, o sistema sincroniza a alteração.
7. O sistema confirma a edição.
#### D - Excluir receita (RF10)
 
1. O usuário seleciona a receita e aciona "Excluir".
2. Se a receita pertence a uma série recorrente, o sistema pergunta o alcance da exclusão: só esta, esta e as próximas ou todas (FA08). Em seguida, solicita confirmação explícita informando o alcance escolhido (RN11).
3. O usuário confirma.
4. O sistema exclui a receita e, na mesma operação, recalcula totais, saldo, indicadores e alertas (RN11).
5. Se houver conexão, o sistema sincroniza a exclusão.
6. O sistema informa que a receita foi excluída. A exclusão é definitiva (RN11).
### Fluxos alternativos
 
- **FA01 - Operação offline:** o sistema grava localmente, marca a alteração como pendente de sincronização e sincroniza quando a conexão voltar (RN06, RF62).
- **FA02 - Data futura:** o sistema aceita a data e contabiliza a receita no mês dessa data (RN12).
- **FA03 - Sem filtro:** o sistema mostra o mês corrente (RN12).
- **FA04 - Nenhum registro:** o sistema exibe "Nenhum registro" e sugere alterar o filtro.
- **FA05 - Cancelamento:** se o usuário desiste da edição ou não confirma a exclusão, nada é alterado.
- **FA06 - Edição que muda a data de mês:** o sistema recalcula o mês anterior e o novo mês (RN07, RN12).
- **FA07 - Receita recorrente:** o sistema gera as ocorrências conforme a periodicidade informada, respeitando a data de início e, quando informada, a de término; cada ocorrência entra individualmente nos totais, saldos e indicadores (RN19). Para recorrência sem data de término, o sistema gera as ocorrências até 12 meses à frente e completa a geração sempre que o aplicativo é aberto. Cada ocorrência tem identificador derivado da série e da data, de modo que a geração não duplica ocorrências, inclusive depois de restaurar os dados da nuvem (RN19, RNF26).
- **FA08 - Edição ou exclusão de receita recorrente:** o sistema pergunta o alcance da operação: **só esta** (altera ou exclui apenas a ocorrência selecionada), **esta e as próximas** (aplica a partir da ocorrência selecionada, inclusive) ou **todas** (aplica a toda a série). O sistema recalcula os totais, saldos e indicadores dos meses afetados na mesma operação (RN11, RN19). Cancelar a pergunta de alcance ou a confirmação não altera nada (FA05).
### Exceções
 
Cada exceção indica o passo em que ocorre e o ponto de retorno.
 
- **EX01 - Dados inválidos (A4 e C4):** o sistema não grava e mostra o motivo ao lado de cada campo inválido (RN08, RN09, RN10, RN19, RNF04, RNF14). **Retorno:** ao passo 3 do fluxo A ou C, com os dados digitados preservados. Mensagens:
  - data não informada: "Informe a data da receita."
  - título não informado ou só com espaços: "Informe o título da receita."
  - título com mais de 80 caracteres: "O título deve ter até 80 caracteres."
  - valor não informado: "Informe o valor da receita."
  - valor menor ou igual a zero ou com mais de duas casas decimais: "O valor deve ser maior que zero, com no máximo duas casas decimais."
  - valor acima do limite: "O valor máximo permitido é R$ 999.999.999,99."
  - descrição com mais de 255 caracteres: "A descrição deve ter até 255 caracteres."
  - intervalo da recorrência menor ou igual a zero: "O intervalo da recorrência deve ser maior que zero."
  - término anterior ao início: "A data de término deve ser igual ou posterior à data de início."
- **EX02 - Período inválido (B2):** a data inicial é posterior à final. O sistema não aplica o filtro e informa: "A data inicial deve ser anterior ou igual à data final." **Retorno:** ao passo 1 do fluxo B, com as datas digitadas preservadas.
- **EX03 - Falha na persistência local ou no recálculo (A5 e A6, C5, D4):** o sistema não confirma a operação, nenhum registro ou saldo permanece parcialmente alterado (RN11, RNF05) e informa: "Não foi possível salvar. Nenhuma alteração foi feita. Tente novamente." **Retorno:** ao passo 3 do fluxo A ou C, com os dados preservados; no fluxo D, à lista de receitas (passo 2 do fluxo principal).
- **EX04 - Falha na sincronização (A7, C6, D5):** a operação já está concluída na base local. O registro permanece pendente de sincronização e é reenviado quando houver conexão. **Retorno:** o fluxo segue normalmente no passo seguinte (A8, C7 ou D6).
- **EX05 - Conflito de sincronização (depois de A7, C6 ou D5):** aplica-se a RN07; em edição contra exclusão, a exclusão prevalece. **Retorno:** ao concluir a sincronização, a lista de receitas é atualizada (passo 2 do fluxo principal).
- **EX06 - Receita inexistente ou já excluída (B3, C1, D1):** o sistema informa: "Esta receita não está mais disponível." **Retorno:** à lista de receitas atualizada (passo 2 do fluxo principal).
- **EX07 - Acesso a receita de outro usuário (B3, C1, D1):** o sistema nega o acesso (RNF03) e informa: "Você não tem acesso a esta receita." **Retorno:** à lista de receitas (passo 2 do fluxo principal).
- **EX08 - Falha na leitura local (passo 2 do fluxo principal, B2, B3 e C2):** o sistema informa: "Não foi possível carregar as receitas. Tente novamente." e oferece a ação "Tentar novamente". **Retorno:** ao passo 1 do fluxo principal, ao tentar novamente.
### Requisitos e regras associados
 
- **Funcionais:** RF07, RF08, RF09, RF10. Relacionados: RF11, RF34, RF39 (recálculo), RF59, RF62.
- **Não funcionais específicos:** RNF03, RNF04, RNF05, RNF07, RNF08 , RNF14, RNF26 e RNF35, RNF27, RNF33, RNF36, RNF38.
- **Regras de negócio:** RN06, RN07, RN08, RN09, RN10, RN11, RN12, RN13, RN19, RN20.
----

## UC02 - Gerenciar despesas
 
- **Ator principal:** Usuário.
- **Valor:** registrar e classificar os gastos, base de todos os totais, limites e alertas.
- **Requisitos funcionais:** RF15, RF16, RF17, RF18.
 

### Pré-condições

- A base local está disponível (RN06).
- As categorias padrão existem: Casa, Alimentação, Mobilidade, Estudos, Saúde, Lazer e Reserva financeira (RN13). As categorias são gerenciadas no UC06.

#### Condições específicas por operação

- **Registrar (A):** não exige a existência de despesas anteriores. A associação a uma categoria é opcional (FA01, RN13).
- **Filtrar (B):** pode ser realizado mesmo quando não existem despesas registradas ou resultados para os filtros selecionados (FA04).
- **Detalhar (B), editar (C) ou excluir (D):** exige a seleção de uma despesa existente e pertencente ao usuário.

### Pós-condições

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
2. O sistema lista as despesas do mês corrente, da mais recente para a mais antiga (RN12), em tabela com data, título, valor e categoria.
3. O usuário escolhe uma operação: **registrar** (A), **filtrar ou detalhar** (B), **editar** (C) ou **excluir** (D).
#### A - Registrar despesa (RF15)
 
1. O usuário aciona "Nova despesa".
2. O sistema apresenta o formulário com valor, data, título, descrição (opcional), categoria (opcional) e classificações opcionais (fixa ou variável, essencial ou não essencial, RN13) e a opção de recorrência. Se o usuário indica recorrência, o sistema abre um formulário para informar o intervalo (um número) e a unidade (dias, meses ou anos) e, opcionalmente, a data de término (RN19).
3. O usuário preenche os campos e solicita o registro.
4. O sistema valida no aparelho, antes da gravação na base local (RN08, RN09, RN10) e, se houver recorrência, o intervalo (maior que zero) e a data de término (igual ou posterior ao início, RN19).
5. O sistema persiste a despesa localmente. Se houver recorrência, as ocorrências são geradas conforme a periodicidade e cada uma é registrada individualmente (RN19).
6. Na mesma operação, o sistema recalcula totais, saldo, indicadores de limite e alertas afetados (UC04, UC05 e UC09). O registro só é confirmado após a conclusão bem-sucedida da gravação e do recálculo (RNF35, EX02).
7. Se houver conexão, o sistema sincroniza a despesa.
8. A nova despesa aparece na lista.
#### B - Filtrar e detalhar (RF16)
 
1. O usuário filtra por data única, período e/ou categoria.
2. O sistema valida o filtro e mostra os resultados ordenados (RN12).
3. O usuário seleciona uma despesa e o sistema exibe seus detalhes.
#### C - Editar despesa (RF17)
 
1. O usuário seleciona a despesa e aciona "Editar".
2. O sistema apresenta o formulário preenchido; o usuário altera os campos, qualquer um deles (RN20), e salva. Se a despesa pertence a uma série recorrente, o sistema pergunta o alcance da alteração: só esta, esta e as próximas ou todas (FA08).
3. O sistema valida no cliente e, na sincronização, nas Security Rules (RN08, RN09, RN10; RNF04) e, se houver recorrência, o intervalo (maior que zero) e a data de término (igual ou posterior ao início, RN19); persiste localmente e recalcula saldo, totais, limites e alertas dos meses e categorias de origem e destino (RN07, RN12).
4. Se houver conexão, sincroniza; o sistema confirma a edição.
#### D - Excluir despesa (RF18)
 
1. O usuário seleciona a despesa e aciona "Excluir".
2. Se a despesa pertence a uma série recorrente, o sistema pergunta o alcance da exclusão: só esta, esta e as próximas ou todas (FA08). Em seguida, solicita confirmação explícita informando o alcance escolhido (RN11); o usuário confirma.
3. O sistema exclui e recalcula saldo, totais, indicadores e alertas na mesma operação (RN11).
4. Se houver conexão, sincroniza; o sistema informa a exclusão, que é definitiva.
### Fluxos alternativos
 
- **FA01 - Sem categoria:** a despesa é registrada como "Sem categoria" e fica fora dos limites por categoria (RN13).
- **FA02 - Operação offline:** grava localmente e fica pendente de sincronização (RN06).
- **FA03 - Data futura:** contabilizada no mês da própria data (RN12).
- **FA04 - Filtro por categoria sem resultados:** o sistema exibe "Nenhum registro" e sugere alterar o filtro.
- **FA05 - Cancelamento:** edição descartada ou exclusão não confirmada não alteram nada.
- **FA06 - Mudança de categoria na edição:** o sistema recalcula o consumo da categoria antiga e da nova.
- **FA07 - Despesa recorrente:** o sistema gera as ocorrências conforme a periodicidade informada, respeitando a data de início e, quando informada, a de término; cada ocorrência entra individualmente nos totais, saldos, limites e alertas (RN19). Para recorrência sem data de término, o sistema gera as ocorrências até 12 meses à frente e completa a geração sempre que o aplicativo é aberto; o identificador de cada ocorrência é derivado da série e da data, para não duplicar ocorrências, inclusive depois de restaurar os dados da nuvem (RN19, RNF26).
- **FA08 - Edição ou exclusão de despesa recorrente:** o sistema pergunta o alcance da operação: **só esta**, **esta e as próximas** (a partir da ocorrência selecionada, inclusive) ou **todas** (toda a série). O sistema recalcula saldo, totais, indicadores, limites e alertas dos meses e categorias afetados na mesma operação (RN11, RN19). Cancelar a pergunta de alcance ou a confirmação não altera nada (FA05).
### Exceções
 
Cada exceção indica o passo em que ocorre e o ponto de retorno.
 
- **EX01 - Dados inválidos (A4 e C3):** o sistema não grava e mostra o motivo ao lado de cada campo inválido (RN08, RN09, RN10, RN19, RNF04, RNF14). **Retorno:** ao passo 3 do fluxo A ou ao passo 2 do fluxo C, com os dados digitados preservados. Mensagens:
  - data não informada: "Informe a data da despesa."
  - data inválida: "Informe uma data válida no formato DD/MM/AAAA."
  - título não informado ou só com espaços: "Informe o título da despesa."
  - título com mais de 80 caracteres: "O título deve ter até 80 caracteres."
  - valor não informado: "Informe o valor da despesa."
  - valor menor ou igual a zero ou com mais de duas casas decimais: "O valor deve ser maior que zero, com no máximo duas casas decimais."
  - valor acima do limite: "O valor máximo permitido é R$ 999.999.999,99."
  - descrição com mais de 255 caracteres: "A descrição deve ter até 255 caracteres."
  - intervalo da recorrência menor ou igual a zero: "O intervalo da recorrência deve ser maior que zero."
  - data de término inválida: "Informe a data de término no formato DD/MM/AAAA."
  - término anterior ao início: "A data de término deve ser igual ou posterior à data de início."
  - série com mais de 3.700 ocorrências até o término ou, quando ele estiver em branco, até o horizonte de 12 meses: "A recorrência gera ocorrências demais. Antecipe a data de término ou aumente o intervalo."
- **EX02 - Falha na gravação ou no recálculo (A5 e A6, C3, D3):** nenhuma alteração parcial permanece, nem na despesa, nem em saldo, indicadores ou alertas (RN11, RNF05). O sistema informa: "Não foi possível salvar. Nenhuma alteração foi feita. Tente novamente." **Retorno:** ao formulário, com os dados preservados; no fluxo D, à lista.
- **EX03 - Falha na sincronização (A7, C4, D4):** a operação já está concluída localmente e o registro permanece pendente de sincronização. **Retorno:** o fluxo segue no passo seguinte.
- **EX04 - Conflito de sincronização:** aplica-se a RN07; a exclusão prevalece sobre a edição. **Retorno:** ao concluir a sincronização, a lista é atualizada.
- **EX05 - Despesa inexistente ou já excluída (B3, C1, D1):** o sistema informa: "Esta despesa não está mais disponível." **Retorno:** à lista atualizada (passo 2 do fluxo principal).
- **EX06 - Acesso a dados de outro usuário (B3, C1, D1):** o sistema nega (RNF03) e informa: "Você não tem acesso a esta despesa." **Retorno:** à lista (passo 2 do fluxo principal).
- **EX07 - Período inválido (B2):** o sistema não aplica o filtro e informa: "A data inicial deve ser anterior ou igual à data final." **Retorno:** ao passo 1 do fluxo B, com as datas preservadas.
- **EX08 - Despesa registrada em outro dispositivo com categoria já excluída:** na sincronização a despesa é mantida e passa a constar como "Sem categoria" (RN07, RN13). **Retorno:** ao concluir a sincronização, a lista é atualizada.
- **EX09 - Falha na leitura local (passo 2 do fluxo principal, B2, B3 e C2):** o sistema informa: "Não foi possível carregar as despesas. Tente novamente." e oferece a ação "Tentar novamente". **Retorno:** ao passo 1 do fluxo principal, ao tentar novamente.
### Requisitos e regras associados
 
- **Funcionais:** RF15, RF16, RF17, RF18. Relacionados: RF19 (UC06), RF34, RF37, RF38, RF39, RF59, RF62.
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

- **Consulta:** o sistema apresenta o saldo, os totais de receitas e despesas, as receitas por dia e o progresso das metas do período selecionado, sem alterar os dados financeiros.
- **Mês sem receitas:** o total de receitas apresentado é igual a zero (FA01).
- **Ausência de lançamentos:** o sistema apresenta o estado vazio com atalho para o tutorial (FA02).
- **Consulta offline:** os valores são calculados a partir dos dados locais (FA03).
- **Alteração do período:** os valores apresentados correspondem ao mês selecionado, incluindo lançamentos futuros quando aplicável (FA04).
- **Recálculo:** o resumo é atualizado ao reabrir ou retornar à tela após alterações nos lançamentos (FA05).
- **Falha na leitura ou no cálculo:** o sistema informa a falha e oferece nova tentativa, sem alterar os dados financeiros (EX01).


### Fluxo principal
 
1. O usuário abre o aplicativo ou acessa o resumo financeiro.
2. O sistema assume o mês corrente como período padrão (RN12).
3. O sistema calcula, a partir dos lançamentos da base local, o total de receitas por dia e do mês (RF11); o saldo (UC04), o total de despesas e o progresso das metas do período (RF40).
4. O sistema apresenta o saldo, o total de receitas, o total de despesas e o progresso das metas do período selecionado (RF40) e o total de receitas de cada dia que tem lançamento (RF11).
5. O usuário seleciona outro mês pelo seletor.
6. O sistema recalcula e apresenta os valores do mês escolhido.
### Fluxos alternativos
 
- **FA01 - Mês sem receitas:** o sistema apresenta total igual a zero.
- **FA02 - Sem nenhum lançamento:** o sistema exibe estado vazio com atalho para o tutorial (RF55).
- **FA03 - Consulta offline:** o sistema calcula com os lançamentos locais (RN06).
- **FA04 - Mês futuro:** o sistema inclui lançamentos de data futura no mês correspondente (RN12).
- **FA05 - Lançamento alterado ou excluído:** o resumo é recalculado ao reabrir ou voltar à tela (UC01, UC02).
### Exceções
 
Cada exceção indica o passo em que ocorre e o ponto de retorno.
 
- **EX01 - Falha na leitura ou no cálculo (passos 3 e 6):** o sistema informa: "Não foi possível calcular os totais. Tente novamente." e oferece a ação "Tentar novamente". **Retorno:** ao passo 2 do fluxo principal, ao tentar novamente.
### Requisitos e regras associados
 
- **Funcionais:** RF11, RF40. Relacionados: RF07, RF12, RF15, RF34, RF41, RF42, RF55, RF68 (UC07).
- **Não funcionais específicos:** RNF07, RNF08, RNF20, RNF29, RNF33, RNF34, RNF38.
- **Regras de negócio:** RN06, RN07, RN09, RN12.
---

## UC04 - Gerenciar saldo mensal
 
- **Ator principal:** Usuário.
- **Valor:** saber quanto dinheiro sobra em cada mês.
- **Requisitos funcionais:** RF34, RF35 (exibição do saldo anterior).
 

### Pré-condições

- O usuário abriu a área de resumo.
- A base local está disponível (RN06).
- A consulta não exige a existência de lançamentos ou de saldo inicial (FA01, FA02, FA03).

### Pós-condições

- **Consulta:** o sistema apresenta o saldo do mês selecionado, o saldo anterior como referência, quando disponível, e o indicador correspondente (RN15, RN16, RN17).
- **Mês sem lançamentos:** o saldo do mês é apresentado como R$ 0,00 (FA01).
- **Ausência de saldo anterior:** o sistema informa que não há dados disponíveis para essa referência (FA02, FA03).
- **Recálculo:** após a criação, edição ou exclusão de lançamentos, o saldo é atualizado conforme as regras vigentes (FA05).
- **Alerta de saldo negativo:** quando atendidas as condições da RN18, o sistema apresenta o alerta dentro do aplicativo.
- **Falha no cálculo:** o sistema informa que não foi possível calcular o saldo (EX01).
- **Falha na emissão do alerta:** os lançamentos e o saldo não são corrompidos (EX03).

### Fluxo principal
 
1. O usuário acessa o resumo financeiro.
2. O sistema identifica o mês de referência (mês corrente por padrão).
3. O sistema obtém o **saldo anterior** (RN16): o saldo do mês anterior (RN15) ou, no mês do saldo inicial, o valor informado; sem dado disponível, o sistema informa que não há dados.
4. O sistema soma as receitas e as despesas do mês.
5. O sistema calcula o saldo do mês: total de receitas − total de despesas (RN15); o saldo anterior não entra nesse cálculo.
6. O sistema apresenta o saldo do mês, o saldo anterior como referência (RF35) e o indicador de cor com texto (RN17, RNF38).
7. O sistema verifica se o saldo passou de maior ou igual a zero para negativo e, se sim, apresenta o alerta de saldo negativo dentro do aplicativo (RN18), independentemente das preferências do RF58 e da permissão de notificações do aparelho.
### Fluxos alternativos
 
- **FA01 - Mês sem lançamentos:** o saldo do mês é R$ 0,00 e o saldo anterior continua exibido como referência (RN15).
- **FA02 - Mês anterior ao mês de referência do saldo inicial:** o sistema informa que não há dados de saldo anterior e ignora lançamentos anteriores àquele mês (RN16).
- **FA03 - Sem saldo inicial e sem mês anterior com dados:** o sistema informa que não há dados de saldo anterior (RN16).
- **FA04 - Consulta offline:** o saldo é calculado localmente (RN06).
- **FA05 - Lançamento criado, editado ou excluído:** o saldo é recalculado (UC01, UC02).
- **FA06 - Saldo volta a zero ou positivo e fica negativo de novo:** um novo alerta é emitido (RN18).
- **FA07 - Mês sem receitas:** o indicador de cor é preto (RN17).
- **FA08 - Preferências de notificação:** o alerta de saldo negativo permanece ativo dentro do aplicativo, mesmo quando os tipos configuráveis do RF58 estiverem desativados ou a permissão de notificações do aparelho estiver negada. A possibilidade de desativar esse alerta permanece pendente de validação com a cliente (RN18, UC14).
### Exceções
 
- **EX01 - Falha de cálculo:** o sistema informa que não foi possível calcular o saldo.
- **EX02 - Dados inconsistentes:** o sistema recalcula a partir dos lançamentos e do saldo inicial (RN07).
- **EX03 - Falha ao emitir o alerta:** o sistema trata a falha sem corromper saldo nem lançamentos.
### Requisitos e regras associados
 
- **Funcionais:** RF34, RF35. Relacionados: RF07, RF15, RF11, RF17, RF18.
- **Não funcionais específicos:** RNF07, RNF08, RNF29, RNF38.
- **Regras de negócio:** RN06, RN07, RN15, RN16, RN17, RN18.

### Implementação e verificação do UC04

O painel de saldo é integrado ao resumo do UC03 e usa lançamentos do UC01 e do UC02. Os valores são calculados em centavos no SQLite. O saldo inicial local é a referência provisória para a integração com o UC08. Os limites de gasto pertencem ao UC05. A apresentação percentual segue a [RN21](requisitos_funcionais.md#rn21-precisao-dos-valores-monetarios-rnf07).

Cada passagem de saldo não negativo para negativo recebe um número de transição único no mês. O cálculo considera receitas e despesas antes e depois da operação, inclusive na primeira despesa do mês. O lançamento e o alerta são gravados na mesma transação. Uma falha na gravação local reverte a operação e permite nova tentativa. Uma falha no envio mantém o alerta pendente para reenvio com o mesmo ID. O painel apresenta um aviso por vez, com competência e contador de avisos pendentes.

#### Rastreabilidade dos testes

| Fluxo e regra | Caso válido | Caso inválido ou exceção | Valores-limite e bordas | Teste |
| --- | --- | --- | --- | --- |
| Principal, FA01 e FA05 · RF34, RN07 e RN15 | Receita menos despesa e recálculo após edição, mudança de mês ou exclusão | Lançamento excluído fica fora do total | Mês vazio, virada de ano e valores em centavos | `tests/service/saldo.test.ts` |
| Principal, FA02 e FA03 · RF35 e RN16 | Saldo anterior e saldo inicial no mês de referência | Data ou valor inicial inválido é rejeitado. O serviço, sem totais fornecidos pela tela, ignora lançamentos anteriores à referência | Saldo anterior ausente, zero, positivo ou negativo | `tests/unit/saldo.test.ts`, `tests/service/saldo.test.ts`, `tests/screens/ResumoFinanceiro.test.tsx` |
| FA04 · RN06 e RN07 | Consulta local no SQLite | Perda de rede mantém o alerta pendente | Retomada e reenvio com o mesmo ID | `tests/service/saldo.test.ts`, `tests/service/sync.test.ts` |
| Principal e FA07 · RN17, RN21 e RNF38 | Cartão com cor, texto e percentual com uma casa decimal | Sem receita, o indicador usa preto, inclusive com saldo negativo | 50%, 80%, 90%, zero e arredondamento de exibição | `tests/unit/saldo.test.ts`, `tests/screens/ResumoFinanceiro.test.tsx` |
| Principal, FA06, FA08 e EX03 · RN18 | Emissão após cruzar zero e nova emissão após recuperação | Falha ao gravar o alerta reverte o lançamento. A chave repetida é rejeitada | Saldo anterior zero, primeira despesa com saldo positivo e permanência no negativo | `tests/service/saldo.test.ts`, `tests/db/migrations.test.ts`, `tests/screens/ResumoFinanceiro.test.tsx` |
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
 
1. O usuário registra, edita ou exclui uma despesa ou uma categoria (UC02, UC06), altera um limite ou muda a renda do mês.
2. O sistema calcula o consumo do limite de cada categoria com limite e de cada meta de gasto (gasto acumulado do mês ÷ limite efetivo, RN14), conforme o UC09.
3. O sistema verifica os alertas (RN03):
   - gasto que atinge 80% do limite da categoria ou do valor alvo da meta: alerta de aproximação (RF37);
   - gasto que supera 100% do limite da categoria ou do valor alvo da meta: alerta de ultrapassagem (RF38).
4. Se o tipo "limite" estiver ativado nas preferências (RF58) e a permissão de notificações do aparelho estiver concedida, o sistema apresenta a notificação com apenas os valores envolvidos (gasto, limite e categoria ou meta), sem termos de julgamento, e registra a emissão no período. Os indicadores de consumo permanecem disponíveis no aplicativo independentemente dessas condições (UC09, UC14).
### Fluxos alternativos
 
- **FA01 - Categoria sem limite:** o sistema não emite alerta (RN14).
- **FA02 - Despesas "Sem categoria":** ficam fora do cálculo de limites por categoria (RN13).
- **FA03 - Limite percentual:** o limite efetivo é o percentual da renda do mês (RN14).
- **FA04 - Alerta já emitido no período:** o sistema não repete (RN03).
- **FA05 - Salto direto de abaixo de 80% para acima de 100%:** quando atendidas as condições de emissão do passo 4, o sistema emite apenas o alerta de ultrapassagem (RN03).
- **FA06 - Alertas desativados em RF58:** o consumo continua sendo calculado e apresentado no aplicativo (UC09), mas nenhuma notificação de limite é emitida.
- **FA07 - Novo período:** o consumo é recalculado para o novo período e os alertas voltam a poder ser emitidos (RN03).
- **FA08 - Offline:** cálculo e alertas funcionam com os dados locais (RN06).
- **FA09 - Categoria editada ou excluída:** os alertas são recalculados na mesma operação (RN13, RN14); se a categoria foi excluída, seus alertas deixam de existir e as despesas passam a "Sem categoria", fora do cálculo de limites (RN13).
- **FA10 - Permissão de notificações do aparelho negada:** mesmo com o tipo "limite" ativado, o sistema não emite notificações pelo sistema operacional. O consumo continua sendo calculado e apresentado no aplicativo. A notificação não é registrada como emitida (UC14).

### Exceções
 
- **EX01 - Limite efetivo igual a zero** (limite percentual em mês sem receitas): o consumo não pode ser calculado, o alerta não é avaliado e as regras de negócio não definem o comportamento (RN14; ver pontos para validação).
- **EX02 - Falha no cálculo do consumo:** o alerta não é avaliado (UC09, EX02).
- **EX03 - Falha ao emitir o alerta:** o sistema trata a falha sem corromper lançamentos nem saldo, e não registra a emissão para poder tentar de novo.
- **EX04 - Acesso a dados de outro usuário:** o sistema nega (RNF03).
### Requisitos e regras associados
 
- **Funcionais:** RF37, RF38. Relacionados: RF39 (UC09), RF19 (UC06), RF12, RF15, RF58, RF34.
- **Não funcionais específicos:** RNF07, RNF08, RNF29, RNF38.
- **Regras de negócio:** RN03, RN06, RN07, RN13, RN14.
---

## UC06 - Gerenciar categorias
 
- **Ator principal:** Usuário.
- **Valor:** organizar os gastos em categorias, próprias ou padrão, e definir os limites que alimentam os indicadores e os alertas.
- **Requisitos funcionais:** RF19, RF65, RF66, RF67.
 

### Pré-condições

- A base local está disponível (RN06).
- As categorias padrão existem: Casa, Alimentação, Mobilidade, Estudos, Saúde, Lazer e Reserva financeira (RN13).

#### Condições específicas por operação

- **Consultar (A):** exige a seleção de uma categoria existente, mas não exige despesas vinculadas (FA02).
- **Criar (B):** não exige a existência de categorias próprias anteriores.
- **Editar (C):** exige a seleção de uma categoria existente. Nas categorias padrão, somente o limite pode ser definido, alterado ou removido (RN13, RN14).
- **Excluir (D):** exige a seleção de uma categoria própria. As categorias padrão não podem ser excluídas (RN13).

### Pós-condições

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
2. O sistema exibe as categorias padrão e próprias, identificando as padrão, mostrando o limite de gasto de cada uma, quando definido, e a quantidade de lançamentos vinculados (RF65).
3. O usuário escolhe uma operação: **abrir uma categoria** (A), **criar** (B), **editar** (C) ou **excluir uma categoria própria** (D).
#### A - Abrir categoria (RF65)
 
1. O usuário aciona o atalho "Ver despesas" de uma categoria para ver os lançamentos classificados nela.
2. O sistema exibe a consulta de despesas já filtrada por essa categoria (UC02, fluxo B).
#### B - Criar categoria própria (RF19)
 
1. O usuário aciona "Nova categoria" e informa o nome e, opcionalmente, um limite de gasto (valor em R$ ou percentual da renda mensal, RN14).
2. O sistema valida o nome (único por usuário, sem diferenciar maiúsculas e minúsculas, com 1 a 30 caracteres, RN13) e, se informado, o limite: em R$, conforme a RN09; em percentual, de 1% a 100%, com até duas casas decimais (RN14). Em seguida, persiste e confirma.
3. Se houver conexão, o sistema sincroniza a categoria.
#### C - Editar categoria (RF66)
 
1. O usuário seleciona uma categoria e altera o limite; em categoria própria, também o nome. Em categoria padrão, o nome não pode ser alterado; o limite pode ser definido, alterado ou removido (RN13, RN14).
2. O sistema valida o nome, se alterado (único por usuário, sem diferenciar maiúsculas e minúsculas, com 1 a 30 caracteres, RN13), e o limite, nas mesmas condições do passo B2, e persiste a alteração.
3. O sistema recalcula, na mesma operação, os indicadores de consumo e os alertas de limite afetados (RN14, UC05 e UC09).
4. Se houver conexão, o sistema sincroniza a categoria.
5. O sistema confirma a edição.
#### D - Excluir categoria própria (RF67)
 
1. O usuário seleciona uma categoria própria e aciona "Excluir".
2. O sistema solicita confirmação explícita (RN11) e informa que as despesas da categoria serão mantidas como "Sem categoria" e que o histórico da categoria (limite e alertas) será perdido (RN13).
3. O usuário confirma.
4. O sistema exclui a categoria com todo o seu histórico (limite, indicadores e alertas); as despesas associadas não são excluídas e passam a constar como "Sem categoria" (RN13).
5. O sistema recalcula, na mesma operação, os indicadores e alertas dependentes (RN13, RN14, UC05 e UC09).
6. Se houver conexão, sincroniza; o sistema informa a exclusão, que é definitiva (RN11).
### Fluxos alternativos
 
- **FA01 - Operação offline:** grava localmente e fica pendente de sincronização (RN06).
- **FA02 - Categoria sem lançamentos:** o sistema mostra a categoria com zero lançamentos e a consulta filtrada exibe "Nenhum registro".
- **FA03 - Exclusão de categoria com lançamentos:** as despesas continuam registradas e passam a aparecer como "Sem categoria", fora dos limites por categoria (RN13).
- **FA04 - Categoria sem limite:** a edição ou exclusão não gera recálculo de indicadores nem de alertas.
- **FA05 - Cancelamento de edição ou de exclusão de categoria:** nada é alterado.
### Exceções
 
Cada exceção indica o passo em que ocorre e o ponto de retorno.
 
- **EX01 - Nome de categoria duplicado (B2 e C2):** o sistema rejeita e informa: "Já existe uma categoria com este nome." **Retorno:** ao passo 1 do fluxo B ou C, com os dados preservados.
- **EX02 - Categoria padrão (C1 e D1):** as ações de renomear e excluir não aparecem nas categorias padrão (RN13, RF66, RF67); se acionadas por outro meio, o sistema informa: "Categorias padrão não podem ser renomeadas nem excluídas." O limite pode ser definido, alterado ou removido (RN13, RN14). **Retorno:** à lista de categorias (passo 2 do fluxo principal).
- **EX03 - Limite inválido (B2 e C2):** o sistema rejeita e informa o motivo (RN09, RN14, RNF14). Mensagens: "O limite deve ser maior que zero, com no máximo duas casas decimais."; "O valor máximo permitido é R$ 999.999.999,99."; "O percentual deve ser de 1% a 100%." **Retorno:** ao passo 1 do fluxo B ou C, com os dados preservados.
- **EX04 - Falha na gravação ou no recálculo (B2, C2 e C3, D4 e D5):** nenhuma alteração parcial permanece, nem na categoria, nem nas despesas, nem em indicadores ou alertas (RN11, RNF05). O sistema informa: "Não foi possível salvar. Nenhuma alteração foi feita. Tente novamente." **Retorno:** ao formulário, com os dados preservados; no fluxo D, à lista de categorias.
- **EX05 - Falha na sincronização (B3, C4, D6):** a operação já está concluída localmente e o registro permanece pendente de sincronização. **Retorno:** o fluxo segue no passo seguinte.
- **EX06 - Categoria inexistente ou já excluída (A1, C1 e D1):** o sistema informa: "Esta categoria não está mais disponível." **Retorno:** à lista de categorias atualizada (passo 2 do fluxo principal).
- **EX07 - Nome de categoria inválido (B2 e C2):** o sistema rejeita e informa: "Informe o nome da categoria." ou "O nome da categoria deve ter até 30 caracteres." (RN13). **Retorno:** ao passo 1 do fluxo B ou C, com os dados preservados.
- **EX08 - Conflito de sincronização:** aplica-se a RN07; a exclusão prevalece sobre a edição. **Retorno:** ao concluir a sincronização, a lista de categorias é atualizada.
- **EX09 - Acesso a dados de outro usuário (A1, C1 e D1):** o sistema nega (RNF03) e informa: "Você não tem acesso a esta categoria." **Retorno:** à lista de categorias (passo 2 do fluxo principal).
- **EX10 - Falha na leitura local (passo 2 do fluxo principal):** o sistema informa: "Não foi possível carregar as categorias. Tente novamente." e oferece a ação "Tentar novamente". **Retorno:** ao passo 1 do fluxo principal, ao tentar novamente.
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
- **Alteração do período:** o mês selecionado permanece alinhado ao resumo financeiro (UC03), e a janela do gráfico é atualizada quando necessário (FA05).
- **Recálculo:** o gráfico é atualizado ao reabrir ou retornar à tela após alterações nos lançamentos (FA06).
- **Falha na leitura ou no cálculo:** o sistema informa a falha e oferece nova tentativa, sem alterar os dados financeiros (EX01).


### Fluxo principal
 
1. O usuário acessa a evolução mensal, na tela do resumo financeiro (UC03).
2. O sistema assume o mês corrente como mês selecionado (RN12).
3. O sistema calcula, a partir dos lançamentos da base local, o total de receitas e o total de despesas de cada mês do gráfico (RF68).
4. O sistema apresenta o gráfico de barras de evolução mensal, com o total de receitas e o total de despesas de cada mês (RF68), limitado a 6 meses (RN12): o mês selecionado e os 5 anteriores. As barras de receita e despesa seguem a paleta (RNF38).
5. O usuário seleciona outro mês, pelo seletor ou tocando em uma barra do gráfico.
6. O sistema atualiza o mês selecionado, que é o mesmo do resumo (UC03), e recalcula o gráfico. Se o mês estava fora da janela do gráfico, a janela se desloca para terminar nele (FA05).
### Fluxos alternativos
 
- **FA01 - Mês sem receitas ou sem despesas:** a barra correspondente mostra valor igual a zero.
- **FA02 - Sem nenhum lançamento:** o sistema exibe estado vazio com atalho para o tutorial (RF55).
- **FA03 - Consulta offline:** o sistema calcula com os lançamentos locais (RN06).
- **FA04 - Mês futuro:** o sistema inclui lançamentos de data futura no mês correspondente (RN12).
- **FA05 - Mês fora da janela do gráfico:** ao escolher no seletor um mês fora dos 6 exibidos, o gráfico passa a mostrar esse mês e os 5 anteriores.
- **FA06 - Lançamento alterado ou excluído:** o gráfico é recalculado ao reabrir ou voltar à tela (UC01, UC02).
### Exceções
 
Cada exceção indica o passo em que ocorre e o ponto de retorno.
 
- **EX01 - Falha na leitura ou no cálculo (passos 3 e 6):** o sistema informa: "Não foi possível carregar a evolução mensal. Tente novamente." e oferece a ação "Tentar novamente". **Retorno:** ao passo 2 do fluxo principal, ao tentar novamente.
### Requisitos e regras associados
 
- **Funcionais:** RF68. Relacionados: RF07, RF15, RF11 (UC03), RF55.
- **Não funcionais específicos:** RNF07, RNF08, RNF20, RNF34, RNF38.
- **Regras de negócio:** RN06, RN07, RN12.
---

## UC08 - Gerenciar saldo inicial
 
- **Ator principal:** Usuário.
- **Valor:** corrigir o ponto de partida do cálculo do saldo.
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

- **Consulta:** o sistema apresenta o saldo inicial atual, quando existente, sem alterar os dados financeiros.
- **Registro:** o valor e o mês de referência ficam gravados na base local, e os saldos afetados são recalculados conforme a RN16.
- **Alteração:** o registro anterior é substituído e os saldos afetados são recalculados (FA02, RN16).
- **Operação offline:** o saldo inicial é preservado localmente e segue as condições aplicáveis de sincronização do UC16 (FA03, RN06).
- **Falha na validação:** o valor ou o mês de referência é rejeitado, e o motivo é informado ao usuário (EX01).
- **Falha na gravação:** a operação não é confirmada e nenhum saldo permanece parcialmente atualizado (EX02, RNF05).


### Fluxo principal
 
1. O usuário acessa "Saldo inicial".
2. O sistema mostra o saldo inicial atual, se existir.
3. O usuário informa o valor, que pode ser negativo, e o mês de referência.
4. O sistema valida o valor e o mês de referência (RN16).
5. O sistema persiste o saldo inicial localmente, recalcula os saldos dos meses seguintes (RN16) e confirma.
6. Se houver conexão, sincroniza.
### Fluxos alternativos
 
- **FA01 - Saldo inicial negativo:** o sistema aceita (RN16).
- **FA02 - Alteração do saldo inicial:** substitui o valor anterior e recalcula os meses seguintes (RN16).
- **FA03 - Operação offline:** grava localmente e fica pendente de sincronização (RN06).
### Exceções
 
- **EX01 - Valor ou mês de referência inválido:** o sistema rejeita e informa o motivo (RNF14).
- **EX02 - Falha ao salvar o saldo inicial:** o sistema não confirma e nenhum saldo fica parcialmente atualizado (RNF05).
### Requisitos e regras associados
 
- **Funcionais:** RF35. Relacionados: RF34 (UC04), RF11.
- **Não funcionais específicos:** RNF05, RNF14, RNF35.
- **Regras de negócio:** RN06, RN07, RN16.
---

## UC09 - Monitorar consumo por categoria
 
**Ator principal:** Usuário.
**Valor:** o usuário enxerga quanto já gastou de cada limite.
**Requisitos funcionais:** RF39.
 

### Pré-condições

- A base local está disponível (RN06).
- A consulta não exige a existência de despesas ou de categorias com limites definidos (FA01, FA02).

#### Condições específicas por operação

- **Cálculo de consumo:** existe uma categoria com limite definido (UC06), própria ou padrão (RN13, RN14), ou uma meta de gasto com valor alvo (RF12).
- **Cálculo de limite percentual:** o limite efetivo deve permitir o cálculo do consumo. A ausência de receitas é tratada na EX01.

### Pós-condições

- **Consulta:** o sistema apresenta os indicadores disponíveis para o período selecionado, sem alterar os lançamentos financeiros.
- **Cálculo concluído:** o consumo é calculado e o indicador correspondente é atualizado conforme a RN02.
- **Categoria sem limite:** nenhum indicador de consumo de limite é apresentado para a categoria (FA01).
- **Categoria sem despesas:** quando existe limite definido e o cálculo é possível, o indicador apresenta consumo zero (FA02).
- **Recálculo:** os indicadores são atualizados após alterações nos dados que afetam o consumo (FA05, FA06, FA08).
- **Limite efetivo igual a zero:** o consumo não é calculado (EX01).
- **Falha no cálculo:** o sistema informa que o indicador não pôde ser atualizado (EX02).

### Fluxo principal
 
1. O usuário acessa o resumo ou a lista de categorias, ou registra, edita ou exclui uma despesa ou uma categoria (UC02, UC06), altera um limite ou muda a renda do mês.
2. O sistema calcula o gasto acumulado do mês de cada categoria com limite e de cada meta de gasto.
3. O sistema determina o **limite efetivo**: o valor em R$ ou o percentual aplicado sobre a renda mensal (RN14).
4. O sistema calcula o consumo do limite (gasto ÷ limite efetivo).
5. O sistema atualiza o indicador visual da categoria conforme as faixas (RN02) (RF39) (RNF38).
6. O usuário consulta os indicadores no resumo e na lista de categorias e escolhe o período a visualizar.
### Fluxos alternativos
 
- **FA01 - Categoria sem limite:** o sistema não exibe indicador (RN14).
- **FA02 - Categoria sem despesas:** com limite definido, o indicador mostra consumo zero (verde).
- **FA03 - Despesas "Sem categoria":** ficam fora do cálculo de limites por categoria (RN13).
- **FA04 - Limite percentual:** o limite efetivo é o percentual da renda do mês (RN14).
- **FA05 - Exclusão ou edição reduz o consumo:** o indicador é atualizado (RN07).
- **FA06 - Novo período:** o consumo é recalculado para o novo período (RN14).
- **FA07 - Offline:** o cálculo funciona com os dados locais (RN06).
- **FA08 - Categoria editada ou excluída:** os indicadores são recalculados na mesma operação (RN13, RN14); se a categoria foi excluída, seu limite e indicador deixam de existir e as despesas passam a "Sem categoria", fora do cálculo de limites (RN13).
### Exceções
 
- **EX01 - Limite efetivo igual a zero** (limite percentual em mês sem receitas): o consumo não pode ser calculado e as regras de negócio não definem o comportamento (RN14; ver pontos para validação).
- **EX02 - Falha no cálculo:** o sistema informa que o indicador não pôde ser atualizado.
- **EX03 - Acesso a dados de outro usuário:** o sistema nega (RNF03).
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
- **Falha na criação da conta ou do perfil:** nenhuma conta ou perfil permanece parcialmente criado, conforme a garantia da EX07.
- **Falha na autenticação:** nenhuma nova sessão é iniciada (EX04, EX05, EX11).
- **Falha na sincronização inicial:** a conta e a sessão válidas são preservadas, e os registros não enviados permanecem pendentes (EX08).
- **Falha no encerramento da sessão:** a sessão permanece ativa e o sistema informa a falha (EX09).


### Fluxo principal

1. O usuário acessa a área "Conta".
2. O sistema apresenta as opções conforme o estado: sem sessão, **criar conta** (A), **entrar** (B) e **recuperar senha** (C); com sessão, **encerrar sessão** (D).
3. O usuário escolhe uma operação.

#### A - Cadastrar usuário (RF01)

1. O usuário aciona "Criar conta".
2. O sistema informa a finalidade do tratamento dos dados pessoais (RNF32) e apresenta o formulário com e-mail e senha. O cadastro não pede CPF.
3. O usuário preenche os campos e solicita a criação.
4. O sistema valida no aparelho, antes de enviar (RNF04): e-mail e senha preenchidos, e-mail em formato válido, senha com no mínimo 8 caracteres, com letra maiúscula, letra minúscula e ao menos um caractere especial (política de senha) e e-mail ainda não utilizado em outra conta.
5. O sistema cria a conta, com a senha protegida (RNF01), e registra o perfil. O cadastro só é confirmado se as duas etapas forem concluídas; o servidor valida os dados de novo nas Firebase Security Rules (RNF04).
6. O sistema envia a ligação de confirmação para o e-mail informado e informa: "Enviamos uma ligação de confirmação para <e-mail>. Confirme o e-mail para ativar a conta. A ligação vale por 5 minutos." A sessão só é iniciada depois da confirmação (fluxo E).

#### B - Autenticar (RF02)

1. O usuário informa e-mail e senha e aciona "Entrar".
2. O sistema valida o preenchimento dos campos (RNF04).
3. O sistema verifica as credenciais no serviço de autenticação (RNF02) e se o e-mail da conta está confirmado.
4. O sistema inicia a sessão e retoma a sincronização, enviando as alterações pendentes (RF62).
5. O sistema leva o usuário à tela inicial.

#### C - Recuperar senha (RF31)

1. O usuário aciona "Esqueci minha senha" e informa o e-mail da conta.
2. O sistema envia a ligação temporária de uso único, válida por 5 minutos, para o e-mail informado e informa que, se existir uma conta com esse e-mail, a ligação foi enviada.
3. O usuário abre a ligação e informa a nova senha.
4. O sistema valida a nova senha conforme a política de senha (fluxo A, passo 4), grava a nova senha protegida (RNF01) e invalida a ligação.
5. O sistema confirma a redefinição e leva o usuário à tela de entrada (fluxo B).

#### D - Encerrar sessão (RF06)

1. O usuário aciona "Sair".
2. O sistema invalida a sessão ativa e suspende a sincronização (RNF02).
3. O sistema mantém os dados locais acessíveis (RN06) e informa que a sessão foi encerrada.

#### E - Confirmar e-mail (RF01)

1. O usuário abre a ligação de confirmação recebida no e-mail e volta ao aplicativo.
2. O usuário aciona "Já confirmei".
3. O sistema verifica a confirmação no serviço de autenticação (RNF02).
4. O sistema confirma o cadastro e inicia a sessão.
5. O sistema pergunta se o usuário quer enviar os dados que já estão no aparelho.
6. Se o usuário aceita, o sistema marca os registros existentes como pendentes e sincroniza (RF62, RNF26, RNF36).

### Fluxos alternativos

- **FA01 - Dados do aparelho não enviados (E5):** o usuário recusa o envio. Os dados existentes permanecem só no aparelho (ver pontos para validação).
- **FA02 - Aparelho novo ou reinstalado (B4):** o sistema restaura os dados da conta a partir do Cloud Firestore (RNF40, RF61).
- **FA03 - Alterações pendentes ao sair (D2):** o sistema informa que há alterações pendentes de sincronização (RF62) e oferece sincronizar antes de encerrar. Sem conexão, o usuário pode sair mesmo assim.
- **FA04 - Operação sem conexão (D):** encerrar a sessão não exige conexão (RNF34).
- **FA05 - Cancelamento:** se o usuário desiste do cadastro, da entrada ou da recuperação, nada é criado nem alterado.
- **FA06 - Conta já com sessão ativa:** as opções A, B e C não são oferecidas; apenas D.
- **FA07 - Reenvio da confirmação (E):** se o usuário não recebeu a ligação, aciona "Reenviar" e o sistema envia uma nova ligação de confirmação ao e-mail.

### Exceções

Cada exceção indica o passo em que ocorre e o ponto de retorno.

- **EX01 - Dados do cadastro inválidos (A4):** o sistema não cria a conta e mostra o motivo ao lado de cada campo inválido (RNF04, RNF14). **Retorno:** ao passo 3 do fluxo A, com os dados digitados preservados, exceto a senha. Mensagens:
  - e-mail não informado: "Informe o e-mail."
  - e-mail em formato inválido: "Informe um e-mail válido."
  - senha não informada: "Informe a senha."
  - senha fora da política: "A senha deve ter no mínimo 8 caracteres, com letra maiúscula, letra minúscula e um caractere especial."
- **EX02 - E-mail já utilizado (A4 e A5):** o sistema rejeita e informa: "Este e-mail já está em uso." **Retorno:** ao passo 3 do fluxo A.
- **EX03 - Sem conexão no cadastro, na confirmação ou na recuperação (A5, E3, C2, C4):** o sistema não executa a operação e informa: "Sem conexão. Conecte-se à internet para continuar." (RN06). **Retorno:** ao passo 2 do fluxo principal, com os dados preservados, exceto a senha.
- **EX04 - Credenciais rejeitadas (B3):** o sistema não inicia a sessão e informa: "E-mail ou senha incorretos. Confira e tente novamente." A mensagem não revela a senha nem indica qual dos dois errou (RF02, RNF14). **Retorno:** ao passo 1 do fluxo B, com o e-mail preservado.
- **EX05 - Sem conexão na entrada (B3):** o sistema informa: "Sem conexão. Conecte-se à internet para entrar." O uso local continua disponível (RN06). **Retorno:** ao passo 2 do fluxo principal.
- **EX06 - Ligação temporária inválida (C3 e E1):** a ligação enviada ao e-mail, válida por 5 minutos, expirou ou já foi usada. O sistema informa: "Esta ligação expirou ou já foi usada. Solicite uma nova." **Retorno:** ao passo 1 do fluxo C ou, na confirmação do e-mail, ao reenvio da ligação (FA07).
- **EX07 - Falha ao criar a conta ou o perfil (A5):** nenhuma conta ou perfil permanece parcialmente criado. O sistema informa: "Não foi possível criar a conta. Nenhuma alteração foi feita. Tente novamente." **Retorno:** ao passo 3 do fluxo A, com os dados preservados, exceto a senha.
- **EX08 - Falha na sincronização inicial (E6, B4):** a conta e a sessão já estão válidas. Os registros permanecem pendentes e são reenviados quando houver conexão (RF62, RNF26). **Retorno:** o fluxo segue normalmente no passo seguinte.
- **EX09 - Falha ao invalidar a sessão (D2):** o sistema informa: "Não foi possível sair. Tente novamente." e mantém a sessão ativa. **Retorno:** ao passo 1 do fluxo D.
- **EX10 - Dados recusados pelas Security Rules (A5):** o servidor recusa o cadastro. O sistema informa o motivo conforme o RNF14. **Retorno:** ao passo 3 do fluxo A, com os dados preservados, exceto a senha.
- **EX11 - E-mail ainda não confirmado (B3 e E3):** o sistema não inicia a sessão e informa: "Este e-mail ainda não foi confirmado. Abra a ligação enviada ao seu e-mail ou peça um reenvio." **Retorno:** à tela de confirmação (passo 1 do fluxo E), com a opção "Reenviar" (FA07).

### Pontos para validação

- **Mudança em relação à D12:** a D12 e a R07 registram que o cadastro não pede CPF nem e-mail (recomendação de uma representante, com objeção prevalecendo sobre a maioria, R07). Este caso de uso adota e-mail e senha por decisão da equipe. É preciso registrar uma nova decisão em `decisoes.md`, confirmar com a cliente e as representantes e ajustar o RF01, o RF31 e o RNF32. A política de senha e a exigência de confirmar o e-mail também precisam entrar no catálogo como regra de negócio.
- **Caractere especial:** a política de senha exige um caractere especial, mas não define quais caracteres contam; o texto assume qualquer caractere que não seja letra nem número.
- **Prazo de 5 minutos (RF01, RF31):** o prazo de 5 minutos foi definido para as ligações de confirmação do e-mail e de redefinição de senha. Até onde sei, o Firebase Authentication não permite configurar esse prazo nos e-mails que envia; cumprir os 5 minutos pode exigir outra solução técnica, a avaliar antes da implementação. O prazo ainda não consta no RF01 nem no RF31.
- **Autenticação sem conexão (RF02):** o RNF34 não retira o RF02 da operação sem conexão, mas validar credenciais depende do serviço de autenticação. O texto assume que a primeira entrada exige conexão (EX05) e que uma sessão já iniciada continua válida no aparelho.
- **Dados locais ao encerrar a sessão (RF06):** não há regra sobre manter ou apagar a base local. O texto assume que ela permanece (D20).
- **Recusa do envio de dados no cadastro (FA01):** falta definir se os registros feitos depois do cadastro passam a sincronizar.
- **Tentativas de acesso:** não há regra para limitar tentativas de autenticação.

### Dependências planejadas (DoR)

- **Projeto Firebase (acessos e ambientes):** o desenvolvimento e os testes usam o Firebase Emulator Suite (RNF30); nenhuma tarefa depende do projeto de produção.
- **Sincronização (RF62), sem caso de uso próprio:** o contrato é o estado de sincronização (sincronizado, pendente, sem conexão, erro). Os passos E6 e B4 usam um serviço de sincronização simulado; o envio real dos dados fica como **integração posterior**.
- **Modelo de dados dos registros (UC01 a UC06):** o contrato é o campo de estado de sincronização de cada registro, usado para marcar os dados do aparelho como pendentes (E6). Os testes usam registros de exemplo.
- **Envio dos e-mails de confirmação e de redefinição (RF01, RF31):** usa o envio do próprio Firebase Authentication; em desenvolvimento e testes, o Emulator Suite, sem enviar e-mails reais.
- **Prazo de 5 minutos das ligações:** sem solução técnica definida; registrado como pendência com decisão a registrar em `decisoes.md`. O prazo fica em uma constante única, e o teste de expiração usa tempo simulado; a verificação com o serviço real fica como **integração posterior**.
- **Mudança em relação à D12:** pendência registrada acima, com a nova decisão a registrar em `decisoes.md`. O texto do cadastro já usa e-mail e senha; a cliente pode pedir ajuste depois sem mudar o contrato.
- **Política de senha e confirmação do e-mail:** ainda sem regra de negócio no catálogo; o texto do caso de uso as define (A4 e E), e a validação fica em uma função única, fácil de ajustar se a cliente pedir mudança.
- **UC11:** consome a sessão deste caso de uso pelo contrato `SessionState`, aprovado no início do timebox.

### Requisitos e regras associados

- **Funcionais:** RF01, RF02, RF06, RF31. Relacionados: RF03 a RF05 (UC11), RF59, RF61, RF62.
- **Não funcionais específicos:** RNF01, RNF02, RNF04, RNF14, RNF19, RNF26, RNF30, RNF32, RNF33, RNF34, RNF36, RNF38, RNF40.
- **Regras de negócio:** RN06.

---

## UC11 - Gerenciar perfil

- **Ator principal:** Usuário.
- **Classificação:** visualizar e editar o perfil ou excluir uma conta exige sessão ativa (UC10). No modo sem conta, está disponível a limpeza dos dados locais (D20, D29).
- **Valor:** manter os dados da conta corretos e permitir que o usuário exerça o controle sobre os próprios dados pessoais, inclusive a exclusão.
- **Requisitos funcionais:** RF03, RF04, RF05.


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

### Fluxo principal

1. O usuário acessa a área "Perfil".
2. O sistema exibe os dados do próprio perfil (RF03).
3. O usuário escolhe uma operação: **editar** (A) ou **excluir a conta** (C). A confirmação do novo e-mail (B) segue a edição.

#### A - Editar perfil (RF04)


1. O usuário aciona "Editar perfil".
2. O sistema apresenta duas operações independentes: "Alterar e-mail" e "Alterar senha".
3. O usuário seleciona a operação desejada e informa o novo dado.
4. O sistema valida os dados da operação selecionada (RNF04):
   - Para alteração de e-mail, verifica o preenchimento, o formato válido e a disponibilidade do endereço.
   - Para alteração de senha, verifica se a nova senha possui no mínimo 8 caracteres, com letra maiúscula, letra minúscula e ao menos um caractere especial, conforme a política do UC10.
5. O sistema executa somente a operação selecionada:
   - Para alteração de senha, atualiza a senha no serviço de autenticação (RNF01).
   - Para alteração de e-mail, envia a ligação de confirmação, válida por 5 minutos, ao novo endereço (fluxo B).
6. O sistema apresenta a mensagem correspondente ao resultado:
   - Alteração de senha: "Senha alterada com sucesso."
   - Solicitação de alteração de e-mail: "Confirmação enviada ao novo e-mail. Seu e-mail atual permanece válido até a confirmação."
7. O sistema retorna à tela de perfil, permitindo que o usuário realize outra operação de forma independente.

#### B - Confirmar novo e-mail (RF04)

1. O usuário abre a ligação de confirmação recebida no novo e-mail e volta ao aplicativo.
2. O usuário aciona "Já confirmei".
3. O sistema verifica a confirmação no serviço de autenticação (RNF02).
4. O sistema passa a usar o novo e-mail na conta, atualiza o perfil e confirma.

#### C - Excluir perfil (RF05)

1. Na área **Conta**, o usuário aciona **Excluir conta**.
2. Quando houver grupos, o sistema verifica se o usuário é o único Administrador de algum grupo (EX06; RN04, RN01).
3. O sistema informa o que será removido no aparelho e no servidor, o caráter definitivo da exclusão e os prazos da RN04. O usuário confirma com a senha atual.
4. O sistema verifica a conexão (FA01), reautentica o usuário (EX11) e registra o pedido no servidor. O registro bloqueia novas gravações do UID, inclusive de outros aparelhos (EX08).
5. Após a confirmação do servidor, o sistema informa **Solicitação de exclusão recebida**, encerra a sessão e apaga a base SQLite daquela conta no aparelho solicitante (EX07).
6. A fila diária remove os dados e as subcoleções do UID no Cloud Firestore e, em seguida, exclui o cadastro no Firebase Authentication. O pedido só é marcado como concluído após as duas etapas (RN04, EX08).

### Fluxos alternativos

- **FA01 - Solicitação de exclusão de conta sem conexão (C4):** o sistema pede que o usuário se conecte para concluir a solicitação. A sessão e os dados locais são preservados. **Retorno:** ao passo C3 após restabelecer a conexão (RN06, D29).
- **FA02 - Nenhuma alteração (A3):** se o usuário informa o mesmo dado já cadastrado, o sistema não realiza alterações e retorna à tela de perfil.
- **FA03 - Cancelamento:** o cancelamento de uma operação de edição ou de uma exclusão ainda não confirmada não altera os dados correspondentes. Alterações concluídas anteriormente em operações independentes são preservadas (RN11).
- **FA04 - Troca de e-mail pendente (A5):** até o novo e-mail ser confirmado, a entrada e a recuperação de senha (UC10) continuam usando o e-mail atual. A pendência de confirmação não impede uma operação independente de alteração de senha, desde que as condições de autenticação sejam atendidas.
- **FA05 - Área Conta sem sessão ativa:** o sistema direciona o usuário ao UC10. O Perfil no modo local oferece a opção do FA08.
- **FA06 - Reenvio da confirmação (B):** se o usuário não recebeu a ligação, aciona "Reenviar" e o sistema envia uma nova ligação ao novo e-mail.
- **FA07 - Visualização sem conexão (passo 2 do fluxo principal):** o sistema exibe os dados do perfil guardados no aparelho (RNF34).
- **FA08 - Limpeza no modo sem conta:** no **Perfil**, o usuário aciona **Apagar dados deste aparelho** e confirma. O sistema apaga apenas a base do modo sem conta, inclusive offline, e mantém as bases vinculadas a contas. Se cancelar, os dados permanecem (RF05, RN04, RNF34).

### Exceções

Cada exceção indica o passo em que ocorre e o ponto de retorno.

- **EX01 - Dados inválidos (A4):** o sistema não executa a operação selecionada e mostra o motivo ao lado do campo inválido (RNF04, RNF14). Alterações concluídas anteriormente são preservadas. **Retorno:** ao passo 3 do fluxo A, com o dado digitado preservado, exceto a senha. Mensagens:
  - e-mail não informado: "Informe o e-mail."
  - e-mail em formato inválido: "Informe um e-mail válido."
  - e-mail já utilizado em outra conta: "Este e-mail já está em uso."
  - senha fora da política: "A senha deve ter no mínimo 8 caracteres, com letra maiúscula, letra minúscula e um caractere especial."
- **EX02 - Falha na edição (A5):** quando o serviço confirma que a operação não foi concluída, o sistema preserva os dados anteriores correspondentes à operação selecionada. Alterações concluídas em outras operações não são revertidas. O sistema apresenta a mensagem correspondente:
  - Alteração de senha: "Não foi possível alterar a senha. Tente novamente."
  - Alteração de e-mail: "Não foi possível enviar a confirmação ao novo e-mail. Tente novamente."
  - Caso não seja possível determinar o resultado da operação, o sistema informa: "Não foi possível confirmar o resultado da alteração. Verifique os dados da conta antes de tentar novamente."
  - **Retorno:** ao passo 3 do fluxo A, com o dado digitado preservado, exceto a senha.
- **EX03 - Sem conexão na edição (A5 e B3):** se não houver conexão antes do início da operação, o sistema não a executa e informa: "Sem conexão. Conecte-se à internet para alterar o perfil." Alterações concluídas anteriormente são preservadas. Se a conexão for interrompida durante a execução e o resultado for desconhecido, aplica-se a EX02. **Retorno:** ao passo 2 do fluxo principal.
- **EX04 - Ligação de confirmação inválida (B1):** a ligação, válida por 5 minutos, expirou ou já foi usada. O sistema informa: "Esta ligação expirou ou já foi usada. Solicite uma nova." **Retorno:** ao passo 2 do fluxo principal, com a opção de reenviar (FA06).
- **EX05 - Novo e-mail ainda não confirmado (B3):** o sistema informa: "Este e-mail ainda não foi confirmado. Abra a ligação enviada ao novo e-mail ou peça um reenvio." **Retorno:** ao passo 1 do fluxo B.
- **EX06 - Único Administrador de grupo (C2):** o sistema bloqueia a exclusão e informa: "Você é o único Administrador de um grupo. Indique outro Administrador antes de excluir a conta." (RN04, RN01). **Retorno:** ao passo 2 do fluxo principal. Aplica-se quando houver grupos, que estão fora do MVP (D09).
- **EX07 - Limpeza local interrompida ou com falha (C5):** o pedido registrado permanece válido. Ao reabrir, o sistema retoma a limpeza local, inclusive se a sessão já tiver sido invalidada após o envio. No FA08, se a limpeza falhar, o sistema informa a falha e permite tentar novamente.
- **EX08 - Falha no pedido ou no processamento remoto (C4, C6):** antes da confirmação do pedido, o app informa a falha e permite repetir o envio sem duplicar o pedido. Depois do recebimento, a fila retoma pedidos pendentes ou com reserva expirada, sem exigir nova solicitação do usuário (RN04).
- **EX09 - Acesso a perfil de outro usuário (passo 2 do fluxo principal, A1, C1):** o sistema nega o acesso (RNF03) e informa: "Você não tem acesso a este perfil." **Retorno:** ao passo 2 do fluxo principal, com o perfil do próprio usuário.
- **EX10 - Falha na leitura local (passo 2 do fluxo principal):** o sistema informa: "Não foi possível carregar o perfil. Tente novamente." e oferece a ação "Tentar novamente". **Retorno:** ao passo 1 do fluxo principal, ao tentar novamente.
- **EX11 - Senha atual incorreta (C4):** o sistema recusa a reautenticação e mantém os dados e a sessão. **Retorno:** ao passo C3.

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

### Pontos para validação

- **Dados do perfil:** com o cadastro por e-mail e senha (UC10), o perfil exibe e permite editar o e-mail e a senha. Outros dados, como nome de exibição, não estão definidos; confirmar se o perfil terá algum.
- **Edição exige conexão (RF04):** o RN06 e o RNF34 não listam o RF04 entre as funcionalidades que exigem conexão, mas trocar e-mail ou senha depende do serviço de autenticação. O catálogo precisa ser ajustado.
- **Prazo de 5 minutos (RF04):** vale também para a ligação de confirmação do novo e-mail; a viabilidade técnica está nos pontos para validação do UC10.
- **Operação da fila (RN04):** validar a primeira execução do workflow na branch padrão com a identidade do ambiente-alvo. A política e a evidência de expiração dos backups ainda precisam ser verificadas.
- **Administrador único (RN04):** só se aplica quando os grupos forem implementados (D09).
- **Independência das operações de edição (issue #110):** a revisão propõe separar a alteração de e-mail da alteração de senha, evitando inconsistências em caso de falhas parciais. A solução deve ser alinhada com a equipe responsável pela implementação do UC11. Os cenários de teste documentados representam resultados esperados e ainda precisam ser verificados na implementação.

### Dependências planejadas (DoR)

- **Sessão e autenticação (UC10):** o fluxo C usa a sessão ativa e a reautenticação com a senha atual do Firebase Authentication.
- **Política de senha e mudança em relação à D12:** pendências do UC10. O formulário e a validação usam a função única de validação de e-mail e senha do UC10 e um perfil de exemplo.
- **Remoção no servidor (RN04, D29):** o app registra o pedido no Firestore. O processamento diário usa Firebase Admin SDK por meio de um workflow do GitHub Actions, com autenticação via Workload Identity Federation. A execução agendada depende da publicação na branch padrão e da configuração da identidade.
- **Trilha de auditoria (RNF16, proposto):** o contrato é `AuditLog.record({usuario, operacao, data})`. Usa versão simulada até as Security Rules da trilha existirem; o teste de que a trilha fica protegida e anonimizada depois dos prazos da RN04 fica como **integração posterior**.
- **Base local (RN06):** o SQLite mantém uma base do modo sem conta e bases separadas por UID. Cada operação de limpeza afeta apenas sua base de destino.
- **Grupos (RF22 a RF25, fora do MVP):** a verificação do passo C2 é implementada atrás de uma interface que, enquanto não houver grupos, informa que o usuário não é Administrador de nenhum.
- **Envio dos e-mails de confirmação:** usa o envio do Firebase Authentication; em desenvolvimento e testes, o Emulator Suite, sem enviar e-mails reais. O prazo de 5 minutos das ligações segue o tratamento do UC10.

### Requisitos e regras associados

- **Funcionais:** RF03, RF04, RF05. Relacionados: RF01, RF02, RF06, RF31 (UC10), RF62.
- **Não funcionais específicos:** RNF01, RNF02, RNF03, RNF04, RNF05, RNF14, RNF16, RNF32, RNF34, RNF38.
- **Regras de negócio:** RN01 (administrador único), RN04, RN06, RN11.

## UC12 - Gerenciar metas financeiras

- **Ator principal:** Usuário.
- **Valor:** definir objetivos de gasto ou de investimento e acompanhar quanto falta para alcançá-los.
- **Requisitos funcionais:** RF12, RF13, RF14, RF20, RF36.




### Pré-condições

- A base local está disponível (RN06).
- O usuário abriu o aplicativo. A conexão só é necessária para sincronizar, não para operar localmente.
- O acesso à área de metas não exige a existência de metas registradas (FA02).

#### Condições específicas por operação

- **Registrar (A):** não exige a existência de metas anteriores.
- **Acompanhar (B), editar (C) ou excluir (D):** exige a seleção de uma meta existente e pertencente ao usuário.
- **Acompanhar o progresso (B):** a ausência de lançamentos ou a existência de prazo vencido não impede a consulta (FA08).



### Pós-condições

- **Registro (A):** a nova meta fica gravada na base local. Seu valor realizado e sua situação são calculados conforme as regras vigentes, incluindo indicadores e alertas quando aplicáveis.
- **Consulta (B):** o sistema apresenta o progresso, o valor realizado, o valor restante, o prazo e a situação da meta, sem alterar os dados financeiros.
- **Ausência de metas:** o sistema apresenta o estado vazio e oferece a ação "Nova meta" (FA02).
- **Edição (C):** as alterações ficam gravadas localmente e o valor realizado, o progresso, a situação, os indicadores e os alertas aplicáveis são recalculados.
- **Exclusão (D):** a meta deixa de aparecer na lista, os lançamentos associados são mantidos e os indicadores e alertas dependentes são recalculados. O marcador de exclusão é preservado para sincronização (RN07, RN11).
- **Operação offline:** as alterações são preservadas localmente e seguem as condições de sincronização do UC16 (RN06, RF62).
- **Cancelamento:** os dados correspondentes à operação cancelada permanecem inalterados (FA03).
- **Falha na validação, gravação local ou recálculo:** nenhuma alteração parcial permanece na meta, nos indicadores ou nos alertas afetados (EX01, EX02).
- **Falha na sincronização:** a operação concluída localmente é preservada e o registro permanece pendente de sincronização (EX03).


### Fluxo principal

1. O usuário acessa a área de metas.
2. O sistema lista as metas com objetivo, tipo, valor alvo, prazo, valor realizado e situação atual (RF20).
3. O usuário escolhe uma operação: **registrar** (A), **acompanhar o progresso** (B), **editar** (C) ou **excluir** (D).

#### A - Registrar meta (RF12)

1. O usuário aciona "Nova meta".
2. O sistema apresenta o formulário com objetivo, valor alvo, prazo e tipo (gasto ou investimento).
3. O usuário preenche os campos e solicita o registro.
4. O sistema valida no aparelho, antes da gravação na base local (RNF04): todos os campos preenchidos; objetivo com 1 a 80 caracteres após remover espaços das pontas (RN10); valor alvo conforme a RN09.
5. O sistema persiste a meta na base local (RN06).
6. Na mesma operação, o sistema calcula o valor realizado e a situação da meta. Se for meta de gasto, recalcula também os indicadores e os alertas de limite (UC05, UC09). O registro só é confirmado após a conclusão bem-sucedida da gravação e dos cálculos aplicáveis (EX02).
7. Se houver conexão, o sistema sincroniza a meta.
8. A nova meta aparece na lista.

#### B - Acompanhar progresso (RF36)

1. O usuário seleciona uma meta.
2. O sistema compara o valor realizado com o valor alvo (RNF07) e apresenta o progresso em percentual com uma casa decimal (RN21), o valor realizado, o valor restante, o prazo e a situação atual.

#### C - Editar meta (RF13)

1. O usuário seleciona a meta e aciona "Editar".
2. O sistema apresenta o formulário preenchido com os dados atuais.
3. O usuário altera um ou mais parâmetros e solicita o salvamento.
4. O sistema valida os dados (RNF04, RN09, RN10).
5. O sistema persiste a alteração localmente e recalcula, na mesma operação, valor realizado, progresso, situação e, se for meta de gasto, indicadores e alertas (UC05, UC09; RN03).
6. Se houver conexão, o sistema sincroniza a alteração.
7. O sistema confirma a edição.

#### D - Excluir meta (RF14)

1. O usuário seleciona a meta e aciona "Excluir".
2. O sistema solicita confirmação explícita e informa que os lançamentos associados serão mantidos (RN11).
3. O usuário confirma.
4. O sistema exclui a meta e, na mesma operação, recalcula indicadores e alertas que dependiam dela (RN11).
5. Se houver conexão, o sistema sincroniza a exclusão.
6. O sistema informa que a meta foi excluída. A exclusão é definitiva (RN11).

### Fluxos alternativos

- **FA01 - Operação offline:** o sistema grava localmente, marca a alteração como pendente de sincronização e sincroniza quando a conexão voltar (RN06, RF62).
- **FA02 - Nenhuma meta:** o sistema exibe "Nenhuma meta" e oferece a ação "Nova meta".
- **FA03 - Cancelamento:** o cancelamento de uma operação de edição ou de uma exclusão ainda não confirmada não altera os dados correspondentes. Alterações concluídas anteriormente em operações independentes são preservadas (RN11).
- **FA04 - Meta de gasto:** o valor alvo é o limite usado nos alertas de aproximação (80%) e de ultrapassagem (100%), emitidos uma vez por mês (RN03, UC05).
- **FA05 - Meta de investimento:** não gera alertas de limite (RN03 se aplica só às metas de gasto).
- **FA06 - Valor realizado igual ou acima do valor alvo (B2):** o valor restante é zero (ver pontos para validação).
- **FA07 - Lançamento alterado ou excluído:** o valor realizado, o progresso e a situação são recalculados (UC01, UC02).
- **FA08 - Prazo já vencido ou sem lançamentos:** o sistema apresenta o progresso com os valores existentes, sem bloquear a operação (ver pontos para validação).

### Exceções

Cada exceção indica o passo em que ocorre e o ponto de retorno.

- **EX01 - Dados inválidos (A4 e C4):** o sistema não grava e mostra o motivo ao lado de cada campo inválido (RN09, RN10, RNF04, RNF14). **Retorno:** ao passo 3 do fluxo A ou C, com os dados digitados preservados. Mensagens:
  - objetivo não informado ou só com espaços: "Informe o objetivo da meta."
  - objetivo com mais de 80 caracteres: "O objetivo deve ter até 80 caracteres."
  - valor alvo não informado: "Informe o valor alvo da meta."
  - valor alvo menor ou igual a zero ou com mais de duas casas decimais: "O valor deve ser maior que zero, com no máximo duas casas decimais."
  - valor alvo acima do limite: "O valor máximo permitido é R$ 999.999.999,99."
  - prazo não informado: "Informe o prazo da meta."
  - tipo não informado: "Informe o tipo da meta: gasto ou investimento."
- **EX02 - Falha na gravação ou no recálculo (A5 e A6, C5, D4):** nenhuma alteração parcial permanece, nem na meta, nem em indicadores ou alertas (RN11, RNF05). O sistema informa: "Não foi possível salvar. Nenhuma alteração foi feita. Tente novamente." **Retorno:** ao passo 3 do fluxo A ou C, com os dados preservados; no fluxo D, à lista de metas (passo 2 do fluxo principal).
- **EX03 - Falha na sincronização (A7, C6, D5):** a operação já está concluída na base local. O registro permanece pendente de sincronização e é reenviado quando houver conexão. **Retorno:** o fluxo segue normalmente no passo seguinte.
- **EX04 - Conflito de sincronização (depois de A7, C6 ou D5):** aplica-se a RN07; em edição contra exclusão, a exclusão prevalece. **Retorno:** ao concluir a sincronização, a lista de metas é atualizada.
- **EX05 - Meta inexistente ou já excluída (B1, C1, D1):** o sistema informa: "Esta meta não está mais disponível." **Retorno:** à lista de metas atualizada (passo 2 do fluxo principal).
- **EX06 - Acesso a meta de outro usuário (B1, C1, D1):** o sistema nega o acesso (RNF03) e informa: "Você não tem acesso a esta meta." **Retorno:** à lista de metas.
- **EX07 - Falha na leitura local ou no cálculo do progresso (passo 2 do fluxo principal, B2):** o sistema informa: "Não foi possível carregar as metas. Tente novamente." e oferece a ação "Tentar novamente". **Retorno:** ao passo 1 do fluxo principal, ao tentar novamente.

### Pontos para validação

- **Valor realizado (RF20, RF36):** o catálogo não define quais lançamentos compõem o valor realizado de cada tipo de meta: quais despesas contam numa meta de gasto (todas, ou de certas categorias) e o que conta numa meta de investimento (por exemplo, a categoria "Reserva financeira").
- **Situação atual e conclusão (RF20, RF45):** não estão definidas as situações possíveis de uma meta nem o critério de conclusão de cada tipo, inclusive o tratamento de meta com prazo vencido (FA08) e de meta de gasto que ultrapassa o alvo.
- **Campos obrigatórios e regras do formulário (RF12):** o texto trata os quatro campos como obrigatórios e aplica ao objetivo a regra de tamanho do título (RN10). Não há regra sobre prazo anterior à data atual nem sobre alterar o tipo da meta na edição.
- **Valor restante (FA06):** o texto assume zero quando o valor realizado alcança ou supera o alvo.
- **Efeito na pontuação (RF45, UC13):** apenas metas de investimento no estado `alcancada` contribuem para o total. A exclusão da meta ou a perda desse estado retira os pontos correspondentes no recálculo (D28).

### Dependências planejadas (DoR)

- **Modelo da meta:** o contrato é `Meta` (id, objetivo, valor alvo em centavos inteiros, prazo, tipo, situação) e a função compartilhada `calcularProgresso(meta, lançamentos)`, aprovados no início do timebox. UC05, UC09 e UC13 consomem esse contrato e usam metas de exemplo até o UC12 ficar pronto.
- **Valor realizado e conclusão:** sem solução definida; registrados como pendência com decisão a registrar em `decisoes.md`. O cálculo fica atrás da interface `ValorRealizadoCalculator`, por tipo de meta, com uma versão simulada.
- **Lançamentos (UC01 e UC02):** o contrato é o modelo de lançamento (valor em centavos, data, categoria). Os testes usam lançamentos de exemplo; a integração com os registros reais é verificada depois que o UC01 e o UC02 estiverem prontos.
- **Alertas e indicadores (UC05, UC09):** o recálculo dos passos A6 e C5 chama a função de recálculo de limites desses casos de uso; até lá, usa-se uma versão simulada, e a integração real fica como **integração posterior**.
- **Sincronização (RF62), sem caso de uso próprio:** o contrato é o estado de sincronização do registro (sincronizado, pendente, erro), com serviço simulado.

### Requisitos e regras associados

- **Funcionais:** RF12, RF13, RF14, RF20, RF36. Relacionados: RF37, RF38 e RF39 (UC05 e UC09), RF40 (UC03), RF44 e RF45 (UC13), RF55, RF58, RF62.
- **Não funcionais específicos:** RNF03, RNF04, RNF05, RNF07, RNF14, RNF29, RNF34, RNF35, RNF38.
- **Regras de negócio:** RN03, RN06, RN07, RN09, RN10, RN11, RN21.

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

1. O usuário registra, edita ou exclui um lançamento ou uma meta (UC01, UC02, UC12), ou muda o mês.
2. O sistema avalia os marcos financeiros definidos, a partir dos lançamentos e das metas da base local (RF44).
3. O sistema segue com a concessão de selos e pontos (A). O usuário pode consultar as conquistas a qualquer momento (B).

#### A - Conceder selos e pontos (RF44, RF45, RF46)

1. O sistema calcula os selos válidos e registra o primeiro desbloqueio de cada selo no histórico, mesmo se a data for indeterminável. Usa a data comprovada pelos dados de origem quando disponível e preserva a data mais antiga na reconquista (RF44).
2. O sistema recalcula o total com uma contribuição por ID de meta de investimento no estado `alcancada` do UC12. A disponibilidade da data independe da concessão de pontos (RF45).
3. Se o tipo de alerta "conquistas" estiver ativado nas preferências (RF58) e a permissão de notificações do aparelho estiver concedida, o sistema notifica o primeiro desbloqueio de cada selo, identifica o marco atingido e registra a emissão (RF46). A concessão e a consulta dos selos e pontos independem dessas condições (UC14). A reconquista e a restauração de um desbloqueio já registrado seguem sem novo alerta.

#### B - Consultar conquistas e pontuação (RF44, RF45)

1. O usuário acessa a área "Conquistas".
2. O sistema exibe o total de pontos (RF45) e os selos válidos com o marco atingido. Exibe a data quando determinável e apresenta o selo sem data nos demais casos, conforme o protótipo (RF44).
3. O usuário seleciona um selo e o sistema exibe os detalhes do marco atingido.

### Fluxos alternativos

- **FA01 - Nenhum selo ou ponto:** o sistema exibe total igual a zero e "Nenhuma conquista ainda."
- **FA02 - Selo já concedido:** o sistema não registra o mesmo selo duas vezes.
- **FA03 - Meta já pontuada:** o sistema não soma duas vezes os pontos da mesma meta.
- **FA04 - Alertas de conquista desativados (RF58):** o cálculo de selos e pontos e o registro do primeiro desbloqueio continuam disponíveis.
- **FA05 - Vários marcos cumpridos na mesma operação:** o sistema concede os selos válidos e aplica A3 a cada primeiro desbloqueio (RF46).
- **FA06 - Uso local sem conta ou sem conexão:** o sistema calcula os selos e os pontos e mantém o histórico de desbloqueio no aparelho (RN06).
- **FA07 - Sincronização ou restauração de dados:** o sistema combina o histórico da mesma conta, preservando a data conhecida mais antiga por selo, e recalcula os selos e os pontos com os lançamentos e as metas recebidos. Uma restauração parcial não altera o histórico de desbloqueio nos outros aparelhos (RN07).
- **FA08 - Lançamento ou meta alterado ou excluído depois da conquista:** se o critério deixar de ser atendido, o sistema retira o selo ou os pontos correspondentes e preserva o histórico. Os demais aparelhos refletem a perda quando recebem a alteração de origem e recalculam. Se o selo for reconquistado, volta com a data mais antiga registrada e sem novo alerta.
- **FA09 - Permissão de notificações do aparelho negada:** mesmo com o tipo "conquistas" ativado, o sistema não emite notificações pelo sistema operacional. Os selos e pontos continuam sendo registrados e disponibilizados para consulta. A notificação não é registrada como emitida (UC14).

### Exceções

Cada exceção indica o passo em que ocorre e o ponto de retorno.

- **EX01 - Falha na avaliação ou no registro (A1 e A2):** nenhum selo nem ponto permanece parcialmente registrado e os lançamentos e as metas não são afetados. O sistema avalia de novo na próxima operação. **Retorno:** ao passo 1 do fluxo principal.
- **EX02 - Falha ao emitir a notificação (A3):** selo e pontos já estão registrados. O sistema não marca a notificação como emitida, para poder tentar de novo. **Retorno:** o fluxo segue normalmente.
- **EX03 - Falha na leitura local (B2):** o sistema informa: "Não foi possível carregar as conquistas. Tente novamente." e oferece a ação "Tentar novamente". **Retorno:** ao passo 1 do fluxo B, ao tentar novamente.
- **EX04 - Acesso a dados de outro usuário (B1, B3):** o sistema nega o acesso (RNF03) e informa: "Você não tem acesso a estas conquistas." **Retorno:** à área "Conquistas" do próprio usuário.
- **EX05 - Falha no envio do histórico com sincronização habilitada:** o histórico fica pendente para nova tentativa. O sistema continua calculando os selos e os pontos com os dados locais (RN07, RF62). **Retorno:** o fluxo segue normalmente.

### Pontos para validação

- **Marcos e pontuação (RF44, RF45):** confirmar com as clientes os critérios dos selos “No verde em \<mês>” e “Primeira meta concluída” e os 100 pontos por meta de investimento alcançada. Vincular à D28 a evidência de aceite na R07 ou em registro complementar.
- **Meta concluída (RF45):** usar o estado `alcancada` das metas de investimento do UC12. A data de conclusão é necessária apenas para exibir a data do selo quando puder ser comprovada.
- **Notificação de conquista (RF46):** o RF58 prevê o tipo de alerta "conquistas", mas não define o texto da mensagem.
- **Classificação do grupo (RF30, RNF22):** a pontuação alimenta a classificação do grupo, que está fora do MVP (D09).

### Dependências planejadas (DoR)

- **Metas concluídas (UC12):** usar a situação calculada pelo UC12 para identificar as metas de investimento no estado `alcancada`. A data de conclusão é opcional para a integração com o UC13.
- **Marcos e pontos:** proposta registrada na [D28](decisoes.md#d28) e na tabela deste caso de uso. Manter a pendência do DoR aberta até registrar o aceite das clientes.
- **Lançamentos e saldo (UC01, UC02, UC04):** o contrato é o modelo de lançamento e a função de saldo mensal (RN15). Os testes usam dados de exemplo.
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
- **Sincronizar:** exige conta vinculada, sessão ativa, conexão e sincronização habilitada (UC16, RF62).

### Pós-condições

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
3. O usuário liga ou desliga um tipo de alerta.
4. Se o usuário ativar um tipo e a permissão de notificações do aparelho ainda não tiver sido solicitada, o sistema solicita essa permissão.
5. O sistema grava a preferência na base local, independentemente da concessão da permissão do aparelho, e informa: "Preferência salva com sucesso."
6. Se houver conta vinculada, sessão ativa, conexão e sincronização habilitada, o sistema sincroniza a preferência (RF62).
7. O sistema passa a respeitar a nova escolha nas próximas avaliações de alertas (UC05, UC13).
8. A exibição de notificações pelo sistema operacional depende tanto da preferência ativada no aplicativo quanto da permissão concedida no aparelho.
9. Os indicadores financeiros, os saldos e as conquistas continuam disponíveis nas respectivas telas, independentemente das preferências e das permissões de notificações.

### Fluxos alternativos

- **FA01 - Alteração a qualquer momento:** o usuário pode voltar à seção e mudar a escolha quantas vezes quiser (RF58).
- **FA02 - Tipo desativado:** o consumo do limite continua sendo calculado (UC09) e os selos continuam sendo concedidos (UC13). Os indicadores e as informações permanecem disponíveis nas telas do aplicativo; apenas a emissão de notificações do tipo desativado é suspensa.
- **FA03 - Tipo reativado:** o alerta volta a ser emitido na próxima avaliação, se a condição ainda existir e a emissão não estiver registrada no período (RN03, UC05).
- **FA04 - Alerta de saldo negativo:** permanece ativo e não aparece entre os tipos configuráveis, conforme a RN18. O aviso de saldo negativo dentro do aplicativo independe da permissão de notificações do aparelho. A possibilidade de desativar esse alerta permanece pendente de validação com a cliente.

- **FA05 - Operação sem sincronização disponível:** a escolha é gravada localmente e vale a partir da próxima avaliação de alertas. Sem conta ou com sincronização desabilitada, permanece apenas no aparelho. Com conta vinculada e sincronização habilitada, a alteração fica pendente de envio quando não houver sessão ativa ou conexão (RN06, RF62).
- **FA06 - Permissão de notificações do aparelho negada (passo 4):** o sistema mantém a preferência selecionada pelo usuário, mas não emite notificações pelo sistema operacional enquanto a permissão estiver negada. Após a gravação local bem-sucedida no passo 5, o sistema informa: "Preferência salva. As notificações do aparelho estão bloqueadas. Para recebê-las, habilite a permissão nas configurações do aparelho." O aviso permanece visível na seção enquanto houver algum tipo ativado e a permissão estiver negada. Os indicadores e as informações internas do aplicativo continuam disponíveis.

- **FA07 - Permissão já decidida:** se o usuário já concedeu ou negou a permissão antes, o sistema não volta a solicitá-la no passo 4; com permissão negada, segue o FA06.
- **FA08 - Cancelamento:** se o usuário sai da tela sem alterar nada, nada é gravado.
- **FA09 - Restauração das preferências:** ao restaurar os dados da conta em um aparelho novo ou reinstalado (UC16), o sistema recupera as preferências anteriormente sincronizadas. Caso não existam preferências salvas, aplica os valores iniciais definidos na D25.
- **FA10 - Permissão em outro aparelho:** a permissão de notificações do sistema operacional não é sincronizada nem restaurada. Cada aparelho possui sua própria permissão, que deve ser verificada independentemente das preferências recuperadas.
- **FA11 - Sincronização desabilitada:** as preferências continuam funcionando localmente, sem envio ao servidor enquanto a sincronização estiver desabilitada.

### Exceções

Cada exceção indica o passo em que ocorre e o ponto de retorno.

- **EX01 - Falha na gravação (passo 5):** o sistema não confirma, devolve o interruptor ao estado anterior e informa: "Não foi possível salvar a configuração. Nenhuma alteração foi feita. Tente novamente." **Retorno:** ao passo 3 do fluxo principal.
- **EX02 - Falha na leitura local (passo 2):** o sistema informa na seção: "Não foi possível carregar as notificações. Tente novamente." e oferece a ação "Tentar novamente". **Retorno:** ao passo 2 do fluxo principal, ao tentar novamente.
- **EX03 - Falha na sincronização (passo 6):** a preferência gravada localmente é preservada e continua sendo aplicada no aparelho. O sistema mantém o registro pendente ou com erro de sincronização e informa: "Preferência salva neste aparelho. Não foi possível sincronizar." Uma nova tentativa segue as condições do UC16. **Retorno:** o fluxo segue normalmente no passo 7.
- **EX04 - Conflito de sincronização (depois do passo 6):** aplica-se a RN07; alterações em campos diferentes são combinadas e, no mesmo campo, prevalece a alteração mais recente por ordem lógica. **Retorno:** ao concluir a sincronização, a seção é atualizada (passo 2 do fluxo principal).
- **EX05 - Acesso a dados de outro usuário (passo 2):** o sistema nega o acesso (RNF03). **Retorno:** ao passo 2 do fluxo principal, com as preferências do próprio usuário.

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
- **Alerta de saldo negativo (RN18):** a inclusão desse tipo nas preferências está pendente de validação com a cliente.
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

1. O usuário abre o aplicativo pela primeira vez (A) ou aciona o tutorial no menu de ajuda ou no atalho do estado vazio (B).
2. O sistema oferece o tutorial interativo e o usuário o inicia.
3. O sistema informa o que o aplicativo faz e o que não faz: organiza e apresenta as informações financeiras, sem aumentar a renda nem garantir a redução de dívidas (RF55).
4. O sistema guia o usuário, etapa por etapa, por **registrar receita** (RF07), **registrar despesa** (RF15), **criar meta financeira** (RF12) e **ler o resumo inicial** (RF40), explicando em linguagem simples os termos financeiros que aparecem, como saldo, receita, despesa e meta.
5. Em cada etapa, o usuário pode avançar ou encerrar o tutorial.
6. Ao concluir a última etapa, o sistema encerra o tutorial e leva o usuário ao resumo inicial.
7. O sistema guarda no aparelho que o tutorial já foi oferecido.

#### A - Abertura no primeiro acesso

1. O sistema detecta que é o primeiro acesso e oferece o tutorial antes do resumo inicial.
2. O usuário escolhe iniciar o tutorial ou pular (FA01).

#### B - Reabertura pelo menu de ajuda

1. O usuário aciona "Tutorial" no menu de ajuda, ou o atalho exibido no estado vazio do resumo (UC03, FA02).
2. O sistema abre o tutorial desde a primeira etapa (passo 2 do fluxo principal).

### Fluxos alternativos

- **FA01 - Tutorial pulado no primeiro acesso:** o sistema leva o usuário ao resumo inicial, guarda que o tutorial foi oferecido e não o oferece de novo sozinho; ele continua disponível no menu de ajuda.
- **FA02 - Encerramento em uma etapa:** o sistema fecha o tutorial, sem desfazer o que o usuário já registrou, e guarda que ele foi oferecido.
- **FA03 - Uso offline:** o tutorial funciona sem conexão e sem conta (RN06, RF61).
- **FA04 - Etapa que pede um registro:** o sistema leva o usuário à tela do caso de uso correspondente (UC01, UC02 ou UC12), que segue suas próprias validações e regras.
- **FA05 - Resumo sem lançamentos:** na etapa de leitura do resumo, o sistema explica cada valor mesmo que ainda seja zero (RF40).

### Exceções

Cada exceção indica o passo em que ocorre e o ponto de retorno.

- **EX01 - Falha ao abrir o tutorial (passo 2):** o sistema informa: "Não foi possível abrir o tutorial. Tente novamente." e oferece a ação "Tentar novamente". **Retorno:** ao passo 1 do fluxo principal; no primeiro acesso, o usuário segue para o resumo inicial.
- **EX02 - Falha ao gravar que o tutorial foi oferecido (passo 7):** o sistema segue sem interromper o usuário. O tutorial pode ser oferecido de novo no próximo acesso. **Retorno:** ao resumo inicial.
- **EX03 - Falha no registro de uma etapa (passo 4):** a falha é tratada pelo caso de uso correspondente, que não grava nada parcial (UC01, UC02, UC12). O sistema permite tentar de novo ou avançar para a próxima etapa. **Retorno:** à etapa em que ocorreu a falha.

### Pontos para validação

- **Registros do tutorial (RF55):** o catálogo não diz se os registros feitos nas etapas são reais ou apenas de exemplo. O texto assume que são os formulários de sempre, gravados só se o usuário confirmar.
- **Conteúdo do tutorial:** os textos das etapas e a lista dos termos financeiros explicados precisam ser validados com as clientes e as representantes, em linguagem simples.
- **Retomada:** o texto reabre o tutorial desde o início; não há regra para retomar da etapa em que o usuário parou.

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


### Pré-condições

- A base local está disponível (RN06).
- A consulta do estado da sincronização não exige conexão com a internet ou sessão ativa (FA01, FA03).

#### Condições específicas por operação

- **Sincronizar agora (A):** exige conta, sessão válida e conexão com a internet (UC10, RNF02).
- **Consultar alterações pendentes (B):** utiliza as informações disponíveis na base local.
- **Envio automático (C):** exige sincronização ativa, sessão válida, conexão disponível e registros pendentes.

### Pós-condições

- **Consulta do estado:** o sistema apresenta as informações disponíveis sobre a sincronização, sem alterar os dados financeiros.
- **Consulta de pendências (B):** o sistema apresenta as alterações ainda não aceitas pelo servidor e os motivos de erro, quando disponíveis.

- **Sincronização concluída (A e C):** os registros aceitos pelo servidor têm seu estado de envio atualizado, os dados recebidos são tratados conforme a RN07 e as informações sobre a última sincronização, incluindo sua data e hora, são atualizadas. Os registros ainda não aceitos permanecem pendentes ou com erro, conforme o resultado do envio.

- **Recálculo:** os valores e indicadores afetados pelas alterações recebidas são recalculados conforme as regras vigentes.
- **Ausência de pendências:** o sistema informa que não existem alterações pendentes (FA02).
- **Nova alteração durante o envio:** a alteração permanece pendente para a próxima sincronização (FA05).
- **Sem conexão ou sessão válida:** os dados locais permanecem disponíveis e nenhum novo envio é realizado enquanto as condições necessárias não forem atendidas (FA01, FA03, EX01, EX02).
- **Falha ou interrupção no envio:** os registros não enviados permanecem na base local, pendentes ou com erro, sem perda nem duplicidade (EX03, EX05, RNF26, RNF36).
- **Registro recusado pelo servidor:** o registro permanece na base local com erro de sincronização, sem impedir o processamento dos demais registros (EX04).
- **Saída da área de sincronização:** o envio já iniciado continua em segundo plano (FA07).


### Fluxo principal

1. O usuário acessa a área "Sincronização".
2. O sistema exibe o estado atual (sincronizado, pendente, sem conexão ou erro), a data e a hora da última sincronização e o número de alterações pendentes (RF62).
3. O usuário escolhe uma operação: **sincronizar agora** (A) ou **ver as alterações pendentes** (B). O envio automático quando a conexão volta (C) não depende do usuário.

#### A - Sincronizar agora (RF62)

1. O usuário aciona "Sincronizar agora".
2. O sistema confirma que há sessão válida e conexão (RNF02).
3. O sistema envia as alterações pendentes ao Cloud Firestore, pelo SDK oficial e com conexão protegida (RNF19, RNF30), e aplica cada alteração de forma idempotente (RNF36).
4. O sistema combina as alterações recebidas com as locais conforme a RN07 e recalcula saldos, totais, progresso, pontos e selos válidos. Para o UC13, combina também o histórico de desbloqueio da conta e preserva a data conhecida mais antiga por selo. A retirada de selos e pontos é refletida após aplicar as alterações nos lançamentos e nas metas.
5. O sistema atualiza o estado de envio dos registros e o estado geral da sincronização conforme o resultado da operação, registrando a data e a hora da sincronização concluída.
6. O sistema informa "Tudo sincronizado" somente quando não houver alterações pendentes nem registros com erro. Caso existam alterações pendentes ou registros recusados, mantém o estado correspondente e apresenta as informações previstas no FA05 e na EX04.

#### B - Ver alterações pendentes (RF62, RF59)

1. O usuário aciona "Alterações pendentes".
2. O sistema lista as alterações ainda não aceitas pelo servidor, com o tipo de registro (lançamento, categoria, meta e outros), a operação (criação, edição ou exclusão) e o estado de envio de cada uma (RF59).
3. O usuário seleciona uma alteração com erro e o sistema mostra o motivo (RNF14) e a ação "Tentar de novo".

#### C - Enviar automaticamente quando a conexão volta (RF59)

1. O usuário registrou lançamentos sem conexão e eles ficaram guardados no aparelho, com o estado "pendente" (UC01, UC02).
2. Quando a conexão volta e a sincronização está ativa, o sistema envia os registros pendentes ao Cloud Firestore, sem perda nem duplicidade (RNF26, RNF36).
3. O sistema atualiza o estado de envio de cada registro e o estado geral da sincronização.

### Fluxos alternativos

- **FA01 - Sem conexão:** o estado é "sem conexão"; as alterações continuam guardadas no aparelho e o usuário continua operando normalmente (RN06, RNF34).
- **FA02 - Nada pendente:** o estado é "sincronizado" e o sistema informa "Não há alterações pendentes."
- **FA03 - Sem conta ou sem sessão:** o sistema informa que a sincronização está inativa, que os dados estão só neste aparelho, e oferece entrar ou criar uma conta (UC10). Nenhum dado é enviado (RNF02, RF61).
- **FA04 - Aparelho novo ou reinstalado:** depois de entrar na conta, o sistema restaura os dados a partir do Cloud Firestore e mostra o andamento nesta área (RNF40, UC10 FA02). A proposta de restauração inclui as preferências de notificações sincronizadas (UC14, FA09), mas não as permissões do sistema operacional, que são específicas de cada aparelho (UC14, FA10).
- **FA05 - Alteração feita durante a sincronização:** o sistema inclui a alteração na próxima sincronização e mantém o estado "pendente" até lá.
- **FA06 - Operação em andamento:** durante o envio, o sistema mostra um indicador de progresso e desativa a ação "Sincronizar agora" até terminar.
- **FA07 - Cancelamento:** se o usuário sai da área, o envio em andamento continua em segundo plano e o estado é atualizado ao concluir.

### Exceções

Cada exceção indica o passo em que ocorre e o ponto de retorno.

- **EX01 - Sem conexão ao sincronizar (A2):** o sistema não envia e informa: "Sem conexão. Suas alterações continuam guardadas no aparelho e serão enviadas quando a conexão voltar." **Retorno:** ao passo 2 do fluxo principal, com o estado "sem conexão".
- **EX02 - Sessão inválida ou expirada (A2):** o sistema suspende a sincronização sem bloquear os dados locais (RNF02) e informa: "Sua sessão expirou. Entre novamente para sincronizar." **Retorno:** ao UC10, fluxo B; depois de entrar, ao passo 2 do fluxo principal.
- **EX03 - Falha no envio (A3 e C2):** os registros não enviados permanecem na base local e o estado passa a "erro". O sistema informa: "Não foi possível sincronizar. Suas alterações continuam guardadas no aparelho." **Retorno:** ao passo 2 do fluxo principal, com a ação "Tentar de novo".
- **EX04 - Registro recusado pelo servidor (A3 e C2):** o servidor recusa o registro nas Firebase Security Rules (RNF04). O registro permanece na base local com erro de sincronização e o sistema mostra o motivo (RNF14). **Retorno:** à lista de alterações pendentes (fluxo B), sem bloquear os demais registros.
- **EX05 - Interrupção durante o envio (A3 e C2):** o sistema reenvia os registros na próxima tentativa, sem duplicar os já aceitos (RNF26, RNF36). **Retorno:** ao passo 3 do fluxo A, ao tentar de novo.
- **EX06 - Conflito de sincronização (A4):** aplica-se a RN07; no mesmo campo vale a alteração mais recente por ordem lógica, e em edição contra exclusão a exclusão prevalece. **Retorno:** ao concluir, o fluxo segue no passo A5.
- **EX07 - Falha na leitura local (passo 2 do fluxo principal, B2):** o sistema informa: "Não foi possível carregar o estado da sincronização. Tente novamente." e oferece a ação "Tentar novamente". **Retorno:** ao passo 1 do fluxo principal, ao tentar novamente.
- **EX08 - Acesso a dados de outro usuário (A3, A4, B2):** o sistema nega o acesso (RNF03) e não envia nem recebe o registro. **Retorno:** ao passo 2 do fluxo principal.

### Pontos para validação

- **Estados do RF62:** o RF62 define quatro estados (sincronizado, pendente, sem conexão e erro). O estado "sem conta" (FA03) e o andamento durante o envio (FA06) não estão entre eles; o texto os trata como informações à parte.
- **Registro recusado pelo servidor (EX04):** o catálogo diz que o registro permanece na base local com erro (RNF04), mas não define se o usuário pode corrigi-lo ou descartá-lo.
- **Aparelho único (RNF40):** com uso em um só aparelho, a sincronização serve de cópia e restauração; o texto mantém a RN07 para conflitos, mas não há desempate entre aparelhos.
- **Mensagens:** os textos de erro do servidor não são exibidos como vêm; falta definir o conjunto de motivos que o usuário vê (RNF14).

### Dependências planejadas (DoR)

- **Sessão (UC10):** o contrato é o `SessionState`, aprovado no início do timebox; as duas frentes usam uma sessão simulada até o UC10 ficar pronto.
- **Projeto Firebase (acessos e ambientes):** o desenvolvimento e os testes usam o Firebase Emulator Suite (RNF30); nenhuma tarefa depende do projeto de produção.
- **Registros pendentes (UC01, UC02, UC06, UC12, UC14):** o contrato é o campo de estado de sincronização de cada registro e a fila de pendências (`SyncService`: `getStatus`, `pendingChanges`, `syncNow`, `onStatusChange`). Os casos de uso que gravam registros preenchem esse contrato; os testes usam registros de exemplo.
- **Resolução de conflitos (RN07):** o contrato é a função compartilhada de combinação de alterações por campo, com a ordem lógica (relógio lógico híbrido). Até existir, usa-se uma versão simulada; a verificação com duas réplicas reais fica como **integração posterior**.
- **Estados do RF62 e motivos de erro:** pendências registradas acima, com decisão a registrar em `decisoes.md`.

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
