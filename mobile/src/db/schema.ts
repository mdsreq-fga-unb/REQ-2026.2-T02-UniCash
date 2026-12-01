
/** Esquema da base local (RN06). Compartilhado pelo app e pelos testes. */
import { PERCENTUAL_MAX_CENTESIMOS, PERCENTUAL_MIN_CENTESIMOS } from '@/features/categorias/limites';

/**
 * PRAGMAs de conexão/banco. Executar FORA de transação: journal_mode não pode
 * ser alterado dentro dela e foreign_keys não é herdado pela conexão separada
 * usada por withExclusiveTransactionAsync (ver migrations.ts).
 */
export const PRAGMAS_SQL = `
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;
    PRAGMA busy_timeout = 5000;
  `;

/**
 * Espera pelo lock de escrita em vez de falhar na hora com "database is locked". Vale por
 * conexão, então também é aplicado em cada transação exclusiva (ver database.ts).
 */
export const PRAGMA_ESPERA_LOCK = 'PRAGMA busy_timeout = 5000;';

/**
 * Escrita que não altera nada, só para a transação pegar o lock de escrita logo no início
 * (efeito de BEGIN IMMEDIATE, que o expo-sqlite não oferece). Sem isso, uma transação que lê
 * antes de gravar recebe "database is locked" na hora se outra conexão gravar no meio,
 * sem passar pelo busy_timeout.
 */
export const RESERVAR_ESCRITA_SQL = 'UPDATE categorias SET id = id WHERE 0;';

/**
 * Limite técnico seguro para percentuais em centésimos (Number.MAX_SAFE_INTEGER).
 * Não é um limite de negócio: a faixa definitiva de 1% a 100% é aplicada
 * separadamente por triggers aditivos (DDL_TRIGGER_PERCENTUAL).
 */
export const LIMITE_PERCENTUAL_MAX = 9007199254740991;

/**
 * DDL da tabela de categorias, parametrizado para reuso na migração 001
 * (reconstrução segura de bancos legados — ver migrations.ts).
 * A faixa de negócio (1% a 100%) NÃO é fixada por CHECK nesta tabela: os
 * triggers de DDL_TRIGGER_PERCENTUAL a aplicam sem bloquear a abertura de
 * bancos legados que ainda tenham percentuais fora da faixa. Aqui exige-se
 * apenas valor inteiro, positivo e seguro para o JavaScript (até
 * Number.MAX_SAFE_INTEGER).
 */
export const DDL_TABELA_CATEGORIAS = (tabela: string) => `
    CREATE TABLE IF NOT EXISTS ${tabela} (
      id TEXT PRIMARY KEY NOT NULL,
      nome TEXT NOT NULL CONSTRAINT nome_valido CHECK (length(nome) BETWEEN 1 AND 30),
      nome_normalizado TEXT NOT NULL,
      padrao INTEGER NOT NULL DEFAULT 0 CONSTRAINT padrao_valido CHECK (padrao IN (0, 1)),
      limite_tipo TEXT CONSTRAINT limite_tipo_valido
        CHECK (limite_tipo IS NULL OR limite_tipo IN ('valor', 'percentual_renda')),
      limite_centavos INTEGER CONSTRAINT limite_centavos_valido
        CHECK (
          limite_centavos IS NULL
          OR (typeof(limite_centavos) = 'integer' AND limite_centavos > 0 AND limite_centavos <= 99999999999)
        ),
      limite_percentual_centesimos INTEGER CONSTRAINT limite_percentual_valido
        CHECK (
          limite_percentual_centesimos IS NULL
          OR (
            typeof(limite_percentual_centesimos) = 'integer'
            AND limite_percentual_centesimos > 0
            AND limite_percentual_centesimos <= ${LIMITE_PERCENTUAL_MAX}
          )
        ),
      sync_status TEXT NOT NULL DEFAULT 'pendente'
        CONSTRAINT sync_status_valido CHECK (sync_status IN ('pendente', 'sincronizado')),
      excluido_em TEXT,
      criado_em TEXT NOT NULL,
      atualizado_em TEXT NOT NULL,
      -- Coerência entre tipo e coluna de limite. O CASE avalia explicitamente todas as
      -- combinações e termina em ELSE 0: cada ramo usa IS NULL/IS NOT NULL (resultado
      -- sempre 0 ou 1, nunca NULL), então combinação inválida não escapa do CHECK.
      -- Constraint de TABELA: precisa vir depois de todas as definições de colunas.
      CONSTRAINT limite_coerente CHECK (
        CASE
          WHEN limite_tipo IS NULL
            THEN (limite_centavos IS NULL AND limite_percentual_centesimos IS NULL)
          WHEN limite_tipo = 'valor'
            THEN (limite_centavos IS NOT NULL AND limite_percentual_centesimos IS NULL)
          WHEN limite_tipo = 'percentual_renda'
            THEN (limite_centavos IS NULL AND limite_percentual_centesimos IS NOT NULL)
          ELSE 0
        END
      )
    );
  `;

