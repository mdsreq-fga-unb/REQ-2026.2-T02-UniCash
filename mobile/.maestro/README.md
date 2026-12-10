# Testes ponta a ponta com Maestro (issue #133)

Os fluxos daqui rodam o app de verdade num emulador ou aparelho Android e geram **prints** (`takeScreenshot`) e, se você quiser, **vídeo** (`maestro record`). Esses arquivos servem de evidência visual em cada caso de uso. Os testes Jest continuam sendo os testes de regra; o Maestro cobre a navegação e a aparência.

## Estrutura

```text
.maestro/
├── config.yaml              # quais fluxos rodam por padrão
├── subflows/                # passos reaproveitados (abrir o app limpo, nova receita/despesa,
│                            # escolher data no calendário, abrir Conquistas)
├── uc07/                    # um arquivo por fluxo do UC07 (gráfico de evolução)
├── uc13/                    # um arquivo por fluxo do UC13
└── artefatos/               # prints gerados (ignorados pelo git; anexar ao PR)
```

## Pré-requisitos

1. **Maestro CLI**: `curl -fsSL "https://get.maestro.mobile.dev" | bash` (precisa de Java 17+).
2. **Android**: emulador do Android Studio ou aparelho com depuração USB (`adb devices` deve listá-lo).
3. **App instalado com o pacote `br.unb.unicash`**: build de desenvolvimento (`npx expo run:android` ou `bunx eas-cli build --profile development`). O Expo Go não serve, porque o Maestro abre o app pelo `appId` e pelo esquema `unicash://`.

## Rodar no GitHub Actions

Não precisa de emulador local. O workflow `.github/workflows/mobile-e2e.yml` compila um APK com o perfil `e2e-test` do `eas.json` (cota gratuita do EAS), liga um emulador Android no runner do GitHub e roda `.maestro/rodar-ci.sh`. O script roda todos os fluxos do `config.yaml` na tela padrão do emulador e, em seguida, repete o UC07 numa tela de 360 dp de largura (`adb shell wm size 720x1440` + `wm density 320`), o menor celular comum (RNF20). Os prints dessa segunda passada levam o prefixo `360dp-` e os casos aparecem no resumo com "(360dp)".

- **Num PR**: adicione a label `e2e`. Outras labels e novos pushes não disparam, de propósito, porque cada execução gasta um build da cota gratuita do EAS. Para rodar de novo depois de um push, tire e recoloque a label.
- **Manual**: Actions > Mobile E2E (Maestro) > Run workflow (depois que o arquivo estiver na `main`).

Onde ver o resultado:

- **No PR**: um comentário fixo "Testes ponta a ponta (Maestro)", atualizado a cada execução, com o resultado de cada fluxo, a galeria de prints e o link do vídeo.
- **Na execução** (aba Checks → Mobile E2E): o mesmo resumo aparece no topo da página.
- **Arquivos**: os prints e o vídeo ficam na branch `e2e-evidencias`, em `pr-<número>/execucao-<id>/<ucNN>/` (só evidências, sem código; o vídeo fica em `geral/`). Os relatórios JUnit (`relatorio.xml` e `relatorio-360dp.xml`) e a saída completa do Maestro ficam no artefato `e2e-maestro`. Os jobs Maestro do EAS Workflows exigem plano pago, por isso o EAS só faz o build.

## Rodar localmente

```bash
cd mobile
npx expo start                      # Metro, com o build de desenvolvimento aberto no emulador
npm run e2e                         # todos os fluxos do config.yaml (UC13 e UC07)
npx maestro test .maestro/uc07 -e TELA=360dp   # só o UC07, com prefixo nos prints
npm run e2e -- .maestro/uc13/02-selos-e-detalhe.yaml   # um fluxo só
npm run e2e:gravar                  # grava vídeo do fluxo 02 em artefatos/uc13/
```

Os prints saem em `mobile/.maestro/artefatos/ucNN/`.

## Datas nos formulários

O campo de data abre o calendário nativo do Android (não aceita digitação). O subfluxo `subflows/escolher-data.yaml` recebe `DATA` (DD/MM/AAAA), volta ou avança mês a mês a partir do mês atual pelas setas "Previous month"/"Next month", toca no dia e em "OK". Ele pressupõe o emulador em inglês, que é o padrão da imagem `google_apis` do CI.

## Fluxos do UC07

Roteiro de origem: `tests/MANUAL.md`, UC07. As datas são calculadas no dia da execução (`subflows/datas-uc07.js`): dia 1 do mês atual (M0) e dos 6 meses anteriores (M1 a M6).

| Arquivo | Cobre | Prints |
|---|---|---|
| `01-estado-vazio.yaml` | FA01: sem lançamentos, o gráfico não aparece e o estado vazio oferece o tutorial | `<tela>-01-estado-vazio` |
| `02-grafico-e-toque.yaml` | Passos 2 a 6 e FA05: janela de 6 meses (M0 a M5, M6 fora), totais do mês atual no detalhe, toque na barra de M2 leva seletor e detalhe para esse mês | `<tela>-02-grafico-seis-meses`, `<tela>-03-mes-tocado` |
| `03-precisao.yaml` | RN21 nos totais do gráfico: 0,10 + 0,20 = R$ 0,30, sem erro de ponto flutuante | `<tela>-04-precisao` |

`<tela>` é `padrao` ou `360dp` (variável `TELA`). Na passada de 360 dp, o fluxo 02 também confere que as 6 barras cabem na largura (RNF20, issue #148). A conferência no aparelho real continua no roteiro manual.

## Fluxos do UC13

| Arquivo | Cobre | Prints |
|---|---|---|
| `01-estado-vazio.yaml` | FA01 [CQ3] com o botão "Ver metas" (rodar sem `EXPO_PUBLIC_METAS_EXEMPLO`) | `01-estado-vazio` |
| `02-selos-e-detalhe.yaml` | A1, B2, B3 [CQ1, CQ2], Resumo aberto no mês do selo | `02-lista-de-selos`, `03-detalhe-do-selo`, `04-resumo-do-mes-do-selo` |
| `03-alerta-conquistas.yaml` | A3 com RF58, linha de base (FR-009a), interruptor ligado e notificação na bandeja (RF46) | `05-alerta-conquistas-ligado`, `06-notificacao-na-bandeja`, `07-selo-novo-registrado` |

As datas padrão (setembro, outubro e agosto de 2026) precisam ser de meses já encerrados. Para mudar: `maestro test -e DATA_B=05/10/2027 ...`.

## Convenções para os próximos UCs

- Uma pasta por caso de uso (`.maestro/ucNN/`), um arquivo por fluxo, com o fluxo do caso de uso no comentário do topo.
- Prints em `artefatos/ucNN/NN-nome`, na ordem em que aparecem no roteiro manual.
- Para tocar em elementos, prefira `testID` (`id:` no Maestro) quando o texto se repete na tela.
