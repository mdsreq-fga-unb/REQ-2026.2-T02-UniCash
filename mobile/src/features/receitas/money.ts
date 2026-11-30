export const VALOR_MAXIMO_CENTAVOS = 99_999_999_999; // R$ 999.999.999,99

export type ResultadoValor =
  | { ok: true; centavos: number }
  | { ok: false; erro: 'vazio' | 'invalido' | 'limite' };

/** Converte texto pt-BR ("1.234,56", "1234,5", "10") em centavos, sem usar float. */
export function parseValor(texto: string): ResultadoValor {
  let t = texto.replace(/R\$/g, '').replace(/\s/g, '');
  if (!t) return { ok: false, erro: 'vazio' };

  if (t.includes(',')) t = t.replace(/\./g, '').replace(',', '.');
  else if (/^\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, ''); // 1.234.567 = milhares

  if (!/^\d+(\.\d+)?$/.test(t)) return { ok: false, erro: 'invalido' };

  const [inteiro, fracao = ''] = t.split('.');
  if (fracao.length > 2) return { ok: false, erro: 'invalido' };
  if (inteiro.replace(/^0+/, '').length > 12) return { ok: false, erro: 'limite' };

  const centavos = Number(inteiro) * 100 + Number(fracao.padEnd(2, '0'));
  if (centavos <= 0) return { ok: false, erro: 'invalido' };
  if (centavos > VALOR_MAXIMO_CENTAVOS) return { ok: false, erro: 'limite' };
  return { ok: true, centavos };
}

function agrupar(inteiro: string): string {
  return inteiro.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

/**
 * Máscara de digitação monetária: cada dígito representa um centavo.
 * Ex.: "100,000" (usuário acrescentou um zero à direita) vira "1.000,00".
 * A conversão é feita por string, sem float e sem perder zeros à esquerda.
 * O sinal negativo é preservado para que a validação existente o rejeite.
 */
export function mascararValor(texto: string): string {
  const negativo = texto.includes('-');
  const digitos = texto.replace(/\D/g, '');
  if (!digitos) return negativo ? '-' : '';

  const semZeros = digitos.replace(/^0+(?=\d)/, '');
  const centavos = semZeros.padStart(3, '0');
  const mascarado = `${agrupar(centavos.slice(0, -2))},${centavos.slice(-2)}`;
  return `${negativo ? '-' : ''}${mascarado}`;
}

export function formatarBRL(centavos: number): string {
  if (centavos < 0) return `−${formatarBRL(-centavos)}`;
  const inteiro = Math.floor(centavos / 100).toString();
  const frac = (centavos % 100).toString().padStart(2, '0');
  return `R$ ${agrupar(inteiro)},${frac}`;
}

/** Texto editável para o campo de valor: 123456 -> "1234,56". */
export function centavosParaTexto(centavos: number): string {
  const inteiro = Math.floor(centavos / 100);
  const frac = (centavos % 100).toString().padStart(2, '0');
  return `${inteiro},${frac}`;
}

export const TEXTO_VALOR_ZERO = '0,00';

export function editarValorMonetario(
  anterior: string,
  entrada: string,
  selecao: { start: number; end: number } | null,
): { texto: string; cursor: number } {
  const digitado = entrada.replace(/^\s*R\$\s*/, '').replace(/−/g, '-');
  if (digitado === '-') return { texto: '-', cursor: 1 };

  const virgula = anterior.indexOf(',');
  const negativo = digitado.includes('-') ? '-' : '';
  let inicio = selecao?.start ?? 0;
  let fim = selecao?.end ?? anterior.length;
  // A seleção pode chegar depois da alteração nativa (por exemplo, ao apagar um dígito).
  if (!digitado.startsWith(anterior.slice(0, inicio)) ||
      !digitado.endsWith(anterior.slice(fim)) ||
      digitado.length < inicio + anterior.length - fim) {
    inicio = 0;
    while (inicio < anterior.length && anterior[inicio] === digitado[inicio]) inicio++;
    fim = anterior.length;
    while (fim > inicio && digitado.length - (anterior.length - fim) > inicio &&
      anterior[fim - 1] === digitado[digitado.length - (anterior.length - fim) - 1]) fim--;
  }
  const inserido = digitado.slice(inicio, digitado.length - (anterior.length - fim));

  if (/^-?\d[\d.]*,\d{0,2}$/.test(digitado) && inserido.includes(',')) {
    const [reais, centavos] = digitado.replace(/[^\d,]/g, '').split(',');
    const texto = negativo + mascararValor(reais + centavos.padEnd(2, '0'));
    return { texto, cursor: texto.length };
  }
  if (virgula >= 0 && fim <= virgula && !inserido.includes(',')) {
    const novosReais = digitado.slice(0, digitado.lastIndexOf(',')).replace(/\D/g, '');
    const fracao = anterior.slice(virgula + 1);
    const texto = negativo + mascararValor((novosReais || '0') + fracao);
    const digitosADireita = anterior.slice(fim, virgula).replace(/\D/g, '').length;
    let cursor = texto.indexOf(',');
    for (let restantes = digitosADireita; restantes > 0 && cursor > negativo.length;) {
      cursor--;
      if (/\d/.test(texto[cursor])) restantes--;
    }
    return { texto, cursor };
  }

  const texto = negativo + (mascararValor(digitado.replace(/\D/g, '')) || TEXTO_VALOR_ZERO);
  return { texto, cursor: texto.length };
}
