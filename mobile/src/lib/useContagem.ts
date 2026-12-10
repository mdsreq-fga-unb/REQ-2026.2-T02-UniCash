import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'react-native-reanimated';

import { animacoesAtivas, duracao } from '@/lib/movimento';

/**
 * Faz um número "contar" do valor anterior até o novo (saída exponencial).
 * Com `permitir` falso, "Reduzir movimento" ligado ou nos testes, devolve o valor final direto.
 * Leitores de tela devem ler o valor final: use o retorno só no texto visível.
 */
export function useContagem(alvo: number, permitir = true) {
  const reduzir = useReducedMotion();
  const animar = permitir && animacoesAtivas && !reduzir;
  const [exibido, setExibido] = useState(0);
  const atual = useRef(0);

  useEffect(() => {
    if (!animar) return;
    const inicio = atual.current;
    const delta = alvo - inicio;
    if (delta === 0) return;
    const comeco = Date.now();
    let quadro = 0;
    const passo = () => {
      const t = Math.min(1, (Date.now() - comeco) / duracao.contagem);
      const progresso = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      const valor = Math.round(inicio + delta * progresso);
      atual.current = valor;
      setExibido(valor);
      if (t < 1) quadro = requestAnimationFrame(passo);
    };
    quadro = requestAnimationFrame(passo);
    return () => cancelAnimationFrame(quadro);
  }, [alvo, animar]);

  return animar ? exibido : alvo;
}
