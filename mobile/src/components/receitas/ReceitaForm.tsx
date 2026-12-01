import { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { IconePrototipo } from '@/components/IconePrototipo';
import { cores, identidadeLancamento, raio } from '@/lib/theme';
import { Icone } from '@/components/ui/Icone';
import { Campo } from './Campo';
import { CampoData } from './CampoData';
import { CampoDinheiro } from './CampoDinheiro';
import { Segmentado } from './Segmentado';
import { hojeISO, formatarBR } from '@/features/receitas/dates';
import { validarFormulario, type ErrosForm } from '@/features/receitas/validation';
import type { FormValores, ReceitaInput, UnidadeRecorrencia } from '@/features/receitas/types';

export const FORM_VAZIO: FormValores = {
  valor: '',
  data: '',
  titulo: '',
  descricao: '',
  recorrente: false,
  intervalo: '1',
  unidade: 'mes',
  termino: '',
};

interface Props {
  titulo: string;
  textoSalvar: string;
  inicial?: FormValores;
  emSerie?: boolean;
  salvando: boolean;
  erroGeral?: string | null;
  onSalvar: (dados: ReceitaInput) => void;
  onCancelar: () => void;
  textoCancelar?: string;
  /** Se informado, o rodapé mostra "Excluir lançamento" no lugar de "Cancelar" (tela de edição). */
  onExcluir?: () => void;
  /** Se informado (cadastro novo), tocar em "Despesa" abre o formulário de despesa. Na edição fica inerte. */
  onTrocarTipo?: () => void;
}

const UNIDADES: { valor: UnidadeRecorrencia; rotulo: string; um: string; varios: string }[] = [
  { valor: 'dia', rotulo: 'Dias', um: 'dia', varios: 'dias' },
  { valor: 'mes', rotulo: 'Meses', um: 'mês', varios: 'meses' },
  { valor: 'ano', rotulo: 'Anos', um: 'ano', varios: 'anos' },
];

function resumoRepeticao(v: FormValores): string {
  if (!v.recorrente) return 'Não se repete';
  const n = Number(v.intervalo) || 0;
  const u = UNIDADES.find((x) => x.valor === v.unidade)!;
  const base = `A cada ${v.intervalo || '?'} ${n === 1 ? u.um : u.varios}`;
  return v.termino ? `${base} · até ${v.termino}` : base;
}

/** Formulário único para registrar e editar (A e C), conforme os protótipos F4 e F5. */
export function ReceitaForm({
  titulo, textoSalvar, inicial, emSerie, salvando, erroGeral, onSalvar, onCancelar, textoCancelar = 'Cancelar', onExcluir, onTrocarTipo,
}: Props) {
  const identidade = identidadeLancamento.receita;
  const [v, setV] = useState<FormValores>(inicial ?? FORM_VAZIO);
  const [erros, setErros] = useState<ErrosForm>({});
  const [repeticaoAberta, setRepeticaoAberta] = useState(false);
  const set = <K extends keyof FormValores>(k: K, valor: FormValores[K]) => setV((p) => ({ ...p, [k]: valor }));

  function salvar() {
    const { erros: e, dados } = validarFormulario(v, { permitirRecorrencia: true });
    setErros(e);
    if (dados) onSalvar(dados); // EX01: sem dados nada é gravado; o formulário permanece preenchido
  }

  const erroRepeticao = erros.intervalo ?? erros.termino;

  return (
    <View style={estilos.tela}>
      {/* Faixa na cor do tipo: deixa claro, à primeira vista, se é despesa ou receita. */}
      <View style={[estilos.cabecalho, estilos.faixa, { backgroundColor: identidade.suave }]}>
        <Pressable onPress={onCancelar} accessibilityLabel="Voltar" style={estilos.voltar}>
          <IconePrototipo nome="voltar" tamanho={14} />
        </Pressable>
        <View style={[estilos.seloTipo, { backgroundColor: identidade.forte }]}>
          <Icone nome="receita" tamanho={18} cor={cores.textoInverso} ativo />
        </View>
        <Text accessibilityRole="header" style={[estilos.titulo, { color: identidade.forte }]}>{titulo}</Text>
      </View>

      <ScrollView contentContainerStyle={estilos.conteudo} keyboardShouldPersistTaps="handled">
        <View style={{ marginBottom: 16 }}>
          <Segmentado
            variante="compacto"
            valor="receita"
            coresAtivas={{ despesa: identidadeLancamento.despesa.forte, receita: identidadeLancamento.receita.forte }}
            opcoes={[
              { valor: 'despesa', rotulo: 'Despesa', inerte: !onTrocarTipo },
              { valor: 'receita', rotulo: 'Receita' },
            ]}
            onChange={(tipo) => {
              if (tipo === 'despesa') onTrocarTipo?.();
            }}
          />
        </View>

        {/* Valor primeiro: é o dado que a pessoa tem em mente ao registrar. */}
        <CampoDinheiro
          compacto
          rotulo="Valor"
          prefixo="R$"
          atalhos={[50, 100, 500]}
          value={v.valor}
          onChangeText={(t) => set('valor', t)}
          erro={erros.valor}
        />
        <Campo
          compacto
          rotulo="Título"
          value={v.titulo}
          onChangeText={(t) => set('titulo', t)}
          placeholder="Freela de design"
          erro={erros.titulo}
        />
        <CampoData
          compacto
          rotulo="Data"
          value={v.data}
          onChangeText={(t) => set('data', t)}
          erro={erros.data}
          abaixo={
            <Pressable onPress={() => set('data', formatarBR(hojeISO()))} accessibilityRole="button" style={estilos.hojeBotao}>
              <Text style={estilos.hoje}>Hoje</Text>
            </Pressable>
          }
        />
        <Campo
          compacto
          rotulo="Descrição (opcional)"
          value={v.descricao}
          onChangeText={(t) => set('descricao', t)}
          placeholder="Logo para a empresa júnior"
          multiline
          erro={erros.descricao}
        />

        <View style={estilos.bloco}>
          <Text style={estilos.rotulo}>Repetição (opcional)</Text>
          <Pressable
            onPress={() => setRepeticaoAberta(true)}
            style={[estilos.seletor, erroRepeticao ? estilos.seletorErro : null]}
            accessibilityRole="button"
            accessibilityLabel="Repetição"
          >
            <Text style={estilos.seletorTexto}>{resumoRepeticao(v)}</Text>
            <IconePrototipo nome="expandir" tamanho={10} />
          </Pressable>
          {erroRepeticao ? (
            <Text style={estilos.erro} accessibilityRole="alert">
              {erroRepeticao}
            </Text>
          ) : (
            <Text style={estilos.dica}>Opcional · Dias, meses ou anos</Text>
          )}
          {emSerie ? (
            <Text style={estilos.dica}>
              Receita de uma série: mudanças na repetição valem em “Esta e as próximas” ou “Todas”.
            </Text>
          ) : null}
        </View>

        <Text style={estilos.dica}>Salvo primeiro no dispositivo: funciona sem internet.</Text>
        {erroGeral ? (
          <Text style={estilos.erroGeral} accessibilityRole="alert">
            {erroGeral}
          </Text>
        ) : null}
      </ScrollView>

      <View style={estilos.rodape}>
        <Pressable
          onPress={salvar}
          disabled={salvando}
          style={[estilos.salvar,
            { backgroundColor: identidade.forte }, salvando && { opacity: 0.6 }]}
          accessibilityRole="button"
        >
          {salvando ? <ActivityIndicator color={cores.textoInverso} /> : <Text style={estilos.salvarTexto}>{textoSalvar}</Text>}
        </Pressable>
        {onExcluir ? (
          <Pressable onPress={onExcluir} disabled={salvando} style={estilos.secundario} accessibilityRole="button">
            <Text style={estilos.secundarioTexto}>🗑  Excluir lançamento</Text>
          </Pressable>
        ) : (
          <Pressable onPress={onCancelar} disabled={salvando} style={estilos.secundario} accessibilityRole="button">
            <Text style={estilos.secundarioTexto}>{textoCancelar}</Text>
          </Pressable>
        )}
      </View>

      <Modal testID="modal-repeticao" visible={repeticaoAberta} transparent animationType="slide" onRequestClose={() => setRepeticaoAberta(false)}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={estilos.modalFundo}
        >
          <View style={estilos.modalCartao}>
            <Text style={estilos.modalTitulo}>Repetição</Text>
            <Segmentado
              valor={v.recorrente ? 'sim' : 'nao'}
              onChange={(x) => set('recorrente', x === 'sim')}
              opcoes={[
                { valor: 'nao', rotulo: 'Não se repete' },
                { valor: 'sim', rotulo: 'Repete' },
              ]}
            />
            {v.recorrente ? (
              <View style={{ marginTop: 16 }}>
                <Campo
                  compacto
                  rotulo="Repetir a cada"
                  value={v.intervalo}
                  onChangeText={(t) => set('intervalo', t.replace(/\D/g, ''))}
                  keyboardType="number-pad"
                  erro={erros.intervalo}
                />
                <View style={{ marginBottom: 14 }}>
                  <Segmentado
                    valor={v.unidade}
                    onChange={(u) => set('unidade', u)}
                    opcoes={UNIDADES.map((u) => ({ valor: u.valor, rotulo: u.rotulo }))}
                  />
                </View>
                <CampoData
                  compacto
                  rotulo="Data de término (opcional)"
                  onLimpar={() => set('termino', '')}
                  value={v.termino}
                  onChangeText={(t) => set('termino', t)}
                  erro={erros.termino}
                />
              </View>
            ) : null}
            <Pressable onPress={() => setRepeticaoAberta(false)} style={estilos.salvar} accessibilityRole="button">
              <Text style={estilos.salvarTexto}>Concluir</Text>
            </Pressable>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
  cabecalho: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, minHeight: 48, gap: 8 },
  faixa: { paddingVertical: 12, borderBottomLeftRadius: 20, borderBottomRightRadius: 20, marginBottom: 8 },
  seloTipo: { width: 36, height: 36, borderRadius: raio.pilula, alignItems: 'center', justifyContent: 'center' },
  voltar: { width: 28, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  titulo: { fontSize: 18, fontWeight: '700', color: cores.textoPrincipal },
  conteudo: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 24 },
  hojeBotao: { alignSelf: 'flex-start', paddingTop: 6 },
  hoje: { color: cores.primaria, fontSize: 12, fontWeight: '600' },
  bloco: { marginBottom: 14 },
  rotulo: { fontSize: 13, fontWeight: '600', color: cores.textoPrincipal, marginBottom: 6 },
  seletor: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: cores.bordaControle,
    borderRadius: raio.campo,
    paddingHorizontal: 14,
    paddingVertical: 13,
    backgroundColor: cores.fundo,
  },
  seletorErro: { borderColor: cores.erro },
  seletorTexto: { fontSize: 15, color: cores.textoPrincipal },
  dica: { fontSize: 12, color: cores.textoSecundario, marginTop: 6 },
  erro: { color: cores.erro, fontSize: 12, marginTop: 4 },
  erroGeral: { color: cores.erro, fontSize: 14, fontWeight: '600', marginTop: 12 },
  rodape: { paddingHorizontal: 16, paddingTop: 10, borderTopWidth: 1, borderTopColor: cores.bordaSutil },
  salvar: { backgroundColor: cores.primaria, borderRadius: raio.botao, paddingVertical: 14, alignItems: 'center', marginTop: 4 },
  salvarTexto: { color: cores.textoInverso, fontWeight: '700', fontSize: 15 },
  secundario: { alignItems: 'center', paddingVertical: 14 },
  secundarioTexto: { color: cores.primaria, fontWeight: '600', fontSize: 14 },
  modalFundo: { flex: 1, backgroundColor: cores.veu, justifyContent: 'flex-end' },
  modalCartao: { backgroundColor: cores.fundo, borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 20, paddingBottom: 28 },
  modalTitulo: { fontSize: 18, fontWeight: '700', color: cores.textoPrincipal, marginBottom: 14 },
});
