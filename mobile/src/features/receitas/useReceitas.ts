import { useCallback, useRef, useState } from 'react';
import { adicionarDias, primeiroDiaDoMes, proximoMes, TODO_O_PERIODO } from './dates';
import { listarReceitas } from './service';
import type { Filtro, Receita } from './types';

export function intervaloDoFiltro(f: Filtro): { inicio: string; fim: string } {
  if (f.modo === 'tudo') return { ...TODO_O_PERIODO };
  if (f.modo === 'mes') {
    const p = proximoMes(f.ano, f.mes);
    return { inicio: primeiroDiaDoMes(f.ano, f.mes), fim: primeiroDiaDoMes(p.ano, p.mes) };
  }
  if (f.modo === 'data') return { inicio: f.data, fim: adicionarDias(f.data, 1) };
  return { inicio: f.de, fim: adicionarDias(f.ate, 1) };
}

export function useReceitas(filtro: Filtro) {
  const [resultado, setResultado] = useState<{
    filtro: Filtro; itens: Receita[]; total: number; erro: boolean;
  }>();
  const pedido = useRef(0);

  const carregar = useCallback(async () => {
    const atual = ++pedido.current;
    try {
      const { inicio, fim } = intervaloDoFiltro(filtro);
      const { itens, total } = await listarReceitas(inicio, fim);
      if (atual === pedido.current) setResultado({ filtro, itens, total, erro: false });
    } catch {
      if (atual === pedido.current) setResultado({ filtro, itens: [], total: 0, erro: true });
    }
  }, [filtro]);

  const dados = resultado?.filtro === filtro ? resultado : undefined;
  return {
    itens: dados?.itens ?? [],
    total: dados?.total ?? 0,
    carregando: !dados,
    erroLeitura: dados?.erro ?? false,
    recarregar: carregar,
  };
}
