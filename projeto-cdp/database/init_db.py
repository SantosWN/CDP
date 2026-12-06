import sqlite3
import os

DB_NAME = "cdp_local.db"

def init_database():
    print(f"[CDP] Inicializando banco de dados SQLite local: {DB_NAME}...")
    conn = sqlite3.connect(DB_NAME)
    cursor = conn.cursor()
    
    # Habilitar Chaves Estrangeiras
    cursor.execute("PRAGMA foreign_keys = ON;")
    
    # DDL das tabelas
    schema_sql = '''
    CREATE TABLE IF NOT EXISTS usuarios (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        senha_hash TEXT NOT NULL,
        criado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
        atualizado_em DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS categorias (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        usuario_id INTEGER NULL,
        nome TEXT NOT NULL,
        tipo TEXT CHECK(tipo IN ('receita', 'despesa')) NOT NULL,
        icone TEXT DEFAULT 'tag',
        cor TEXT DEFAULT '#6c757d',
        criado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS movimentacoes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        uuid_local TEXT UNIQUE NULL,
        usuario_id INTEGER NOT NULL,
        categoria_id INTEGER NOT NULL,
        descricao TEXT NOT NULL,
        valor_centavos INTEGER NOT NULL,
        tipo TEXT CHECK(tipo IN ('receita', 'despesa')) NOT NULL,
        data_movimentacao DATE NOT NULL,
        status_sincronizacao TEXT DEFAULT 'sincronizado',
        criado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
        atualizado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
        FOREIGN KEY (categoria_id) REFERENCES categorias(id) ON DELETE RESTRICT
    );

    CREATE TABLE IF NOT EXISTS contas (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        usuario_id INTEGER NOT NULL,
        nome_banco TEXT NOT NULL,
        saldo_inicial_centavos INTEGER DEFAULT 0,
        tipo_conta TEXT DEFAULT 'corrente',
        criado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS metas (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        usuario_id INTEGER NOT NULL,
        descricao TEXT NOT NULL,
        valor_alvo_centavos INTEGER NOT NULL,
        valor_atual_centavos INTEGER DEFAULT 0,
        data_limite DATE NULL,
        criado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
    );

    CREATE INDEX IF NOT EXISTS idx_mov_user_date ON movimentacoes(usuario_id, data_movimentacao);
    CREATE INDEX IF NOT EXISTS idx_mov_cat ON movimentacoes(categoria_id);
    '''
    
    cursor.executescript(schema_sql)
    
    # Inserir categorias padrão se a tabela estiver vazia
    cursor.execute("SELECT COUNT(*) FROM categorias WHERE usuario_id IS NULL;")
    count = cursor.fetchone()[0]
    
    if count == 0:
        categorias_padrao = [
            (None, 'Alimentação', 'despesa', 'utensils', '#e74c3c'),
            (None, 'Transporte', 'despesa', 'car', '#3498db'),
            (None, 'Moradia', 'despesa', 'home', '#f39c12'),
            (None, 'Saúde', 'despesa', 'heartbeat', '#2ecc71'),
            (None, 'Lazer', 'despesa', 'gamepad', '#9b59b6'),
            (None, 'Salário', 'receita', 'money-bill-wave', '#27ae60'),
            (None, 'Investimentos', 'receita', 'chart-line', '#2980b9'),
            (None, 'Outros', 'receita', 'plus-circle', '#95a5a6')
        ]
        cursor.executemany(
            "INSERT INTO categorias (usuario_id, nome, tipo, icone, cor) VALUES (?, ?, ?, ?, ?)",
            categorias_padrao
        )
        print("[CDP] Categorias padrão inseridas com sucesso!")

    conn.commit()
    conn.close()
    print("[CDP] Banco de dados SQLite criado e pronto para uso!")

if __name__ == "__main__":
    init_database()
