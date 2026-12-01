
import { useCallback, useEffect, useState } from 'react';
import { adicionarDias, TODO_O_PERIODO } from '../receitas/dates';
import { listarDespesas } from './service';
import type { Despesa, FiltroDespesa } from './types';

/**
 * Calcula o intervalo de datas usado na consulta.
 * O fim é exclusivo, por isso acrescentamos um dia à data final.
 */
export function intervaloDoFiltro(filtro: FiltroDespesa) {
  if (filtro.modo === 'tudo') return { ...TODO_O_PERIODO };

  if (filtro.modo === 'data') {
    return {
      inicio: filtro.data,
      fim: adicionarDias(filtro.data, 1),
    };
  }

  if (filtro.modo === 'periodo') {
    return {
      inicio: filtro.de,
      fim: adicionarDias(filtro.ate, 1),
    };
  }

  const inicio = `${filtro.ano}-${String(filtro.mes).padStart(2, '0')}-01`;

  const proximoMes = new Date(Date.UTC(filtro.ano, filtro.mes, 1));
  const fim = proximoMes.toISOString().slice(0, 10);

  return { inicio, fim };
}

export function useDespesas(filtro: FiltroDespesa, categoriaId: string | null = null) {
  const [resultado, setResultado] = useState<{
    filtro: FiltroDespesa; categoriaId: string | null; itens: Despesa[]; total: number; erro: boolean;
  }>();
  const [versao, setVersao] = useState(0);

  useEffect(() => {
    let cancelado = false;

    const { inicio, fim } = intervaloDoFiltro(filtro);

    (categoriaId ? listarDespesas(inicio, fim, categoriaId) : listarDespesas(inicio, fim))
      .then(({ itens, total }) => {
        if (!cancelado) setResultado({ filtro, categoriaId, itens, total, erro: false });
      })
      .catch(() => {
        if (!cancelado) setResultado({ filtro, categoriaId, itens: [], total: 0, erro: true });
      });

    return () => {
      cancelado = true;
    };
  }, [filtro, categoriaId, versao]);

  const recarregar = useCallback(() => {
    setVersao((atual) => atual + 1);
  }, []);

  const dados = resultado?.filtro === filtro && resultado.categoriaId === categoriaId ? resultado : undefined;
  return {
    itens: dados?.itens ?? [],
    total: dados?.total ?? 0,
    carregando: !dados,
    erroLeitura: dados?.erro ?? false,
    recarregar,
  };
}
