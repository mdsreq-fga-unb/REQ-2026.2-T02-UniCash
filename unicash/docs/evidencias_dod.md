# Evidências da Definition of Done

Esta página reúne as evidências de aplicação da **Definition of Done (DoD)**.
Os critérios normativos estão em [Definition of Ready e Definition of Done](dor_dod.md).
A versão v1.0.0 tem uma [matriz por caso de uso e roteiros de verificação](fluxos_verificacao_dod.md),
com o índice da gravação em Android e os critérios ainda pendentes.

As capturas foram registradas nos itens do backlog do GitHub e mostram o
checklist do DoD preenchido e validado pela equipe.

## Verificação em aparelho e envio do APK v1.0.0

Use o [APK anexado à release v1.0.0](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/releases/download/v1.0.0/application-fbf7aaf9-0654-488f-9f0a-172e5b54e920.apk). O GitHub informa o SHA-256 `1b76542b1c8b4eb241586f2672afcada563ddbfc5b121ce2cfa5d3087b630f01`. Consulte o [registro de integração, CI e publicação da issue #160](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/blob/docs-issue-160-processo-esw/unicash/docs/processo_e_entrega.md#2-versao-efetivamente-entregue) para os commits, as execuções e a pendência de vínculo com o EAS.

### Instalação e uso no Android

1. Baixe o APK pelo link acima, abra o arquivo no aparelho e siga as instruções do Android. Se for solicitada permissão para instalar pela origem do download, revogue-a após a instalação.
2. Abra o UniCash e escolha continuar sem conta para avaliar o núcleo local. Use dados fictícios na avaliação. Se a atualização falhar, procure a equipe antes de desinstalar ou limpar os dados.

O APK não oferece criptografia própria da base local nem bloqueio de acesso no app. No modo sem conta, desinstalação, limpeza de dados ou perda do aparelho pode causar perda definitiva dos registros, pois o backup por arquivo está fora do escopo. A recuperação por conta depende de os registros terem sido sincronizados. A operação no Firebase real e a publicação das regras ainda precisam de comprovação.

### Resultado disponível

| Evidência | Registro | A complementar |
| --- | --- | --- |
| Teste gravado em aparelho | Em **09/12/2026**, a equipe testou o APK **UniCash v1.0.0** em um **Samsung Galaxy A56 com Android 16**. As ações e os resultados por fluxo estão na [tabela da gravação de 09/12](fluxos_verificacao_dod.md#gravacao-em-android-de-09122026). | Os cenários ainda pendentes constam na [matriz por caso de uso](fluxos_verificacao_dod.md#matriz-por-caso-de-uso). |
| Relato de teste sem gravação | A equipe informou um teste do APK v1.0.0 em um Samsung Galaxy S25. | Data, versão exata do Android e resultados por fluxo. |
| Notificações (UC05/UC14) | Os avisos de limite e a tela de preferências estão registrados na [tabela da gravação de 09/12](fluxos_verificacao_dod.md#gravacao-em-android-de-09122026). | Reproduzir o disparo por travessia e conferir o efeito das permissões e preferências de alertas e conquistas. |
| Envio e retorno das clientes | O APK foi enviado em **08/12/2026**, via WhatsApp. A [issue #171](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/171#issuecomment-7548556650) registra o retorno geral positivo de Leinad. | Resultados de homologação por fluxo em aparelho. |

## UC01 — Gerenciar receitas

**Item no backlog:** [#28](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/28)

![Checklist de DoD da UC01 — Gerenciar receitas](images/evidencias/dod/uc01-gerenciar-receitas.png)

*Figura 1 — Checklist de DoD preenchido para a UC01. Validação registrada em
16/11/2026.*

## Histórico de versões

| Versão | Data | Descrição | Autor |
| --- | --- | --- | --- |
| 1.1 | 08/12/2026 | Registra instalação, limitações, teste e envio do APK v1.0.0. | Equipe UniCash |
| 1.2 | 09/12/2026 | Vincula a matriz por UC, os roteiros da #168 e os trechos observados em Android. | Equipe UniCash |
| 1.3 | 09/12/2026 | Identifica o aparelho, o Android e a versão do APK da gravação e vincula o registro das ações e dos resultados por fluxo. | Equipe UniCash |
