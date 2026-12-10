import { useCallback, useEffect, useRef, useState } from 'react';
import { useFocusEffect } from 'expo-router';

import { Snackbar } from '@/components/ui/Snackbar';
import { consumirFeedback, type Feedback } from '@/lib/feedback';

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

  const mostrar = useCallback((texto: string, desfazer?: () => void) => {
    contador.current += 1;
    setAtual({ id: contador.current, texto, desfazer });
  }, []);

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

/**
 * Confirmação ao voltar para a tela: consome o feedback deixado por outra tela (ex.: "Despesa
 * … registrada") e mostra o aviso com "Desfazer", quando houver. Erros ficam com quem chama.
 */
export function useConfirmacaoDeRetorno({ distanciaDoRodape = 16, ativo = true, aoReceberErro }: {
  distanciaDoRodape?: number;
  ativo?: boolean;
  aoReceberErro?: (feedback: Feedback) => void;
} = {}) {
  const avisos = useAvisoDesfazer({ distanciaDoRodape });
  const { mostrar } = avisos;

  useFocusEffect(useCallback(() => {
    if (!ativo) return;
    const feedback = consumirFeedback();
    if (!feedback) return;
    if (feedback.tipo === 'erro') {
      aoReceberErro?.(feedback);
      return;
    }
    const { desfazer } = feedback;
    mostrar(feedback.texto, desfazer ? () => {
      void desfazer().catch(() => mostrar('Não foi possível desfazer. Exclua o lançamento pela lista.'));
    } : undefined);
  }, [ativo, aoReceberErro, mostrar]));

  return avisos;
}
