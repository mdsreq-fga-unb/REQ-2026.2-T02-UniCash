import { consumirFeedback, setFeedback, type Feedback } from '@/lib/feedback';

/** Usa o mesmo canal de confirmação do app (com "Desfazer" quando houver). */
export { consumirFeedback, setFeedback, type Feedback };

export const META_CRIADA: Feedback = { tipo: 'sucesso', texto: 'Meta criada no dispositivo.' };
export const META_SALVA: Feedback = { tipo: 'sucesso', texto: 'Alterações salvas no dispositivo.' };
export const META_EXCLUIDA: Feedback = { tipo: 'sucesso', texto: 'Meta excluída.' };