/**
 * DDL da tabela despesas (UC02), reutilizável na migração 004.
 * Mantém as mesmas colunas, constraints e FK do DDL_ESQUEMA.
 */
export const DDL_TABELA_DESPESAS = `CREATE TABLE IF NOT EXISTS despesas (
      id TEXT PRIMARY KEY NOT NULL,
      valor_centavos INTEGER NOT NULL CHECK (valor_centavos > 0),
      data TEXT NOT NULL,
      titulo TEXT NOT NULL,
      descricao TEXT,
      categoria_id TEXT,
      fixa_ou_variavel TEXT CHECK (
        fixa_ou_variavel IS NULL OR
        fixa_ou_variavel IN ('fixa', 'variavel')
      ),
      essencial INTEGER CHECK (
        essencial IS NULL OR essencial IN (0, 1)
      ),
      recorrencia_id TEXT REFERENCES recorrencias(id),
      sync_status TEXT NOT NULL DEFAULT 'pendente',
      excluido_em TEXT,
      criado_em TEXT NOT NULL,
      atualizado_em TEXT NOT NULL
    );`;

/**
 * Índices da tabela despesas (UC02), reutilizáveis na migração 004.
 * Cada item é uma instrução completa.
 */
export const DDL_INDICES_DESPESAS = [
  'CREATE INDEX IF NOT EXISTS idx_despesas_data ON despesas(data);',
  `CREATE INDEX IF NOT EXISTS idx_despesas_categoria_data
      ON despesas(categoria_id, data);`,
  `CREATE INDEX IF NOT EXISTS idx_despesas_recorrencia
      ON despesas(recorrencia_id);`,
  `CREATE INDEX IF NOT EXISTS idx_despesas_sync
      ON despesas(sync_status);`,
] as const;

const RECORRENCIAS_V4 = `CREATE TABLE IF NOT EXISTS recorrencias (
      id TEXT PRIMARY KEY NOT NULL,
      tipo TEXT NOT NULL DEFAULT 'receita'
        CHECK (tipo IN ('receita', 'despesa')),
      intervalo INTEGER NOT NULL CHECK (intervalo > 0),
      unidade TEXT NOT NULL CHECK (unidade IN ('dia','mes','ano')),
      inicio TEXT NOT NULL,
      termino TEXT,
      ativa INTEGER NOT NULL DEFAULT 1,
      valor_centavos INTEGER NOT NULL,
      titulo TEXT NOT NULL,
      descricao TEXT,
      categoria_id TEXT,
      fixa_ou_variavel TEXT CHECK (
        fixa_ou_variavel IS NULL OR
        fixa_ou_variavel IN ('fixa', 'variavel')
      ),
      essencial INTEGER CHECK (
        essencial IS NULL OR essencial IN (0, 1)
      ),
      sync_status TEXT NOT NULL DEFAULT 'pendente',
      atualizado_em TEXT NOT NULL
    );`;

