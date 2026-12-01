import { useEffect, useState } from 'react';
import { Easing, FadeInDown, ReduceMotion } from 'react-native-reanimated';

/**
 * Tokens de movimento. Toda animação respeita "Reduzir movimento" do sistema
 * (`ReduceMotion.System`): com a opção ligada, ela termina no estado final sem deslocamento.
 */
export const duracao = { rapida: 150, padrao: 250, lenta: 450, contagem: 700 };

/** Saída exponencial suave: começa rápido e assenta devagar. */
export const curvaSaida = Easing.out(Easing.exp);

/**
 * Nos testes automatizados os valores aparecem já no estado final, sem esperar animações.
 * Centralizado aqui para que nenhuma tela precise saber disso.
 */
export const animacoesAtivas = typeof process === 'undefined' || !process.env.JEST_WORKER_ID;

/** Entrada em cascata para blocos e itens de lista. O atraso para no 8º item. */
export function entradaEmCascata(indice = 0) {
  if (!animacoesAtivas) return undefined;
  return FadeInDown.duration(duracao.padrao)
    .delay(Math.min(indice, 8) * 45)
    .easing(curvaSaida)
    .withInitialValues({ opacity: 0, transform: [{ translateY: 12 }] })
    .reduceMotion(ReduceMotion.System);
}

const telasJaAnimadas = new Set<string>();
const JANELA_DA_ENTRADA_MS = 1500;

/**
 * A entrada em cascata acontece só na primeira vez que a tela abre na sessão, e só durante o
 * primeiro instante dela. Voltar à tela, trocar de mês ou recarregar dados não repete a animação.
 */
export function useEntradaUnica(tela: string) {
  const [ativa, setAtiva] = useState(() => {
    if (!animacoesAtivas || telasJaAnimadas.has(tela)) return false;
    telasJaAnimadas.add(tela);
    return true;
  });
  useEffect(() => {
    if (!ativa) return;
    const espera = setTimeout(() => setAtiva(false), JANELA_DA_ENTRADA_MS);
    return () => clearTimeout(espera);
  }, [ativa]);
  return { animar: ativa, entrada: (indice = 0) => (ativa ? entradaEmCascata(indice) : undefined) };
}
