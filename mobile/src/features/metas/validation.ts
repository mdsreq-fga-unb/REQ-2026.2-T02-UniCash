import { parseValor, VALOR_MAXIMO_CENTAVOS } from '@/features/receitas/money';
import { parseBR } from '@/features/receitas/dates';
import type {
  ErrosMetaForm,
  FormMetaValores,
  MetaInput,
  MetaTipo,
} from './types';

/** Textos literais das exceções da UC12. */
export const MSG_META = {
  objetivoVazio: 'Informe o objetivo da meta.',
  objetivoLongo: 'O objetivo deve ter até 80 caracteres.',
  valorVazio: 'Informe o valor alvo da meta.',
  valorInvalido: 'O valor deve ser maior que zero, com no máximo duas casas decimais.',
  valorLimite: 'O valor máximo permitido é R$ 999.999.999,99.',
  prazoVazio: 'Informe o prazo da meta.',
  prazoInvalido: 'Informe um prazo válido.',
  prazoAntesInicio: 'O prazo deve ser igual ou posterior ao início da meta.',
  tipoInvalido: 'Selecione o tipo da meta.',
  tipoImutavel: 'O tipo da meta não pode ser alterado após a criação.',
  abrangenciaGasto: 'Limite mensal para o total das suas despesas, de todas as categorias.',
  valorAcumuladoInvalido:
    'O valor acumulado deve ser zero ou maior, com no máximo duas casas decimais.',
  valorAcumuladoLimite: 'O valor acumulado máximo permitido é R$ 999.999.999,99.',
  valorAcumuladoNaoSeAplica:
    'O valor acumulado se aplica apenas a metas de investimento.',
  valorNaoInformado: 'Valor acumulado não informado.',
  progressoIndisponivel: 'Progresso indisponível: complete os dados da meta.',
  dadosInvalidos: 'Não foi possível validar os dados da meta. Tente novamente.',
  indisponivel: 'Esta meta não está mais disponível.',
  falhaSalvar: 'Não foi possível salvar. Nenhuma alteração foi feita. Tente novamente.',
  falhaLeitura: 'Não foi possível carregar as metas. Tente novamente.',
  falhaExcluir: 'Não foi possível excluir. Tente novamente.',
  exclusaoMantemLancamentos:
    'A meta será excluída. Os lançamentos associados serão mantidos. Esta ação não pode ser desfeita.',
} as const;

/** Aviso para metas de gasto gravadas quando o limite ainda era de uma única categoria. */
export function avisoMetaDeCategoria(categoria: string): string {
  return `Esta meta foi criada para a categoria ${categoria}. Agora, as metas de gasto consideram todas as despesas do mês. Revise o valor alvo, se precisar.`;
}

/** Entrada rejeitada na camada de serviço (defesa em profundidade). */
export class EntradaMetaInvalida extends Error {}

export interface DadosMetaValidos {
  objetivo: string;
  tipo: MetaTipo;
  valorAlvoCentavos: number;
  prazo: string;
  valorAcumuladoCentavos: number | null;
}

export interface OpcoesValidacaoMeta {
  /** Tipo já gravado; impede alteração após a criação. */
  tipoAtual?: MetaTipo;
}

/** Conta caracteres por code point, mesma semântica de length() do SQLite. */
export function contarCaracteres(texto: string): number {
  return Array.from(texto).length;
}

export function tipoMetaValido(valor: unknown): valor is MetaTipo {
  return valor === 'gasto' || valor === 'investimento';
}

/** Valida uma data ISO AAAA-MM-DD, incluindo existência no calendário. */
export function dataISOValida(iso: string): boolean {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return false;
  const [ano, mes, dia] = [Number(m[1]), Number(m[2]), Number(m[3])];
  if (ano < 1900 || ano > 2200) return false;
  const dt = new Date(Date.UTC(ano, mes - 1, dia));
  return (
    dt.getUTCFullYear() === ano &&
    dt.getUTCMonth() === mes - 1 &&
    dt.getUTCDate() === dia
  );
}

/**
 * Compatibilidade com registros legados: a data de criação (ISO) pode servir
 * de início quando a parte de data é válida. Caso contrário, permanece nula.
 */
export function derivarInicioDeCriadoEm(criadoEm: string): string | null {
  const data = String(criadoEm ?? '').slice(0, 10);
  return dataISOValida(data) ? data : null;
}

/** Converte o valor acumulado, permitindo zero; vazio significa não informado. */
export function parseValorAcumulado(
  texto: string,
): { ok: true; centavos: number } | { ok: false; erro: 'invalido' | 'limite' } {
  const limpo = texto.replace(/R\$/g, '').replace(/\s/g, '');
  if (!limpo) return { ok: false, erro: 'invalido' };
  if (/^0+(?:[.,]0{1,2})?$/.test(limpo)) return { ok: true, centavos: 0 };

  const valor = parseValor(limpo);
  if (valor.ok) return valor;
  return { ok: false, erro: valor.erro === 'limite' ? 'limite' : 'invalido' };
}

/**
 * Validação de domínio compartilhada entre formulário e serviço.
 * O objetivo é trimado; o valor é inteiro em centavos e o prazo é ISO.
 */