/** Forma v5: a coluna de tombstone é acrescentada ao final, como no ALTER TABLE. */
export const DDL_RECORRENCIAS_V5 = `CREATE TABLE IF NOT EXISTS recorrencias (
      id TEXT PRIMARY KEY NOT NULL,
      tipo TEXT NOT NULL DEFAULT 'receita'
        CHECK (tipo IN ('receita', 'despesa')),
      intervalo INTEGER NOT NULL CHECK (intervalo > 0),
      unidade TEXT NOT NULL CHECK (unidade IN ('dia','mes','ano')),
      inicio TEXT NOT NULL,
      termino TEXT,
      ativa INTEGER NOT NULL DEFAULT 1,
      valor_centavos INTEGER NOT NULL,
      titulo TEXT NOT NULL,
      descricao TEXT,
      categoria_id TEXT,
      fixa_ou_variavel TEXT CHECK (
        fixa_ou_variavel IS NULL OR
        fixa_ou_variavel IN ('fixa', 'variavel')
      ),
      essencial INTEGER CHECK (
        essencial IS NULL OR essencial IN (0, 1)
      ),
      sync_status TEXT NOT NULL DEFAULT 'pendente',
      atualizado_em TEXT NOT NULL,
      excluido_em TEXT
    );`;

const DDL_ESQUEMA_BASE = (recorrencias: string) => `
    ${recorrencias}

    CREATE TABLE IF NOT EXISTS receitas (
      id TEXT PRIMARY KEY NOT NULL,
      valor_centavos INTEGER NOT NULL CHECK (valor_centavos > 0),
      data TEXT NOT NULL,
      titulo TEXT NOT NULL,
      descricao TEXT,
      recorrencia_id TEXT REFERENCES recorrencias(id),
      sync_status TEXT NOT NULL DEFAULT 'pendente',
      excluido_em TEXT,
      criado_em TEXT NOT NULL,
      atualizado_em TEXT NOT NULL
    );

    ${DDL_TABELA_DESPESAS}

    CREATE INDEX IF NOT EXISTS idx_receitas_data ON receitas(data);
    CREATE INDEX IF NOT EXISTS idx_receitas_recorrencia ON receitas(recorrencia_id);
    CREATE INDEX IF NOT EXISTS idx_receitas_sync ON receitas(sync_status);

    ${DDL_TABELA_CATEGORIAS('categorias')}

    CREATE UNIQUE INDEX IF NOT EXISTS idx_categorias_nome_unico
      ON categorias(nome_normalizado) WHERE excluido_em IS NULL;
    CREATE INDEX IF NOT EXISTS idx_categorias_sync ON categorias(sync_status);

    ${DDL_INDICES_DESPESAS.join('\n    ')}
  `;

/** Forma histórica v4, preservada para as migrations 001–004. */
export const DDL_ESQUEMA = DDL_ESQUEMA_BASE(RECORRENCIAS_V4);

/** Forma v5, preservada para migrations e testes históricos. */
export const DDL_ESQUEMA_V5 = DDL_ESQUEMA_BASE(DDL_RECORRENCIAS_V5);

/**
 * Estado local explícito da categoria (v6).
 * - `semeadura`: padrão recém-criada, nunca editada nem reconciliada com a nuvem.
 * - `editado`: alteração local ainda não confirmada pela nuvem.
 * - `sincronizado`: o conteúdo local corresponde ao último estado remoto confirmado.
 *
 * Fica em tabela própria para não alterar a tabela `categorias` já existente e
 * para permitir migração aditiva, sem reconstrução nem perda de referências.
 */
export const DDL_TABELA_CATEGORIA_ESTADO = `
    CREATE TABLE IF NOT EXISTS categorias_estado (
      categoria_id TEXT PRIMARY KEY NOT NULL,
      estado_local TEXT NOT NULL DEFAULT 'editado'
        CONSTRAINT estado_local_valido
        CHECK (estado_local IN ('semeadura', 'editado', 'sincronizado'))
    );
  `;

