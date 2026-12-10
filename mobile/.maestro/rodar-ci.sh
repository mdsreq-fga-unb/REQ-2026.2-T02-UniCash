#!/usr/bin/env bash
# Roda os fluxos Maestro (config.yaml: UC13 e UC07) num emulador já ligado, gravando a tela
# (usado pelo workflow mobile-e2e.yml). Depois repete o UC07 numa tela de 360 dp de largura
# (RNF20, issue #148) e devolve o emulador ao tamanho original.
# Uso, a partir de mobile/:  bash .maestro/rodar-ci.sh app.apk
set -u
APK="${1:-app.apk}"
SAIDA=.maestro/artefatos
mkdir -p "$SAIDA"

# Sem o app instalado não há o que testar: para aqui, antes de gravar ou rodar os fluxos.
if ! adb install -r "$APK"; then
  echo "::error::Falha ao instalar $APK no emulador."
  exit 1
fi

# screenrecord para sozinho em 180 s; grava o começo da execução (os fluxos do UC13).
adb shell screenrecord --time-limit 180 /sdcard/e2e.mp4 &
GRAVACAO=$!

maestro test .maestro \
  --format junit --output "$SAIDA/relatorio.xml" \
  --test-output-dir "$SAIDA/saida"
RESULTADO=$?

# Pede ao screenrecord do aparelho que finalize o arquivo e espera o processo terminar,
# senão o mp4 sai sem o índice e não abre.
adb shell pkill -INT screenrecord 2>/dev/null || true
for _ in $(seq 1 20); do
  adb shell pidof screenrecord > /dev/null 2>&1 || break
  sleep 1
done
wait "$GRAVACAO" 2>/dev/null || true

if ! adb pull /sdcard/e2e.mp4 "$SAIDA/e2e.mp4"; then
  # O resumo do PR avisa quando o vídeo falta (resumo-e2e.mjs).
  echo "::warning::O vídeo e2e.mp4 não foi gerado."
fi

# UC07 em 360 dp: 720 px a 320 dpi = 360 dp de largura, o menor celular comum (RNF20).
adb shell wm size 720x1440
adb shell wm density 320
maestro test .maestro/uc07 -e TELA=360dp \
  --format junit --output "$SAIDA/relatorio-360dp.xml" \
  --test-output-dir "$SAIDA/saida-360dp"
RESULTADO_360=$?
adb shell wm size reset
adb shell wm density reset

[ "$RESULTADO" -ne 0 ] && exit "$RESULTADO"
exit "$RESULTADO_360"
