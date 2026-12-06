-- ==============================================================================
-- CDP (Controle De Despesas) — Schema DDL Relacional (v2.0)
-- Arquitetura Híbrida: MySQL 8.0 (Nuvem / Render) & SQLite 3 (Desenvolvimento Local)
-- ==============================================================================

-- ------------------------------------------------------------------------------
-- 1. TABELA DE USUÁRIOS
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS usuarios (
    id INTEGER PRIMARY KEY AUTOINCREMENT, -- No MySQL use: INT AUTO_INCREMENT
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    senha_hash VARCHAR(255) NOT NULL,
    criado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
    atualizado_em DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- ------------------------------------------------------------------------------
-- 2. TABELA DE CATEGORIAS
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS categorias (
    id INTEGER PRIMARY KEY AUTOINCREMENT, -- No MySQL use: INT AUTO_INCREMENT
    usuario_id INTEGER NULL,              -- NULL = Categoria global padrão do sistema
    nome VARCHAR(50) NOT NULL,
    tipo VARCHAR(10) NOT NULL,            -- 'receita' ou 'despesa'
    icone VARCHAR(50) DEFAULT 'tag',
    cor VARCHAR(10) DEFAULT '#6c757d',
    criado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);

-- ------------------------------------------------------------------------------
-- 3. TABELA DE MOVIMENTAÇÕES FINANCEIRAS
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS movimentacoes (
    id INTEGER PRIMARY KEY AUTOINCREMENT, -- No MySQL use: INT AUTO_INCREMENT
    uuid_local VARCHAR(36) UNIQUE NULL,   -- UUID do cliente (IndexedDB) para idempotência
    usuario_id INTEGER NOT NULL,
    categoria_id INTEGER NOT NULL,
    descricao VARCHAR(255) NOT NULL,
    valor_centavos BIGINT NOT NULL,       -- Valor em centavos (ex: R$ 15,30 = 1530)
    tipo VARCHAR(10) NOT NULL,            -- 'receita' ou 'despesa'
    data_movimentacao DATE NOT NULL,
    status_sincronizacao VARCHAR(20) DEFAULT 'sincronizado',
    criado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
    atualizado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
    FOREIGN KEY (categoria_id) REFERENCES categorias(id) ON DELETE RESTRICT
);

-- ------------------------------------------------------------------------------
-- 4. TABELA DE CONTAS E CARTEIRAS
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS contas (
    id INTEGER PRIMARY KEY AUTOINCREMENT, -- No MySQL use: INT AUTO_INCREMENT
    usuario_id INTEGER NOT NULL,
    nome_banco VARCHAR(100) NOT NULL,
    saldo_inicial_centavos BIGINT DEFAULT 0,
    tipo_conta VARCHAR(50) DEFAULT 'corrente',
    criado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);

-- ------------------------------------------------------------------------------
-- 5. TABELA DE METAS FINANCEIRAS
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS metas (
    id INTEGER PRIMARY KEY AUTOINCREMENT, -- No MySQL use: INT AUTO_INCREMENT
    usuario_id INTEGER NOT NULL,
    descricao VARCHAR(150) NOT NULL,
    valor_alvo_centavos BIGINT NOT NULL,
    valor_atual_centavos BIGINT DEFAULT 0,
    data_limite DATE NULL,
    criado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);

-- ------------------------------------------------------------------------------
-- ÍNDICES DE DESEMPENHO (RNF04)
-- ------------------------------------------------------------------------------
CREATE INDEX IF NOT EXISTS idx_mov_user_date ON movimentacoes(usuario_id, data_movimentacao);
CREATE INDEX IF NOT EXISTS idx_mov_cat ON movimentacoes(categoria_id);