/**
 * Fila durável de restauração adiada. Registros remotos cuja categoria ainda
 * não pôde ser resolvida ficam aqui, com o payload original, até que o vínculo
 * seja resolvido. Nunca são gravados como "Sem categoria" por falta de vínculo.
 */
export const DDL_TABELA_RESTAURACAO_PENDENTE = `
    CREATE TABLE IF NOT EXISTS restauracao_pendente (
      tipo TEXT NOT NULL
        CONSTRAINT tipo_pendente_valido
        CHECK (tipo IN ('categoria', 'despesa', 'recorrencia')),
      id TEXT NOT NULL,
      categoria_id TEXT,
      motivo TEXT NOT NULL,
      payload TEXT NOT NULL,
      atualizado_em TEXT NOT NULL,
      registrado_em TEXT NOT NULL,
      PRIMARY KEY (tipo, id)
    );
  `;

export const DDL_INDICES_V6 = [
  `CREATE INDEX IF NOT EXISTS idx_restauracao_pendente_categoria
     ON restauracao_pendente(categoria_id);`,
  `CREATE INDEX IF NOT EXISTS idx_restauracao_pendente_tipo
     ON restauracao_pendente(tipo);`,
] as const;

/** Forma atual v6: acrescenta estado local e fila de restauração adiada. */
export const DDL_ESQUEMA_V6 = `
    ${DDL_ESQUEMA_V5}

    ${DDL_TABELA_CATEGORIA_ESTADO}

    ${DDL_TABELA_RESTAURACAO_PENDENTE}

    ${DDL_INDICES_V6.join('\n    ')}
  `;

/**
 * Tabela de metas (UC12).
 * Valores monetários em centavos inteiros (RNF07); o prazo é uma data ISO
 * validada no calendário pelo próprio SQLite. A situação/progresso não é
 * persistida: depende do cálculo e da decisão pendente da issue #106.
 */
export const DDL_TABELA_METAS = `
    CREATE TABLE IF NOT EXISTS metas (
      id TEXT PRIMARY KEY NOT NULL,
      objetivo TEXT NOT NULL
        CONSTRAINT objetivo_valido CHECK (length(trim(objetivo)) BETWEEN 1 AND 80),
      tipo TEXT NOT NULL
        CONSTRAINT tipo_valido CHECK (tipo IN ('gasto', 'investimento')),
      valor_alvo_centavos INTEGER NOT NULL
        CONSTRAINT valor_alvo_valido CHECK (
          typeof(valor_alvo_centavos) = 'integer'
          AND valor_alvo_centavos > 0
          AND valor_alvo_centavos <= 99999999999
        ),
      prazo TEXT NOT NULL
        CONSTRAINT prazo_valido CHECK (
          prazo GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'
          AND date(prazo) = prazo
        ),
      sync_status TEXT NOT NULL DEFAULT 'pendente'
        CONSTRAINT sync_status_valido CHECK (sync_status IN ('pendente', 'sincronizado')),
      excluido_em TEXT
        CONSTRAINT excluido_em_valido CHECK (excluido_em IS NULL OR length(excluido_em) > 0),
      criado_em TEXT NOT NULL,
      atualizado_em TEXT NOT NULL
    );
  `;

export const DDL_INDICES_METAS = [
  `CREATE INDEX IF NOT EXISTS idx_metas_prazo
     ON metas(prazo) WHERE excluido_em IS NULL;`,
  'CREATE INDEX IF NOT EXISTS idx_metas_sync ON metas(sync_status);',
] as const;

/**
 * DDL da tabela de metas final (UC12 + issue #106).
 *
 * `inicio` e `categoria_id` são anuláveis para acomodar registros legados sem
 * backfill fictício. A coerência por tipo é garantida por CHECK de tabela:
 * - gasto: sem valor acumulado;
 * - investimento: sem categoria e com valor/data ambos nulos ou ambos
 *   preenchidos.
 */