export function validarDadosMeta(
  input: MetaInput,
  opcoes: OpcoesValidacaoMeta = {},
): DadosMetaValidos {
  const objetivo = String(input.objetivo ?? '').trim();
  if (!objetivo) throw new EntradaMetaInvalida(MSG_META.objetivoVazio);
  if (contarCaracteres(objetivo) > 80) throw new EntradaMetaInvalida(MSG_META.objetivoLongo);

  if (!tipoMetaValido(input.tipo)) throw new EntradaMetaInvalida(MSG_META.tipoInvalido);
  if (opcoes.tipoAtual && input.tipo !== opcoes.tipoAtual) {
    throw new EntradaMetaInvalida(MSG_META.tipoImutavel);
  }

  const valor = input.valorAlvoCentavos;
  if (!Number.isSafeInteger(valor) || valor <= 0) {
    throw new EntradaMetaInvalida(MSG_META.valorInvalido);
  }
  if (valor > VALOR_MAXIMO_CENTAVOS) throw new EntradaMetaInvalida(MSG_META.valorLimite);

  const prazo = String(input.prazo ?? '').trim();
  if (!prazo) throw new EntradaMetaInvalida(MSG_META.prazoVazio);
  if (!dataISOValida(prazo)) throw new EntradaMetaInvalida(MSG_META.prazoInvalido);

  if (input.tipo === 'gasto') {
    if (input.valorAcumuladoCentavos != null) {
      throw new EntradaMetaInvalida(MSG_META.valorAcumuladoNaoSeAplica);
    }
    return {
      objetivo,
      tipo: input.tipo,
      valorAlvoCentavos: valor,
      prazo,
      valorAcumuladoCentavos: null,
    };
  }

  const acumulado = input.valorAcumuladoCentavos;
  if (acumulado == null) {
    return {
      objetivo,
      tipo: input.tipo,
      valorAlvoCentavos: valor,
      prazo,
      valorAcumuladoCentavos: null,
    };
  }
  if (!Number.isSafeInteger(acumulado) || acumulado < 0) {
    throw new EntradaMetaInvalida(MSG_META.valorAcumuladoInvalido);
  }
  if (acumulado > VALOR_MAXIMO_CENTAVOS) {
    throw new EntradaMetaInvalida(MSG_META.valorAcumuladoLimite);
  }

  return {
    objetivo,
    tipo: input.tipo,
    valorAlvoCentavos: valor,
    prazo,
    valorAcumuladoCentavos: acumulado,
  };
}

/** Valida o formulário da UC12; não grava nada. */
export function validarFormularioMeta(
  v: FormMetaValores,
  opcoes: OpcoesValidacaoMeta = {},
): {
  erros: ErrosMetaForm;
  dados: MetaInput | null;
} {
  const erros: ErrosMetaForm = {};

  const objetivo = v.objetivo.trim();
  if (!objetivo) erros.objetivo = MSG_META.objetivoVazio;
  else if (contarCaracteres(objetivo) > 80) erros.objetivo = MSG_META.objetivoLongo;

  if (!tipoMetaValido(v.tipo)) erros.tipo = MSG_META.tipoInvalido;
  else if (opcoes.tipoAtual && v.tipo !== opcoes.tipoAtual) erros.tipo = MSG_META.tipoImutavel;

  let valorAlvoCentavos: number | null = null;
  if (!v.valorAlvo.trim()) {
    erros.valorAlvo = MSG_META.valorVazio;
  } else {
    const valor = parseValor(v.valorAlvo);
    if (!valor.ok) {
      erros.valorAlvo =
        valor.erro === 'vazio' ? MSG_META.valorVazio
          : valor.erro === 'limite' ? MSG_META.valorLimite
          : MSG_META.valorInvalido;
    } else {
      valorAlvoCentavos = valor.centavos;
    }
  }

  let prazoISO: string | null = null;
  if (!v.prazo.trim()) {
    erros.prazo = MSG_META.prazoVazio;
  } else {
    prazoISO = parseBR(v.prazo);
    if (!prazoISO) erros.prazo = MSG_META.prazoInvalido;
  }

  let valorAcumuladoCentavos: number | null = null;
  if (tipoMetaValido(v.tipo) && v.tipo === 'investimento' && v.valorAcumulado.trim()) {
    const acumulado = parseValorAcumulado(v.valorAcumulado);
    if (!acumulado.ok) {
      erros.valorAcumulado =
        acumulado.erro === 'limite'
          ? MSG_META.valorAcumuladoLimite
          : MSG_META.valorAcumuladoInvalido;
    } else {
      valorAcumuladoCentavos = acumulado.centavos;
    }
  }

  if (Object.keys(erros).length > 0) return { erros, dados: null };
  if (!tipoMetaValido(v.tipo)) return { erros, dados: null };

  return {
    erros,
    dados: {
      objetivo,
      tipo: v.tipo,
      valorAlvoCentavos: valorAlvoCentavos!,
      prazo: prazoISO!,
      valorAcumuladoCentavos: v.tipo === 'investimento' ? valorAcumuladoCentavos : null,
    },
  };
}
