/**
 * Tokens de cor semânticos da paleta Tesouraria Teal (RNF38).
 *
 * Harmonia por construção (espaço OKLCH, perceptualmente uniforme):
 * - Cores fortes (ação e estados): mesma luminosidade L ≈ 0,52 e croma 0,13–0,15 (limitado ao
 *   sRGB); só o matiz muda. Em relação ao teal da marca (223°): receita/sucesso em verde-água
 *   análogo (165°), erro em coral (32°) e alerta em mostarda (85°). Receita e despesa usam
 *   o par complementar do teal (ver `receita`/`despesa`).
 * - Fundos suaves: L = 0,97 e croma 0,02, no mesmo matiz da cor forte correspondente.
 * - Neutros: tingidos com o matiz azul da marca (243°–250°), em degraus de luminosidade.
 *
 * Cada token tem um papel; escolha pelo papel, não pela aparência. Contrastes medidos
 * sobre `fundo` (#FFFFFF), salvo quando indicado; todos atendem WCAG 2.2 AA.
 * - `primaria` é a cor de ação. Texto informativo usa `textoPrincipal/Secundario/Terciario`.
 * - `bordaControle` contorna campos e controles (≥ 3:1, WCAG 1.4.11); `bordaSutil` é decorativa.
 */
export const cores = {
  // Marca e ação (matiz 223°)
  primaria: '#007594', // 5,29:1; texto inverso sobre ela: 5,29:1
  primariaPressionada: '#005D77', // L 0,44; texto inverso sobre ela: 7,41:1
  primariaSuave: '#E7F8FF', // `primaria` sobre ela: 4,85:1
  primariaTom: '#C6F0FF', // seleção (indicador de aba); ícone `primaria` 4,36:1, texto `primariaPressionada` 6,11:1
  secundaria: '#072E48', // marinho da marca (L 0,29, matiz 243°)

  // Superfícies
  fundo: '#FFFFFF',
  superficie: '#F8FAFD', // L 0,985

  // Texto (neutros tingidos de azul)
  textoPrincipal: '#072E48', // 14,06:1
  textoSecundario: '#475768', // L 0,45; 7,09:1 sobre `superficie`
  textoTerciario: '#657383', // L 0,55; 4,85:1 (4,63:1 sobre `superficie`)
  textoInverso: '#FFFFFF',

  // Bordas
  bordaControle: '#657383', // 4,85:1
  bordaSutil: '#DFE5EC', // L 0,92, decorativa

  // Estados (L 0,52)
  sucesso: '#007D58', // 165°, verde-água análogo ao teal; 5,15:1 (4,77:1 sobre `sucessoSuave`)
  sucessoSuave: '#E9FAF2',
  alerta: '#876200', // 85°, mostarda (distinto do laranja de despesa); 5,56:1 (5,09:1 sobre `alertaSuave`)
  alertaSuave: '#FEF4DF',
  erro: '#B2422E', // 32°, coral quase complementar ao teal; 5,66:1 (5,14:1 sobre `erroSuave`); texto inverso sobre ela: 5,66:1
  erroSuave: '#FFF1EE',
  info: '#007594',
  infoSuave: '#E7F8FF', // `info` sobre ela: 4,85:1

  // Lançamentos: par complementar do teal da marca (224°) — receita no próprio teal, despesa no
  // laranja queimado do lado oposto do círculo (45°). Vermelho fica só para erro e exclusão.
  receita: '#007594', // 5,29:1; texto inverso sobre ela: 5,29:1
  receitaSuave: '#E7F8FF', // `receita` sobre ela: 4,85:1
  despesa: '#B2511E', // L 0,55; 5,14:1; texto inverso sobre ela: 5,14:1
  despesaSuave: '#FFF2EC', // `despesa` sobre ela: 4,69:1

  // Gráficos e progresso (componentes de UI, ≥ 3:1)
  graficoReceita: '#007594', // = receita; 5,29:1
  graficoDespesa: '#B2511E', // = despesa; 5,14:1
  trilha: '#C7D2DE', // L 0,86; `primaria` sobre ela: 3,45:1

  // Véu atrás de modais e folhas inferiores (marinho translúcido)
  veu: 'rgba(7,46,72,0.55)',

  // Sobre a superfície escura `secundaria` (cartão de saldo): L 0,80–0,88
  sobreEscuro: '#FFFFFF', // 14,06:1
  sobreEscuroSuave: '#B5DFF0', // 9,90:1; 7,15:1 sobre `sobreEscuroCartao`
  sobreEscuroCartao: 'rgba(255,255,255,0.08)', // resulta em ~#1B4560
  receitaSobreEscuro: '#92DFF2', // teal claro; 9,41:1; 6,80:1 sobre `sobreEscuroCartao`
  despesaSobreEscuro: '#FFB796', // laranja claro; 8,35:1; 6,03:1 sobre `sobreEscuroCartao`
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
 * Cores dos selos de conquista (UC13), derivadas dos estados. Ícone em `textoInverso` sobre `cor`: ≥ 5:1.
 */
export const paletaConquistas = {
  'no-verde': { cor: '#007D58', anel: '#C3F5DE' }, // mesmo verde de `sucesso`; anel L 0,93
  'primeira-meta': { cor: '#876200', anel: '#FCE8B8' }, // mesmo mostarda de `alerta`; anel L 0,93
};

/**
 * Identidade de cada tipo de lançamento: receita no teal da marca, despesa no laranja complementar.
 * Texto `forte` sobre `suave`: receita 4,85:1, despesa 4,69:1; texto inverso sobre `forte` ≥ 5:1.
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
