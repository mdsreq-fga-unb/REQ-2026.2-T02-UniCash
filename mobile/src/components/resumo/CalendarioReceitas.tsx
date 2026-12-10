import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { adicionarDias, formatarBR, primeiroDiaDoMes } from '@/features/receitas/dates';
import { formatarBRL } from '@/features/receitas/money';
import { rotuloDia } from '@/features/resumo/format';
import type { ResumoMensal } from '@/features/resumo/service';
import { cores, raio } from '@/lib/theme';

const diasDaSemana = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

export function CalendarioReceitas({
  ano,
  mes,
  receitasPorDia,
}: Pick<ResumoMensal, 'ano' | 'mes' | 'receitasPorDia'>) {
  const [selecionado, selecionar] = useState<string | null>(null);
  const inicio = primeiroDiaDoMes(ano, mes);
  const primeiroDiaDaSemana = new Date(Date.UTC(ano, mes - 1, 1)).getUTCDay();
  const quantidadeDeDias = new Date(Date.UTC(ano, mes, 0)).getUTCDate();
  const quantidadeDeSemanas = Math.ceil((primeiroDiaDaSemana + quantidadeDeDias) / diasDaSemana.length);
  const totaisPorDia = new Map(receitasPorDia.map(({ data, totalCentavos }) => [data, totalCentavos]));
  const totalSelecionado = selecionado ? totaisPorDia.get(selecionado) : undefined;

  return (
    <View style={estilos.secao} testID="calendario-receitas">
      <Text accessibilityRole="header" style={estilos.titulo}>Receitas por dia</Text>

      <View style={estilos.semana} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        {diasDaSemana.map((dia) => <Text key={dia} style={estilos.diaDaSemana}>{dia}</Text>)}
      </View>

      {Array.from({ length: quantidadeDeSemanas }, (_, semana) => (
        <View key={semana} style={estilos.semana}>
          {diasDaSemana.map((_, coluna) => {
            const indice = semana * diasDaSemana.length + coluna - primeiroDiaDaSemana;
            if (indice < 0 || indice >= quantidadeDeDias) {
              return <View key={coluna} style={estilos.celula} />;
            }

            const data = adicionarDias(inicio, indice);
            const total = totaisPorDia.get(data);
            const temReceita = total !== undefined;
            const ativo = data === selecionado;

            return (
              <View key={coluna} style={estilos.celula}>
                <Pressable
                  testID={`dia-${data}`}
                  accessibilityRole="button"
                  accessibilityLabel={`${formatarBR(data)}, ${temReceita ? formatarBRL(total) + ' em receitas' : 'sem receitas'}`}
                  accessibilityState={{ selected: ativo }}
                  onPress={() => selecionar(data)}
                  style={[estilos.dia, ativo && estilos.diaSelecionado]}
                >
                  <Text style={[estilos.numero, temReceita && estilos.numeroComReceita]}>{indice + 1}</Text>
                  <View style={[estilos.marcador, temReceita && estilos.marcadorComReceita]} />
                </Pressable>
              </View>
            );
          })}
        </View>
      ))}

      <View accessibilityLiveRegion="polite" style={estilos.detalhe}>
        {selecionado ? (
          <>
            <Text style={estilos.texto}>{rotuloDia(selecionado)}</Text>
            <Text style={totalSelecionado === undefined ? estilos.texto : estilos.valor}>
              {totalSelecionado === undefined ? 'Nenhuma receita neste dia.' : `+ ${formatarBRL(totalSelecionado)}`}
            </Text>
          </>
        ) : (
          <Text style={estilos.texto}>
            {receitasPorDia.length ? 'Toque em um dia para ver o total.' : 'Nenhuma receita neste mês.'}
          </Text>
        )}
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  secao: { borderWidth: 1, borderColor: cores.bordaSutil, borderRadius: raio.cartao, padding: 14, marginBottom: 12, gap: 8 },
  titulo: { fontSize: 15, fontWeight: '700', color: cores.textoPrincipal },
  semana: { flexDirection: 'row' },
  diaDaSemana: { flex: 1, textAlign: 'center', fontSize: 12, color: cores.textoSecundario },
  celula: { flex: 1 },
  dia: {
    minHeight: 44, justifyContent: 'center', alignItems: 'center', gap: 2,
    borderWidth: 1, borderColor: 'transparent', borderRadius: raio.botao,
  },
  diaSelecionado: { backgroundColor: cores.superficie, borderColor: cores.primaria },
  numero: { color: cores.textoPrincipal, fontSize: 14 },
  numeroComReceita: { color: cores.receita, fontWeight: '700' },
  marcador: { width: 5, height: 5, borderRadius: raio.pilula },
  marcadorComReceita: { backgroundColor: cores.receita },
  detalhe: {
    flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'space-between',
    borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: cores.bordaSutil, paddingTop: 8,
  },
  texto: { fontSize: 13, color: cores.textoSecundario },
  valor: { fontSize: 14, color: cores.receita, fontWeight: '700' },
});