export const ddlTabelaMetasV9 = (tabela: string) => `
    CREATE TABLE IF NOT EXISTS ${tabela} (
      id TEXT PRIMARY KEY NOT NULL,
      objetivo TEXT NOT NULL
        CONSTRAINT objetivo_valido CHECK (length(trim(objetivo)) BETWEEN 1 AND 80),
      tipo TEXT NOT NULL
        CONSTRAINT tipo_valido CHECK (tipo IN ('gasto', 'investimento')),
      valor_alvo_centavos INTEGER NOT NULL
        CONSTRAINT valor_alvo_valido CHECK (
          typeof(valor_alvo_centavos) = 'integer'
          AND valor_alvo_centavos > 0
          AND valor_alvo_centavos <= 99999999999
        ),
      prazo TEXT NOT NULL
        CONSTRAINT prazo_valido CHECK (
          prazo GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'
          AND date(prazo) = prazo
        ),
      inicio TEXT
        CONSTRAINT inicio_valido CHECK (
          inicio IS NULL OR (
            inicio GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'
            AND date(inicio) = inicio
          )
        ),
      categoria_id TEXT
        CONSTRAINT categoria_id_valido CHECK (
          categoria_id IS NULL OR length(categoria_id) > 0
        ),
      valor_acumulado_centavos INTEGER
        CONSTRAINT valor_acumulado_valido CHECK (
          valor_acumulado_centavos IS NULL OR (
            typeof(valor_acumulado_centavos) = 'integer'
            AND valor_acumulado_centavos >= 0
            AND valor_acumulado_centavos <= 99999999999
          )
        ),
      valor_acumulado_atualizado_em TEXT
        CONSTRAINT valor_acumulado_atualizado_valido CHECK (
          valor_acumulado_atualizado_em IS NULL
          OR length(valor_acumulado_atualizado_em) > 0
        ),
      sync_status TEXT NOT NULL DEFAULT 'pendente'
        CONSTRAINT sync_status_valido CHECK (sync_status IN ('pendente', 'sincronizado')),
      excluido_em TEXT
        CONSTRAINT excluido_em_valido CHECK (excluido_em IS NULL OR length(excluido_em) > 0),
      criado_em TEXT NOT NULL,
      atualizado_em TEXT NOT NULL,
      CONSTRAINT inicio_coerente CHECK (inicio IS NULL OR inicio <= prazo),
      CONSTRAINT meta_coerente CHECK (
        CASE
          WHEN tipo = 'gasto' THEN (
            valor_acumulado_centavos IS NULL
            AND valor_acumulado_atualizado_em IS NULL
          )
          WHEN tipo = 'investimento' THEN (
            categoria_id IS NULL
            AND (
              (valor_acumulado_centavos IS NULL AND valor_acumulado_atualizado_em IS NULL)
              OR
              (valor_acumulado_centavos IS NOT NULL AND valor_acumulado_atualizado_em IS NOT NULL)
            )
          )
          ELSE 0
        END
      )
    );
  `;

export const DDL_TABELA_METAS_V9 = ddlTabelaMetasV9('metas');

export const DDL_INDICES_METAS_V9 = [
  ...DDL_INDICES_METAS,
  `CREATE INDEX IF NOT EXISTS idx_metas_categoria
     ON metas(categoria_id) WHERE excluido_em IS NULL;`,
] as const;

/** Forma final (v10): extensão da UC12 para metas de gasto e investimento. */
export const DDL_ESQUEMA_V9 = `
    ${DDL_ESQUEMA_V6}

    ${DDL_TABELA_METAS_V9}

    ${DDL_INDICES_METAS_V9.join('\n    ')}
  `;

/**
 * Migração 011: metadados de merge por campo. A base local guarda a última
 * versão sincronizada (`base_sincronizacao`), um relógio lógico global
 * (`revisao`) e a revisão de cada campo alterado (`campos_revisao`).
 * Colunas anuláveis/default preservam bancos e registros legados.
 */
