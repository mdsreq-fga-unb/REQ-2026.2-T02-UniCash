import { useCallback, useRef, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { Icone } from '@/components/ui/Icone';
import { useEntradaUnica } from '@/lib/movimento';
import { useContagem } from '@/lib/useContagem';
import { nomeMes, NOMES_MES } from '@/features/receitas/dates';
import { formatarBRL } from '@/features/receitas/money';
import { consultarResumoMensal, type TotaisDoMes } from '@/features/saldo/service';
import { FormularioSaldo } from '@/components/saldo/FormularioSaldo';
import { consultarAlertas, dispensarAlerta, type AlertaSaldo } from '@/features/saldo/alertas';
import { cores, raio } from '@/lib/theme';

type Resumo = Awaited<ReturnType<typeof consultarResumoMensal>>;

export function PainelSaldo({ inicio, receitas, despesas, compacto = false }: { inicio: string; compacto?: boolean } & TotaisDoMes) {
  const consultaAtual = useRef(0);
  const [resultado, setResultado] = useState<{ inicio: string; resumo: Resumo } | null>(null);
  const resumo = resultado?.inicio === inicio ? resultado.resumo : null;
  const [alertas, setAlertas] = useState<AlertaSaldo[]>([]);
  const [erroAlerta, setErroAlerta] = useState(false);
  const [editandoInicial, setEditandoInicial] = useState(false);
  const [erro, setErro] = useState(false);
  const { animar, entrada } = useEntradaUnica('saldo');

  const recarregar = useCallback(() => {
    const consulta = ++consultaAtual.current;
    setErro(false);
    setErroAlerta(false);
    consultarAlertas().then(
      (resultado) => { if (consulta === consultaAtual.current) setAlertas(resultado); },
      () => { if (consulta === consultaAtual.current) setErroAlerta(true); },
    );
    consultarResumoMensal(inicio, { receitas, despesas }).then(
      (resultado) => { if (consulta === consultaAtual.current) setResultado({ inicio, resumo: resultado }); },
      () => {
        if (consulta !== consultaAtual.current) return;
        setResultado(null);
        setErro(true);
      },
    );
  }, [inicio, receitas, despesas]);

  useFocusEffect(
    useCallback(() => {
      recarregar();
      return () => { consultaAtual.current += 1; };
    }, [recarregar]),
  );

  async function fecharAlerta(id: string) {
    try {
      await dispensarAlerta(id);
      setAlertas((atuais) => atuais.filter((alerta) => alerta.id !== id));
      setErroAlerta(false);
    } catch {
      setErroAlerta(true);
    }
  }

  function concluirFormulario() {
    setEditandoInicial(false);
    recarregar();
  }

  return (
    <View style={styles.painel}>
      {alertas.slice(0, 1).map((alerta) => (
        <View key={alerta.id} style={styles.cartao}>
          <Text style={styles.rotulo}>{nomeMes(Number(alerta.mes.slice(0, 4)), Number(alerta.mes.slice(5)))}</Text>
          {alertas.length > 1 && <Text style={styles.rotulo}>{alertas.length} avisos pendentes</Text>}
          <Text accessibilityRole="alert" style={styles.total}>
            {formatarBRL(alerta.anterior_centavos)} → {formatarBRL(alerta.saldo_centavos)}
          </Text>
          <Pressable accessibilityRole="button" onPress={() => void fecharAlerta(alerta.id)}>
            <Text style={styles.acao}>Dispensar aviso</Text>
          </Pressable>
        </View>
      ))}
      {erroAlerta && (
        <Pressable accessibilityRole="button" onPress={recarregar}>
          <Text style={styles.acao}>Atualizar avisos</Text>
        </Pressable>
      )}
      {resumo && (
        <Animated.View entering={compacto ? entrada(0) : undefined}
          style={[styles.cartao, compacto && styles.cartaoCompacto]}>
          <Text style={[styles.rotulo, compacto && styles.rotuloEscuro]}>
            {compacto ? `Saldo de ${NOMES_MES[Number(inicio.slice(5, 7)) - 1].toLowerCase()}` : 'Saldo do mês'}
          </Text>
          {compacto ? <ValorAnimado centavos={resumo.saldo} contar={animar} /> : (
            <Text style={styles.valor} testID="saldo">{formatarBRL(resumo.saldo)}</Text>
          )}
          {compacto ? (
            <View style={styles.indicadorCompacto}>
              <View style={[styles.marcador, { backgroundColor: resumo.indicador.cor }]} />
              <Text style={[styles.indicadorTexto, { color: resumo.indicador.cor }]}>
                {resumo.indicador.texto}
              </Text>
            </View>
          ) : (
            <Text style={[styles.indicador, { color: resumo.indicador.cor }]}>
              {resumo.indicador.texto}
            </Text>
          )}
          {compacto ? <Totais receitas={receitas} despesas={despesas} escuro /> : null}
          <Text style={[styles.rotulo, compacto && styles.rotuloEscuro]}>
            Saldo {compacto ? 'do mês anterior' : 'anterior'} {resumo.saldoAnterior === null ? '· sem dados' : `· ${formatarBRL(resumo.saldoAnterior)}`}
          </Text>
        </Animated.View>
      )}
      {erro && (
        <View style={styles.cartao}>
          <Text accessibilityRole="alert" style={styles.rotulo}>Não foi possível calcular o saldo.</Text>
          <Pressable accessibilityRole="button" accessibilityLabel="Tentar calcular o saldo novamente" onPress={recarregar}>
            <Text style={styles.acao}>Tentar novamente</Text>
          </Pressable>
        </View>
      )}
      {!resumo && !erro && <ActivityIndicator accessibilityLabel="Calculando saldo" color={cores.primaria} />}
      {compacto && !resumo ? <Totais receitas={receitas} despesas={despesas} /> : null}
      {resumo && (editandoInicial ? (
        <FormularioSaldo inicio={inicio}
          valorInicial={resumo.inicial?.mes === inicio.slice(0, 7) ? resumo.inicial.centavos : undefined}
          aoSalvar={concluirFormulario} aoCancelar={() => setEditandoInicial(false)} />
      ) : (
        <Pressable accessibilityRole="button" onPress={() => setEditandoInicial(true)}>
          <Text style={compacto ? styles.acaoCompacta : styles.acao}>
            {resumo.inicial ? 'Alterar saldo inicial' : 'Informar saldo inicial'}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

/** Saldo em destaque: o número conta até o valor; o leitor de tela recebe o valor final. */
function ValorAnimado({ centavos, contar }: { centavos: number; contar: boolean }) {
  const exibido = useContagem(centavos, contar);
  return (
    <Text
      style={[styles.valor, styles.valorEscuro, centavos < 0 && { color: cores.despesaSobreEscuro }]}
      accessibilityLabel={formatarBRL(centavos)}
      testID="saldo"
    >
      {formatarBRL(exibido)}
    </Text>
  );
}

function Totais({ receitas, despesas, escuro = false }: TotaisDoMes & { escuro?: boolean }) {
  const corReceita = escuro ? cores.receitaSobreEscuro : cores.receita;
  const corDespesa = escuro ? cores.despesaSobreEscuro : cores.despesa;
  return (
    <View style={styles.totais}>
      <View style={[styles.totalCartao, escuro && styles.totalCartaoEscuro]}>
        <View style={styles.totalRotulo}>
          <Icone nome="receita" tamanho={14} cor={corReceita} />
          <Text style={[styles.rotulo, escuro && styles.rotuloEscuro]}>Receitas</Text>
        </View>
        <Text style={[styles.total, { color: corReceita }]} testID="total-receitas">{formatarBRL(receitas)}</Text>
      </View>
      <View style={[styles.totalCartao, escuro && styles.totalCartaoEscuro]}>
        <View style={styles.totalRotulo}>
          <Icone nome="despesa" tamanho={14} cor={corDespesa} />
          <Text style={[styles.rotulo, escuro && styles.rotuloEscuro]}>Despesas</Text>
        </View>
        <Text style={[styles.total, { color: corDespesa }]} testID="total-despesas">{formatarBRL(despesas)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  acaoCompacta: { color: cores.primaria, fontSize: 13, fontWeight: '600' },
  painel: { gap: 12, marginBottom: 12 },
  acao: { color: cores.primaria, fontSize: 18, fontWeight: '600' },
  cartao: { backgroundColor: cores.superficie, borderColor: cores.bordaSutil, borderWidth: 1, borderRadius: raio.cartao, padding: 16, gap: 10 },
  cartaoCompacto: {
    backgroundColor: cores.secundaria, borderColor: cores.secundaria, borderRadius: 20, padding: 20, gap: 8,
    shadowColor: cores.secundaria, shadowOpacity: 0.18, shadowRadius: 16, shadowOffset: { width: 0, height: 8 }, elevation: 6,
  },
  rotuloEscuro: { color: cores.sobreEscuroSuave },
  valorEscuro: { color: cores.sobreEscuro, fontSize: 36, lineHeight: 42, fontVariant: ['tabular-nums'] },
  totalCartaoEscuro: { backgroundColor: cores.sobreEscuroCartao, borderRadius: 12, padding: 12 },
  indicadorCompacto: {
    alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 6,
    paddingHorizontal: 10, paddingVertical: 4, borderRadius: raio.pilula, backgroundColor: cores.fundo,
  },
  indicadorTexto: { fontSize: 12, fontWeight: '600', flexShrink: 1 },
  marcador: { width: 8, height: 8, borderRadius: 4 },
  totalRotulo: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  totais: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 6 },
  totalCartao: { flexGrow: 1, flexBasis: 120, padding: 10, borderRadius: 8, backgroundColor: cores.superficie },
  valor: { color: cores.textoPrincipal, fontSize: 32, fontWeight: '700' },
  indicador: { fontSize: 15, fontWeight: '600' },
  total: { color: cores.textoPrincipal, fontSize: 17, fontWeight: '600' },
  rotulo: { color: cores.textoSecundario, fontSize: 13 },
});
