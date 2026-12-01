/**
 * Tokens de cor semânticos — paleta "teal sóbrio" (evolução da Tesouraria Teal, RNF38).
 *
 * Regra: uma única cor de marca (teal), usada só onde há ação principal ou estado ativo;
 * a estrutura (textos, cartão de saldo, chips, superfícies) é grafite neutro. Receita e despesa
 * são as únicas outras cores, em tons fechados que não competem com o teal. Vermelho só em erro.
 *
 * Contrastes medidos sobre `fundo` (#FFFFFF), salvo indicação; todos atendem WCAG 2.2 AA.
 * - `primaria` é a cor de ação. Texto informativo usa `textoPrincipal/Secundario/Terciario`.
 * - `bordaControle` contorna campos e controles (≥ 3:1); `bordaSutil` é decorativa.
 */
export const cores = {
  // Marca e ação (teal só aqui)
  primaria: '#0F6E7A', // 5,95:1; texto inverso sobre ela: 5,95:1
  primariaPressionada: '#0A4C55', // 8,28:1 sobre `primariaSuave`
  primariaSuave: '#E4F0F1', // botão secundário tonal; `primaria` sobre ela: 5,11:1
  primariaTom: '#E4F0F1', // indicador da aba ativa (decorativo; o ícone ativo é `primaria`)
  secundaria: '#1E2326', // grafite: cartão de saldo e superfícies escuras

  // Superfícies
  fundo: '#FFFFFF',
  superficie: '#F6F7F8',
  neutroSuave: '#EEF0F1', // chips e atalhos neutros; `textoPrincipal` sobre ela: 13,88:1

  // Texto (grafite)
  textoPrincipal: '#1E2326', // 15,87:1
  textoSecundario: '#5A6268', // 5,79:1 sobre `superficie`
  textoTerciario: '#697177', // 4,97:1 (4,63:1 sobre `superficie`): placeholder e metadados
  textoInverso: '#FFFFFF',

  // Bordas
  bordaControle: '#697177', // 4,97:1
  bordaSutil: '#E3E6E8', // decorativa

  // Estados
  sucesso: '#0F766E', // 5,47:1 (4,84:1 sobre `sucessoSuave`)
  sucessoSuave: '#E6F4F2',
  alerta: '#876200', // mostarda; 5,56:1 (5,09:1 sobre `alertaSuave`)
  alertaSuave: '#FEF4DF',
  erro: '#B42318', // vermelho só para erro e exclusão; 6,57:1 (5,92:1 sobre `erroSuave`)
  erroSuave: '#FEF0EE',
  info: '#0F6E7A',
  infoSuave: '#E4F0F1', // `info` sobre ela: 5,11:1

  // Lançamentos: tons fechados que convivem com o teal da marca
  receita: '#0F766E', // verde-petróleo; 5,47:1 (4,84:1 sobre `receitaSuave`)
  receitaSuave: '#E6F4F2',
  despesa: '#B4472E', // terracota; 5,41:1 (4,74:1 sobre `despesaSuave`)
  despesaSuave: '#FBEDE9',

  // Gráficos e progresso (componentes de UI, ≥ 3:1)
  graficoReceita: '#0F766E', // = receita
  graficoDespesa: '#B4472E', // = despesa
  trilha: '#D3D8DB', // `primaria` sobre ela: 4,14:1; `receita`: 3,81:1

  // Véu atrás de modais e folhas inferiores (grafite translúcido)
  veu: 'rgba(30,35,38,0.55)',

  // Sobre a superfície escura `secundaria` (cartão de saldo, grafite)
  sobreEscuro: '#FFFFFF', // 15,87:1
  sobreEscuroSuave: '#C8CDD0', // 9,90:1; 7,97:1 sobre `sobreEscuroCartao`
  sobreEscuroCartao: 'rgba(255,255,255,0.08)', // resulta em ~#2E3336
  receitaSobreEscuro: '#7FD8CC', // 9,52:1; 7,67:1 sobre `sobreEscuroCartao`
  despesaSobreEscuro: '#FFAE96', // 8,87:1; 7,15:1 sobre `sobreEscuroCartao`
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
  'no-verde': { cor: '#0F766E', anel: '#C9EDE8' }, // mesmo verde-petróleo de `sucesso`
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
