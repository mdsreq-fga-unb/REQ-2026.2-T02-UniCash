/**
 * Tokens de cor semânticos da paleta Tesouraria Teal (RNF38).
 *
 * As cores são as mesmas da versão 1.0 (teal #0E7490, marinho #082F49, azul-claro #BAE6FD,
 * verde #1C873D e vermelho #CC2921). Os tokens só dão um papel a cada uma: ação, texto,
 * superfície, borda e estado. Contrastes medidos sobre `fundo` (#FFFFFF); todos atendem WCAG AA.
 */
export const cores = {
  // Marca e ação
  primaria: '#0E7490', // teal; 5,36:1
  primariaPressionada: '#082F49', // marinho
  primariaSuave: '#E0F2FE', // botão secundário tonal; `primaria` sobre ela: 4,67:1
  primariaTom: '#BAE6FD', // indicador da aba ativa (decorativo)
  secundaria: '#082F49', // marinho: cartão de saldo e superfícies escuras

  // Superfícies
  fundo: '#FFFFFF',
  superficie: '#F0FDFF',
  neutroSuave: '#E0F2FE', // chips e atalhos neutros

  // Texto
  textoPrincipal: '#082F49', // marinho; 13,88:1
  textoSecundario: '#475569', // 7,58:1 (7,29:1 sobre `superficie`)
  textoTerciario: '#64748B', // 4,76:1: placeholder e metadados
  textoInverso: '#FFFFFF',

  // Bordas
  bordaControle: '#64748B', // 4,76:1 (WCAG 1.4.11)
  bordaSutil: '#BAE6FD', // decorativa

  // Estados
  sucesso: '#1C873D', // 4,58:1 (4,51:1 sobre `sucessoSuave`)
  sucessoSuave: '#FBFEFC',
  alerta: '#9A3412', // 7,31:1 (6,88:1 sobre `alertaSuave`)
  alertaSuave: '#FFF7ED',
  erro: '#CC2921', // 5,38:1
  erroSuave: '#FEF2F2',
  info: '#0E7490',
  infoSuave: '#E0F2FE',

  // Lançamentos
  receita: '#1C873D', // verde
  receitaSuave: '#FBFEFC',
  despesa: '#CC2921', // vermelho
  despesaSuave: '#FEF2F2',

  // Gráficos e progresso
  graficoReceita: '#22C55E',
  graficoDespesa: '#082F49',
  trilha: '#BAE6FD',

  // Véu atrás de modais e folhas inferiores (marinho translúcido)
  veu: 'rgba(8,47,73,0.55)',

  // Sobre a superfície escura `secundaria` (marinho)
  sobreEscuro: '#FFFFFF', // 13,88:1
  sobreEscuroSuave: '#BAE6FD', // 10,46:1
  sobreEscuroCartao: 'rgba(255,255,255,0.08)',
  receitaSobreEscuro: '#86EFAC', // 9,88:1
  despesaSobreEscuro: '#FCA5A5', // 7,31:1
};

/**
 * Escala ordinal de consumo do limite e do saldo (do mais folgado ao mais crítico).
 * Mesma luminosidade (L 0,45) e croma (0,11): só o matiz avança do verde ao vermelho.
 * Usada como texto e marcador sobre `fundo`; todas ≥ 7:1.
 */
export const escalaConsumo = {
  baixo: '#006746', // 165°; 6,93:1
  atencao: '#744D00', // 80°; 7,49:1
  proximo: '#853F13', // 48°; 7,73:1
  acima: '#883A2C', // 32°; 7,81:1
  semReferencia: '#222222', // sem receitas no mês
};

/**
 * Paleta categórica dos gráficos de gastos: mesma luminosidade (L 0,52) e croma alvo, com
 * matizes espaçados no círculo. Ícone em `textoInverso` sobre cada cor ≥ 5:1.
 */
export const paletaCategorias = {
  padrao: {
    casa: '#A34D16', // 48°
    alimentacao: '#1D7D3E', // 150°
    mobilidade: '#3967B3', // 260°
    estudos: '#7B52A4', // 305°
    saude: '#A54358', // 10°
    lazer: '#9B467A', // 345°
    reserva_financeira: '#8C5F00', // 80°
  },
  // Categorias próprias: L 0,48, matizes intercalados aos das padrão.
  proprias: ['#006D6D', '#666005', '#535695', '#516720', '#7A487C', '#06658E'],
  semCategoria: '#657383',
  outras: '#322D29',
};

/**
 * Fita de cada marco de conquista (UC13): identifica o tipo de selo; o metal indica o nível.
 */
export const paletaConquistas = {
  'no-verde': { fita: '#1C873D' }, // verde de `sucesso`
  'primeira-meta': { fita: '#082F49' }, // marinho da estrutura
};

/**
 * Metais das medalhas. `tinta` é o ícone e o rótulo: sobre `base` ≥ 5:1, sobre `brilho` ≥ 9:1.
 * `aro` contorna a medalha (≥ 3:1 sobre `fundo`).
 */
export const paletaMedalhas = {
  bronze: { base: '#D08A50', aro: '#8C5428', brilho: '#F0BF94', tinta: '#3D1F08' }, // 5,32:1 · aro 6,15:1
  prata: { base: '#C5CDD3', aro: '#7A858E', brilho: '#F1F4F6', tinta: '#252C32' }, // 8,79:1 · aro 3,77:1
  ouro: { base: '#E8B83C', aro: '#9C700C', brilho: '#FBE39A', tinta: '#3E2A00' }, // 7,39:1 · aro 4,43:1
};

/**
 * Identidade de cada tipo de lançamento: receita em verde e despesa em vermelho, como na versão 1.0.
 */
export const identidadeLancamento = {
  despesa: { forte: cores.despesa, suave: cores.despesaSuave },
  receita: { forte: cores.receita, suave: cores.receitaSuave },
};

export const raio = { campo: 10, botao: 10, cartao: 12, pilula: 999 };

/**
 * Medidas únicas de botão: todos os botões de ação têm a mesma altura (48 pt), raio e peso.
 * A borda existe em todos (transparente nos preenchidos), para que preenchido e contorno
 * fiquem exatamente do mesmo tamanho lado a lado.
 */
export const botao = {
  medidas: {
    minHeight: 48,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: 'transparent',
    paddingHorizontal: 20,
    paddingVertical: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  texto: { fontSize: 15, fontWeight: '600' },
} as const;
