import { getDb } from '@/db/database';
import { auth } from '@/lib/firebase';
import { formatarBRL } from '@/features/receitas/money';
import { notificationPreferences, UID_LOCAL } from '@/features/notificacoes/preferencias';
import { revalidarAlertaPendente, type Alerta } from './service';

export interface NotificadorDeLimite {
  disponivel(): Promise<boolean>;
  emitir(id: string, titulo: string, mensagem: string): Promise<void>;
}

export async function emitirAlertasPendentes(notificador: NotificadorDeLimite): Promise<boolean> {
  const db = await getDb();
  const uid = auth.currentUser?.uid ?? null;

  // UC05 FA06: com o tipo "limite" desligado no Perfil (RF58), o aviso não fica guardado para depois.
  const dono = notificationPreferences.donoAtual();
  if (!(await notificationPreferences.listar(dono)).limite) {
    // Enquanto a sessão ainda está sendo aberta, a preferência lida pode não ser a do dono dos avisos.
    if (dono.uid !== (uid ?? UID_LOCAL)) return false;
    await db.runAsync(
      `DELETE FROM alertas WHERE emitido_em IS NULL
         AND (proprietario_uid IS NULL OR proprietario_uid = ?)`,
      [uid],
    );
    return false;
  }

  const pendentes = await db.getAllAsync<Alerta>(
    `SELECT * FROM alertas WHERE emitido_em IS NULL
       AND (proprietario_uid IS NULL OR proprietario_uid = ?)
       ORDER BY periodo, ref_id, tipo`,
    [uid],
  );
  if (!pendentes.length || !(await notificador.disponivel())) return false;

  let emitiu = false;
  for (const { tipo, ref_id, periodo } of pendentes) {
    if (!(await notificationPreferences.isEnabled('limite', dono))) return emitiu;
    await db.withExclusiveTransactionAsync(async (tx) => {
      if ((auth.currentUser?.uid ?? null) !== uid) return;
      const alerta = await tx.getFirstAsync<Alerta>(
        `SELECT * FROM alertas WHERE tipo = ? AND ref_id = ? AND periodo = ? AND emitido_em IS NULL
           AND (proprietario_uid IS NULL OR proprietario_uid = ?)`,
        [tipo, ref_id, periodo, uid],
      );
      if (!alerta) return;

      const atual = await revalidarAlertaPendente(tx, alerta);
      if (atual === 'indisponivel' || (auth.currentUser?.uid ?? null) !== uid) return;
      if (!atual) {
        await tx.runAsync(
          'DELETE FROM alertas WHERE tipo = ? AND ref_id = ? AND periodo = ? AND emitido_em IS NULL',
          [tipo, ref_id, periodo],
        );
        return;
      }

      const titulo = tipo === 'aproximacao' ? 'Limite de gastos próximo' : 'Limite de gastos ultrapassado';
      const sujeito = atual.origem === 'meta' ? 'Meta de gasto' : 'Categoria';
      const mensagem = `${sujeito} ${atual.categoria_nome} (${periodo}): gasto de ${formatarBRL(atual.gasto_centavos)} de um limite de ${formatarBRL(atual.limite_centavos)}.`;
      await tx.runAsync(
        `UPDATE alertas SET categoria_nome = ?, gasto_centavos = ?, limite_centavos = ?,
           emitido_em = ?, proprietario_uid = COALESCE(proprietario_uid, ?)
           WHERE tipo = ? AND ref_id = ? AND periodo = ?`,
        [atual.categoria_nome, atual.gasto_centavos, atual.limite_centavos,
          new Date().toISOString(), uid, tipo, ref_id, periodo],
      );
      await notificador.emitir(`unicash-limite-${tipo}-${ref_id}-${periodo}`, titulo, mensagem);
      emitiu = true;
    });
  }
  return emitiu;
}
