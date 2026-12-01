import { useEffect, useRef, useState } from 'react';

import { Snackbar } from '@/components/ui/Snackbar';

/**
 * Aviso temporário (5 s) com "Desfazer". `mostrar` substitui o aviso anterior;
 * `aviso` é o elemento a renderizar no fim da tela (ou null).
 */
export function useAvisoDesfazer({ distanciaDoRodape = 16 } = {}) {
  const [atual, setAtual] = useState<{ id: number; texto: string; desfazer?: () => void } | null>(null);
  const contador = useRef(0);

  useEffect(() => {
    if (!atual) return;
    const espera = setTimeout(() => setAtual((a) => (a?.id === atual.id ? null : a)), 5000);
    return () => clearTimeout(espera);
  }, [atual]);

  function mostrar(texto: string, desfazer?: () => void) {
    contador.current += 1;
    setAtual({ id: contador.current, texto, desfazer });
  }

  const aviso = atual ? (
    <Snackbar
      key={atual.id}
      texto={atual.texto}
      acao={atual.desfazer ? 'Desfazer' : undefined}
      onAcao={atual.desfazer ? () => { const acao = atual.desfazer; setAtual(null); acao?.(); } : undefined}
      distanciaDoRodape={distanciaDoRodape}
    />
  ) : null;

  return { mostrar, aviso };
}
