# Evidências da Definition of Done

Esta página reúne as evidências de aplicação da **Definition of Done (DoD)**
nos itens concluídos. Os critérios normativos permanecem em
[Definition of Ready e Definition of Done](dor_dod.md); esta página contém
somente os registros visuais e a identificação dos itens validados.

As capturas foram registradas nos itens do backlog do GitHub e mostram o
checklist do DoD preenchido e validado pela equipe.

## Verificação em aparelho e envio do APK v1.0.0

Use o [APK anexado à release v1.0.0](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/releases/download/v1.0.0/application-fbf7aaf9-0654-488f-9f0a-172e5b54e920.apk). O GitHub informa o SHA-256 `1b76542b1c8b4eb241586f2672afcada563ddbfc5b121ce2cfa5d3087b630f01`. Consulte o [registro de integração, CI e publicação da issue #160](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/blob/docs-issue-160-processo-esw/unicash/docs/processo_e_entrega.md#2-versao-efetivamente-entregue) para os commits, as execuções e a pendência de vínculo com o EAS.

### Instalação e uso no Android

1. Baixe o APK pelo link acima, abra o arquivo no aparelho e siga as instruções do Android. Se for solicitada permissão para instalar pela origem do download, revogue-a após a instalação.
2. Abra o UniCash e escolha continuar sem conta para avaliar o núcleo local. Use dados fictícios na avaliação. Se a atualização falhar, procure a equipe antes de desinstalar ou limpar os dados.

O APK não oferece criptografia própria da base local nem bloqueio de acesso no app. No modo sem conta, desinstalação, limpeza de dados ou perda do aparelho pode causar perda definitiva dos registros, pois o backup por arquivo está fora do escopo. A recuperação por conta depende de os registros terem sido sincronizados. A publicação das regras e a validação de envio, restauração e convergência no Firebase real estão registradas na [issue #142](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/142), conforme relato da equipe; a fila de exclusão executou dois pedidos em 08/12/2026 ([issue #151](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/151)). Permanecem pendentes a criptografia local, o bloqueio de acesso, a política de backups, a homologação formal e o vínculo APK–EAS–commit.

### Resultado disponível

| Evidência | Registro | A complementar |
| --- | --- | --- |
| Teste em aparelho | A equipe informou que testou o APK da v1.0.0 em um Samsung Galaxy S25 com a atualização mais recente do Android disponível na ocasião. O teste ficou sem vídeo ou outro registro do aparelho. | Data, versão exata do Android e resultados por fluxo. |
| Notificações (UC05/UC14) | O recebimento dos alertas no aparelho segue sem confirmação específica. | Registrar o resultado com notificações permitidas e bloqueadas e verificar os alertas de limite e conquistas conforme as preferências. |
| Envio e retorno das clientes | A equipe informou o envio do APK da v1.0.0 em **08/12/2026** e relatou que, na entrega, as clientes disseram que o app estava ótimo e atendeu às suas expectativas. | Canal e comprovante do envio, registro direto do retorno e resultados de homologação por fluxo. |

## UC01 — Gerenciar receitas

**Item no backlog:** [#28](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/issues/28)

![Checklist de DoD da UC01 — Gerenciar receitas](images/evidencias/dod/uc01-gerenciar-receitas.png)

*Figura 1 — Checklist de DoD preenchido para a UC01. Validação registrada em
16/11/2026.*

## Histórico de versões

| Versão | Data | Descrição | Autor |
| --- | --- | --- | --- |
| 1.1 | 08/12/2026 | Registra instalação, limitações, teste e envio do APK v1.0.0. | Equipe UniCash |
| 1.2 | 08/12/2026 | Concilia as evidências de sincronização e exclusão com as issues #142 e #151, mantendo as limitações de proteção local e homologação (issue #173). | Leonardo Ramiro Alves de Oliveira |

