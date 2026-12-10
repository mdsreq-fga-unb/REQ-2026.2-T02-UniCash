import type { Selo } from './types';

/** Metal da medalha de um selo. */
export type NivelMedalha = 'bronze' | 'prata' | 'ouro';

export const NOME_NIVEL: Record<NivelMedalha, string> = { bronze: 'Bronze', prata: 'Prata', ouro: 'Ouro' };

/**
 * "No verde" sobe de metal conforme os meses positivos acumulados até aquele mês:
 * 1 a 2 meses, bronze; 3 a 5, prata; 6 ou mais, ouro. Valores de teste, ajustáveis aqui.
 */
export const MESES_PARA_NIVEL: Record<NivelMedalha, number> = { bronze: 1, prata: 3, ouro: 6 };

export interface NivelDoSelo {
  nivel: NivelMedalha;
  /** Meses no verde acumulados até este selo (só "no verde"). */
  meses?: number;
  /** Quanto falta para o próximo metal; ausente quando já é ouro. */
  proximo?: { nivel: NivelMedalha; faltam: number };
}

const mesDoSelo = (selo: Selo) => (selo.referencia.tipo === 'mes' ? selo.referencia.mes : null);

function nivelPorMeses(meses: number): NivelMedalha {
  if (meses >= MESES_PARA_NIVEL.ouro) return 'ouro';
  if (meses >= MESES_PARA_NIVEL.prata) return 'prata';
  return 'bronze';
}

/**
 * Metal de cada selo, calculado a partir de todos os selos conquistados. A primeira meta concluída
 * é um marco único e vale ouro.
 */
export function niveisDosSelos(selos: Selo[]): Map<string, NivelDoSelo> {
  const mesesNoVerde = selos
    .filter((s) => s.marco === 'no-verde')
    .map(mesDoSelo)
    .filter((m): m is string => m !== null)
    .sort();

  const niveis = new Map<string, NivelDoSelo>();
  for (const selo of selos) {
    if (selo.marco !== 'no-verde') {
      niveis.set(selo.chave, { nivel: 'ouro' });
      continue;
    }
    const mes = mesDoSelo(selo);
    const meses = mes ? mesesNoVerde.filter((m) => m <= mes).length : 1;
    const nivel = nivelPorMeses(meses);
    const seguinte: NivelMedalha | null = nivel === 'bronze' ? 'prata' : nivel === 'prata' ? 'ouro' : null;
    niveis.set(selo.chave, {
      nivel,
      meses,
      ...(seguinte ? { proximo: { nivel: seguinte, faltam: MESES_PARA_NIVEL[seguinte] - meses } } : {}),
    });
  }
  return niveis;
}

/** "Mais 2 meses no verde para chegar à Prata." */
export function textoProximoNivel(n: NivelDoSelo): string | null {
  if (!n.proximo) return null;
  const { faltam, nivel } = n.proximo;
  return `Mais ${faltam} ${faltam === 1 ? 'mês' : 'meses'} no verde para chegar ${nivel === 'ouro' ? 'ao Ouro' : 'à Prata'}.`;
}