export const DDL_COLUNAS_REVISAO_METAS = [
  'ALTER TABLE metas ADD COLUMN revisao INTEGER NOT NULL DEFAULT 0 CHECK (revisao >= 0);',
  "ALTER TABLE metas ADD COLUMN campos_revisao TEXT NOT NULL DEFAULT '{}';",
  'ALTER TABLE metas ADD COLUMN base_sincronizacao TEXT;',
] as const;

/** Triggers de faixa percentual (definitiva 1%–100%). */
export const TRIGGERS_PERCENTUAL = [
  'trg_categorias_percentual_insert',
  'trg_categorias_percentual_update',
] as const;

export const DDL_TRIGGER_PERCENTUAL = `
    CREATE TRIGGER IF NOT EXISTS trg_categorias_percentual_insert
    BEFORE INSERT ON categorias
    WHEN NEW.limite_tipo = 'percentual_renda'
      AND typeof(NEW.limite_percentual_centesimos) = 'integer'
      AND (
        NEW.limite_percentual_centesimos < ${PERCENTUAL_MIN_CENTESIMOS}
        OR NEW.limite_percentual_centesimos > ${PERCENTUAL_MAX_CENTESIMOS}
      )
    BEGIN
      SELECT RAISE(ABORT, 'limite_percentual_faixa');
    END;

    CREATE TRIGGER IF NOT EXISTS trg_categorias_percentual_update
    BEFORE UPDATE OF limite_tipo, limite_percentual_centesimos ON categorias
    WHEN NEW.limite_tipo = 'percentual_renda'
      AND typeof(NEW.limite_percentual_centesimos) = 'integer'
      AND (
        NEW.limite_percentual_centesimos < ${PERCENTUAL_MIN_CENTESIMOS}
        OR NEW.limite_percentual_centesimos > ${PERCENTUAL_MAX_CENTESIMOS}
      )
    BEGIN
      SELECT RAISE(ABORT, 'limite_percentual_faixa');
    END;
  `;

/** UC05: emitido_em nulo representa uma notificação ainda pendente no aparelho. */
export const DDL_ALERTAS = `
  CREATE TABLE IF NOT EXISTS alertas (
    tipo TEXT NOT NULL CHECK (tipo IN ('aproximacao', 'ultrapassagem')),
    ref_id TEXT NOT NULL,
    periodo TEXT NOT NULL,
    categoria_nome TEXT NOT NULL,
    gasto_centavos INTEGER NOT NULL CHECK (gasto_centavos > 0),
    limite_centavos INTEGER NOT NULL CHECK (limite_centavos > 0),
    emitido_em TEXT,
    sync_status TEXT NOT NULL DEFAULT 'pendente'
      CHECK (sync_status IN ('pendente', 'sincronizado')),
    proprietario_uid TEXT,
    PRIMARY KEY (tipo, ref_id, periodo)
  );
`;

export const DDL_PREFERENCIAS_ALERTAS_V8 = `
  CREATE TABLE IF NOT EXISTS preferencias_alertas (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    ativo INTEGER NOT NULL CHECK (ativo IN (0, 1))
  );
`;

export const DDL_PREFERENCIAS_ALERTAS_POR_TIPO = `
  CREATE TABLE IF NOT EXISTS preferencias_alertas_por_tipo (
    tipo TEXT PRIMARY KEY NOT NULL CHECK (tipo IN ('aproximacao', 'ultrapassagem')),
    ativo INTEGER NOT NULL CHECK (ativo IN (0, 1))
  );
`;

export const DDL_SALDO_INICIAL = `
    CREATE TABLE IF NOT EXISTS saldo_inicial (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      valor_centavos INTEGER NOT NULL CHECK (
        typeof(valor_centavos) = 'integer' AND valor_centavos BETWEEN -9007199254740991 AND 9007199254740991
      ),
      mes_referencia TEXT NOT NULL CHECK (
        mes_referencia GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]'
        AND substr(mes_referencia, 1, 4) <> '0000'
        AND substr(mes_referencia, 6, 2) BETWEEN '01' AND '12'
      ),
      sync_status TEXT NOT NULL DEFAULT 'pendente' CHECK (sync_status IN ('pendente', 'sincronizado')),
      revisao INTEGER NOT NULL DEFAULT 0
    );
  `;

