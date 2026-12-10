import { tatil } from '@/lib/tatil';

export interface Feedback {
  tipo: 'sucesso' | 'erro';
  texto: string;
  /** Desfaz a ação confirmada (ex.: exclui o lançamento recém-criado). */
  desfazer?: () => Promise<void>;
}

let atual: Feedback | null = null;

/** Mensagem exibida uma única vez na lista (receitas ou despesas) ao voltar de outra tela. */
export function setFeedback(f: Feedback) {
  atual = f;
  // Salvar, editar e excluir com sucesso confirmam também pelo tato.
  if (f.tipo === 'sucesso') tatil.sucesso();
}

export function consumirFeedback(): Feedback | null {
  const f = atual;
  atual = null;
  return f;
}
