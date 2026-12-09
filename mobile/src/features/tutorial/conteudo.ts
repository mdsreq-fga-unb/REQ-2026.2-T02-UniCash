export const glossario = {
  receita: 'Dinheiro que entra, como bolsa, salário ou ajuda da família.',
  despesa: 'Dinheiro que sai, como o que você gasta com lanche ou transporte.',
  meta: 'Objetivo para o qual você quer guardar dinheiro.',
  saldo: 'Diferença entre o total de receitas e o total de despesas.',
};

export const MSG_ABERTURA_TUTORIAL = 'Não foi possível abrir o tutorial. Tente novamente.';

export const etapas = [
  {
    id: 'informacao',
    titulo: 'Conheça o UniCash',
    texto: 'O UniCash organiza e mostra as informações sobre o seu dinheiro. Ele não aumenta sua renda nem garante a redução de dívidas.\n\n'
      + 'Você pode usar o app sem conta ou internet. Os dados ficam no celular. Sem sincronizar, você pode perder os registros se perder o celular, desinstalar o app ou limpar seus dados.',
    termos: [],
  },
  {
    id: 'receita',
    titulo: 'Registre uma receita',
    texto: 'Informe um título, o valor e a data. Ao salvar, a receita será registrada nas suas finanças. Você pode avançar sem salvar.',
    termos: ['receita'],
    destino: 'registrar-receita',
    acao: 'Registrar receita',
  },
  {
    id: 'despesa',
    titulo: 'Registre uma despesa',
    texto: 'Informe um título, o valor e a data. A categoria ajuda a identificar o gasto. Ao salvar, a despesa será registrada nas suas finanças. Você pode avançar sem salvar.',
    termos: ['despesa'],
    destino: 'registrar-despesa',
    acao: 'Registrar despesa',
  },
  {
    id: 'meta',
    titulo: 'Conheça as metas financeiras',
    texto: 'Uma meta reúne um objetivo, o valor que você quer guardar e o prazo. Aqui você pode consultar um exemplo fictício. Para criar sua própria meta, abra a área Metas.',
    termos: ['meta'],
    destino: 'criar-meta',
    acao: 'Ver exemplo de meta',
  },
  {
    id: 'resumo',
    titulo: 'Entenda o resumo',
    texto: 'O resumo usa seus lançamentos já salvos para mostrar quanto entrou, quanto saiu e o saldo do mês selecionado. Em um mês sem lançamentos, os três valores aparecem como R$ 0,00.',
    termos: ['receita', 'despesa', 'saldo'],
    destino: 'resumo',
    acao: 'Ver meu resumo',
  },
] as const;

export const destinos = {
  'registrar-receita': { pathname: '/receitas/nova', params: { tutorial: '1' } },
  'registrar-despesa': { pathname: '/despesas/nova', params: { tutorial: '1' } },
  'criar-meta': '/tutorial/criar-meta',
  resumo: '/tutorial/resumo',
} as const;