export const DDL_SALDO_MENSAL = `
    CREATE TABLE IF NOT EXISTS saldo_inicial (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      mes TEXT NOT NULL,
      valor_centavos INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS alertas_emitidos (
      id TEXT PRIMARY KEY NOT NULL,
      mes TEXT NOT NULL,
      anterior_centavos INTEGER NOT NULL,
      saldo_centavos INTEGER NOT NULL,
      criado_em TEXT NOT NULL,
      lido INTEGER NOT NULL DEFAULT 0,
      sync_status TEXT NOT NULL DEFAULT 'pendente'
    );
  `;

/** Migração 008: numera transições por mês sem alterar os IDs já enviados ao Firestore. */
export const DDL_NUMERAR_ALERTAS = `
  ALTER TABLE alertas_emitidos ADD COLUMN transicao INTEGER NOT NULL DEFAULT 0;
  WITH numerados AS (
    SELECT id, ROW_NUMBER() OVER (PARTITION BY mes ORDER BY criado_em, rowid) AS numero
    FROM alertas_emitidos
  )
  UPDATE alertas_emitidos SET transicao = (
    SELECT numero FROM numerados WHERE numerados.id = alertas_emitidos.id
  );
  CREATE UNIQUE INDEX idx_alertas_mes_transicao ON alertas_emitidos(mes, transicao);
`;

/** UC13 (RN07): histórico de desbloqueios, preservado quando o selo deixa de valer. */
export const DDL_HISTORICO_CONQUISTAS = `
  CREATE TABLE IF NOT EXISTS conquistas_historico (
    chave TEXT PRIMARY KEY NOT NULL,
    data TEXT
  );
`;

/** Esquema completo (PRAGMAs + DDL), mantido para compatibilidade com os testes existentes. */
export const ESQUEMA_SQL = `
    ${PRAGMAS_SQL}

    ${DDL_ESQUEMA_V9}

    ${DDL_COLUNAS_REVISAO_METAS.join('\n    ')}

    ${DDL_TRIGGER_PERCENTUAL}

    ${DDL_ALERTAS}
    ${DDL_PREFERENCIAS_ALERTAS_POR_TIPO}
    ${DDL_SALDO_INICIAL}
    ${DDL_SALDO_MENSAL}

    ${DDL_NUMERAR_ALERTAS}
    ${DDL_HISTORICO_CONQUISTAS}
  `;

export const DDL_PREFERENCIAS_LOCAIS = `
  CREATE TABLE IF NOT EXISTS preferencias_locais (
    chave TEXT PRIMARY KEY NOT NULL,
    valor INTEGER NOT NULL CHECK (valor IN (0, 1))
  );
`;

/** UC14 (RF58, D25): preferências de notificação por dono, com estado de sincronização (RN06, RNF03). */
export const DDL_PREFERENCIAS_NOTIFICACAO = `
  CREATE TABLE IF NOT EXISTS preferencias_notificacao (
    uid TEXT NOT NULL,
    tipo TEXT NOT NULL CHECK (tipo IN ('limite', 'conquistas')),
    ativo INTEGER NOT NULL CHECK (ativo IN (0, 1)),
    atualizado_em TEXT NOT NULL,
    estado_sync TEXT NOT NULL CHECK (estado_sync IN ('local', 'pendente', 'sincronizado', 'erro')),
    PRIMARY KEY (uid, tipo)
  );
`;

/** UC13 (RF46): controle local de emissão da notificação de cada selo. */
export const DDL_CONQUISTAS_EMITIDAS = `
  CREATE TABLE IF NOT EXISTS conquistas_emitidas (
    chave TEXT PRIMARY KEY NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('emitida', 'pendente')),
    criado_em TEXT NOT NULL,
    atualizado_em TEXT NOT NULL
  );
`;
