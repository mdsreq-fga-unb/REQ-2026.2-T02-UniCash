import { consumirFeedback, setFeedback, type Feedback } from '@/lib/feedback';

/** Usa o mesmo canal de confirmação do app (com "Desfazer" quando houver). */
export { consumirFeedback, setFeedback, type Feedback };

/** Mensagens de confirmação exibidas na lista ao voltar de outra tela (EX05). */
export const CATEGORIA_CRIADA: Feedback = { tipo: 'sucesso', texto: 'Categoria criada no dispositivo.' };
export const CATEGORIA_SALVA: Feedback = { tipo: 'sucesso', texto: 'Alterações salvas no dispositivo.' };
export const CATEGORIA_EXCLUIDA: Feedback = { tipo: 'sucesso', texto: 'Categoria excluída.' };
