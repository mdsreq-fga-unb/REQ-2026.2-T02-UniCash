/**
 * Tokens de cor semânticos da paleta Tesouraria Teal (RNF38).
 *
 * Cada token tem um papel; escolha pelo papel, não pela aparência. Contrastes medidos
 * sobre `fundo` (#FFFFFF), salvo quando indicado; todos atendem WCAG 2.2 AA.
 *
 * - `primaria` é a cor de ação (botões, links, aba ativa, foco). Não use em texto
 *   informativo: para isso existem `textoPrincipal`, `textoSecundario` e `textoTerciario`.
 * - `bordaControle` contorna campos e controles (≥ 3:1, WCAG 1.4.11);
 *   `bordaSutil` é só para divisórias e cartões decorativos.
 */
export const cores = {
  // Marca e ação
  primaria: '#0E7490', // 5,36:1; texto inverso sobre ela: 5,36:1
  primariaPressionada: '#155E75', // texto inverso sobre ela: 7,27:1
  primariaSuave: '#ECFEFF', // fundo tonal; `primaria` sobre ela: 5,15:1
  primariaTom: '#CFFAFE', // destaque de seleção (indicador de aba, chip ativo); `primaria` sobre ela: 4,79:1
  secundaria: '#082F49', // marinho da marca para superfícies escuras

  // Superfícies
  fundo: '#FFFFFF',
  superficie: '#F8FAFC',

  // Texto
  textoPrincipal: '#082F49', // 13,88:1
  textoSecundario: '#475569', // 7,58:1 (7,24:1 sobre `superficie`)
  textoTerciario: '#64748B', // 4,76:1 (4,55:1 sobre `superficie`): placeholder e metadados
  textoInverso: '#FFFFFF',

  // Bordas
  bordaControle: '#64748B', // 4,76:1
  bordaSutil: '#E2E8F0', // decorativa

  // Estados
  sucesso: '#15803D', // 5,02:1 (4,79:1 sobre `sucessoSuave`)
  sucessoSuave: '#F0FDF4',
  alerta: '#B45309', // 5,02:1 (4,84:1 sobre `alertaSuave`)
  alertaSuave: '#FFFBEB',
  erro: '#B91C1C', // 6,47:1 (5,91:1 sobre `erroSuave`); texto inverso sobre ela: 6,47:1
  erroSuave: '#FEF2F2',
  info: '#0E7490',
  infoSuave: '#F0F9FF', // `info` sobre ela: 5,03:1

  // Gráficos e progresso (componentes de UI, ≥ 3:1)
  graficoReceita: '#15803D', // 5,02:1
  graficoDespesa: '#082F49', // 13,88:1
  trilha: '#CBD5E1', // fundo de barras e indicadores inativos; `primaria` sobre ela: 3,61:1

  // Véu atrás de modais e folhas inferiores (marinho translúcido)
  veu: 'rgba(8,47,73,0.55)',

  // Sobre a superfície escura `secundaria` (cartão de saldo)
  sobreEscuro: '#FFFFFF', // 13,88:1
  sobreEscuroSuave: '#BAE6FD', // 10,46:1; 7,66:1 sobre `sobreEscuroCartao`
  sobreEscuroCartao: 'rgba(255,255,255,0.08)', // resulta em ~#1B4560
  receitaSobreEscuro: '#86EFAC', // 9,88:1; 7,24:1 sobre `sobreEscuroCartao`
  despesaSobreEscuro: '#FCA5A5', // 7,31:1; 5,35:1 sobre `sobreEscuroCartao`
};

/**
 * Escala ordinal de consumo do limite e do saldo (do mais folgado ao mais crítico).
 * Usada como cor de texto e marcador sobre `fundo`; todas ≥ 6,4:1.
 */
export const escalaConsumo = {
  baixo: '#166534', // 7,13:1
  atencao: '#854D0E', // 6,85:1
  proximo: '#9A3412', // 7,31:1
  acima: '#B91C1C', // 6,47:1
  semReferencia: '#171717', // sem receitas no mês
};

/**
 * Paleta categórica dos gráficos de gastos. Ícone em `textoInverso` sobre cada cor ≥ 4,5:1.
 */
export const paletaCategorias = {
  padrao: {
    casa: '#C2410C',
    alimentacao: '#15803D',
    mobilidade: '#2563EB',
    estudos: '#7E22CE',
    saude: '#BE123C',
    lazer: '#DB2777',
    reserva_financeira: '#A16207',
  },
  proprias: ['#047A84', '#78350F', '#4338CA', '#3F6212', '#86198F', '#0369A1'],
  semCategoria: '#64748B',
  outras: '#292524',
};

/**
 * Cores dos selos de conquista (UC13). Ícone em `textoInverso` sobre `cor`: ≥ 5:1.
 */
export const paletaConquistas = {
  'no-verde': { cor: '#15803D', anel: '#DCFCE7' },
  'primeira-meta': { cor: '#B45309', anel: '#FEF3C7' },
};

/**
 * Identidade de cada tipo de lançamento: despesa em vermelho, receita em verde.
 * Texto `forte` sobre `suave`: despesa 5,91:1, receita 4,79:1; texto inverso sobre `forte` ≥ 5:1.
 */
export const identidadeLancamento = {
  despesa: { forte: cores.erro, suave: cores.erroSuave },
  receita: { forte: cores.sucesso, suave: cores.sucessoSuave },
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
