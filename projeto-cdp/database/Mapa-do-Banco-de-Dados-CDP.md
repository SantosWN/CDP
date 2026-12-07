# CDP (Controle De Despesas) — Mapa e Modelagem do Banco de Dados (v2.0)

Este documento contém a especificação do **Modelo Conceitual**, **Modelo Lógico (pronto para o brModelo)**, **Código SQL DDL (MySQL e SQLite)** e o **Script Python de Inicialização** para o projeto **CDP (Controle De Despesas)**.

---

## 1. Visão Geral da Arquitetura do Banco de Dados

Conforme formalizado nas decisões de arquitetura v2.0 do projeto (ADR-005, ADR-007, ADR-009):
* **Banco de Produção (Nuvem / Render):** MySQL 8.0.
* **Banco Local (Desenvolvimento / Fallback):** SQLite 3.
* **Armazenamento Monetário:** Valores monetários são salvos estritamente como inteiros em centavos na coluna `valor_centavos` (ex: R$ 15,30 = `1530`), prevenindo erros de arredondamento de ponto flutuante.
* **Suporte Offline & Idempotência:** Coluna `uuid_local` (VARCHAR 36) para evitar duplicidades na sincronização da fila offline do IndexedDB com a API/MySQL.

---

## 2. Modelo Conceitual (Entidades e Relacionamentos)

### 📌 Entidades e Cardinalidades:

1. **USUARIO (1) <---> (N) MOVIMENTACAO**
   * *Regra:* Um usuário possui várias movimentações financeiras. Cada movimentação pertence a um único usuário.
   * *Cardinalidade:* (1,1) para (0,N).

2. **CATEGORIA (1) <---> (N) MOVIMENTACAO**
   * *Regra:* Uma categoria pode classificar várias movimentações. Cada movimentação está associada a exatamente uma categoria.
   * *Cardinalidade:* (1,1) para (0,N).

3. **USUARIO (1) <---> (N) CATEGORIA**
   * *Regra:* Um usuário pode criar categorias personalizadas. Categorias padrão do sistema possuem `usuario_id = NULL`.
   * *Cardinalidade:* (0,1) para (0,N).

4. **USUARIO (1) <---> (N) CONTA**
   * *Regra:* Um usuário pode cadastrar várias contas/carteiras (ex: Banco X, Nubank, Carteira Física).
   * *Cardinalidade:* (1,1) para (0,N).

5. **USUARIO (1) <---> (N) META**
   * *Regra:* Um usuário pode definir várias metas financeiras de reserva/orçamento.
   * *Cardinalidade:* (1,1) para (0,N).

---

## 3. Modelo Lógico (Estrutura de Tabelas para o <a href="https://app.brmodeloweb.com/publicview/6b15aaa178aab78e4d159dca">brModelo</a>)

### 📁 Tabela: `usuarios`
* `id` (INT / PK, AUTO_INCREMENT) — Identificador único do usuário.
* `nome` (VARCHAR(100), NOT NULL) — Nome completo de exibição.
* `email` (VARCHAR(150), UNIQUE, NOT NULL) — E-mail de acesso.
* `senha_hash` (VARCHAR(255), NOT NULL) — Hash da senha (bcrypt).
* `criado_em` (DATETIME / TIMESTAMP, DEFAULT CURRENT_TIMESTAMP).
* `atualizado_em` (DATETIME / TIMESTAMP).

### 📁 Tabela: `categorias`
* `id` (INT / PK, AUTO_INCREMENT) — Identificador da categoria.
* `usuario_id` (INT / FK -> `usuarios.id`, NULLABLE) — NULL para categorias globais do sistema.
* `nome` (VARCHAR(50), NOT NULL) — Nome da categoria (ex: Alimentação, Moradia, Salário).
* `tipo` (VARCHAR(10), NOT NULL) — 'receita' ou 'despesa'.
* `icone` (VARCHAR(50)) — Nome do ícone visual.
* `cor` (VARCHAR(10)) — Código HEX da cor.
* `criado_em` (DATETIME / TIMESTAMP).

### 📁 Tabela: `movimentacoes`
* `id` (INT / PK, AUTO_INCREMENT) — Identificador único da transação no banco.
* `uuid_local` (VARCHAR(36), UNIQUE, NULLABLE) — Chave UUID temporária gerada no cliente (IndexedDB) para sincronização offline idempotente.
* `usuario_id` (INT / FK -> `usuarios.id`, NOT NULL) — Chave do usuário proprietário.
* `categoria_id` (INT / FK -> `categorias.id`, NOT NULL) — Chave da categoria.
* `descricao` (VARCHAR(255), NOT NULL) — Descrição da transação.
* `valor_centavos` (BIGINT, NOT NULL) — Valor numérico inteiro em centavos.
* `tipo` (VARCHAR(10), NOT NULL) — 'receita' ou 'despesa'.
* `data_movimentacao` (DATE, NOT NULL) — Data da movimentação.
* `status_sincronizacao` (VARCHAR(20), DEFAULT 'sincronizado') — 'sincronizado' ou 'pendente'.
* `criado_em` (DATETIME / TIMESTAMP).
* `atualizado_em` (DATETIME / TIMESTAMP).

### 📁 Tabela: `contas`
* `id` (INT / PK, AUTO_INCREMENT) — Identificador da conta.
* `usuario_id` (INT / FK -> `usuarios.id`, NOT NULL) — Proprietário da conta.
* `nome_banco` (VARCHAR(100), NOT NULL) — Instituição financeira ou carteira.
* `saldo_inicial_centavos` (BIGINT, DEFAULT 0) — Saldo inicial cadastrado.
* `tipo_conta` (VARCHAR(50)) — 'corrente', 'poupanca', 'carteira', 'investimento'.
* `criado_em` (DATETIME / TIMESTAMP).

### 📁 Tabela: `metas`
* `id` (INT / PK, AUTO_INCREMENT) — Identificador da meta.
* `usuario_id` (INT / FK -> `usuarios.id`, NOT NULL) — Proprietário da meta.
* `descricao` (VARCHAR(150), NOT NULL) — Nome da meta (ex: Reserva de Emergência).
* `valor_alvo_centavos` (BIGINT, NOT NULL) — Objetivo financeiro em centavos.
* `valor_atual_centavos` (BIGINT, DEFAULT 0) — Progresso acumulado.
* `data_limite` (DATE) — Data limite para atingir a meta.
* `criado_em` (DATETIME / TIMESTAMP).

---

## 4. Diagrama Textual / Mapa de Blocos Relacional (ASCII)

```text
  +-------------------------------------------------+
  |                    USUARIOS                     |
  +-------------------------------------------------+
  | PK  id                  : INT AUTO_INCREMENT    |
  |     nome                : VARCHAR(100)          |
  | U   email               : VARCHAR(150)          |
  |     senha_hash          : VARCHAR(255)          |
  |     criado_em           : TIMESTAMP             |
  +-------------------------------------------------+
         | 1                                 | 1
         |                                   |
         | N (FK: usuario_id)                | N (FK: usuario_id)
         v                                   v
  +-----------------------+           +-----------------------+
  |      CATEGORIAS       |           |        CONTAS         |
  +-----------------------+           +-----------------------+
  | PK  id       : INT    |           | PK  id       : INT    |
  | FK  usuario_id: INT(N)|           | FK  usuario_id: INT   |
  |     nome     : VARCHAR|           |     nome_banco: VARCHAR|
  |     tipo     : VARCHAR|           |     saldo_inicial:INT |
  +-----------------------+           +-----------------------+
         | 1                                 |
         |                                   | 1
         | N (FK: categoria_id)              | N (FK: usuario_id)
         v                                   v
  +-------------------------------------------------+
  |                  MOVIMENTACOES                  |
  +-------------------------------------------------+
  | PK  id                  : INT AUTO_INCREMENT    |
  | U   uuid_local          : VARCHAR(36)           |
  | FK  usuario_id          : INT NOT NULL          |
  | FK  categoria_id        : INT NOT NULL          |
  |     descricao           : VARCHAR(255)          |
  |     valor_centavos      : BIGINT NOT NULL       |
  |     tipo                : VARCHAR(10) NOT NULL  |
  |     data_movimentacao   : DATE NOT NULL         |
  |     status_sincronizacao: VARCHAR(20)           |
  |     criado_em           : TIMESTAMP             |
  +-------------------------------------------------+
```

---

## 5. Código SQL DDL Completo (MySQL 8.0 & SQLite)

### 🐬 Código SQL para MySQL (Nuvem / Render)

```sql
-- Criar Banco de Dados (MySQL)
CREATE DATABASE IF NOT EXISTS cdp_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE cdp_db;

-- 1. Tabela de Usuários
CREATE TABLE IF NOT EXISTS usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    senha_hash VARCHAR(255) NOT NULL,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 2. Tabela de Categorias
CREATE TABLE IF NOT EXISTS categorias (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NULL,
    nome VARCHAR(50) NOT NULL,
    tipo ENUM('receita', 'despesa') NOT NULL,
    icone VARCHAR(50) DEFAULT 'tag',
    cor VARCHAR(10) DEFAULT '#6c757d',
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 3. Tabela de Movimentações (Finanças)
CREATE TABLE IF NOT EXISTS movimentacoes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    uuid_local VARCHAR(36) UNIQUE NULL,
    usuario_id INT NOT NULL,
    categoria_id INT NOT NULL,
    descricao VARCHAR(255) NOT NULL,
    valor_centavos BIGINT NOT NULL,
    tipo ENUM('receita', 'despesa') NOT NULL,
    data_movimentacao DATE NOT NULL,
    status_sincronizacao VARCHAR(20) DEFAULT 'sincronizado',
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
    FOREIGN KEY (categoria_id) REFERENCES categorias(id) ON DELETE RESTRICT
) ENGINE=InnoDB;

-- 4. Tabela de Contas
CREATE TABLE IF NOT EXISTS contas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    nome_banco VARCHAR(100) NOT NULL,
    saldo_inicial_centavos BIGINT DEFAULT 0,
    tipo_conta VARCHAR(50) DEFAULT 'corrente',
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 5. Tabela de Metas
CREATE TABLE IF NOT EXISTS metas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    descricao VARCHAR(150) NOT NULL,
    valor_alvo_centavos BIGINT NOT NULL,
    valor_atual_centavos BIGINT DEFAULT 0,
    data_limite DATE NULL,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Índices de Desempenho (RNF04)
CREATE INDEX idx_movimentacoes_usuario_data ON movimentacoes(usuario_id, data_movimentacao);
CREATE INDEX idx_movimentacoes_categoria ON movimentacoes(categoria_id);
CREATE INDEX idx_categorias_usuario ON categorias(usuario_id);

-- Inserção de Categorias Padrão do Sistema
INSERT INTO categorias (usuario_id, nome, tipo, icone, cor) VALUES
(NULL, 'Alimentação', 'despesa', 'utensils', '#e74c3c'),
(NULL, 'Transporte', 'despesa', 'car', '#3498db'),
(NULL, 'Moradia', 'despesa', 'home', '#f39c12'),
(NULL, 'Saúde', 'despesa', 'heartbeat', '#2ecc71'),
(NULL, 'Lazer', 'despesa', 'gamepad', '#9b59b6'),
(NULL, 'Salário', 'receita', 'money-bill-wave', '#27ae60'),
(NULL, 'Investimentos', 'receita', 'chart-line', '#2980b9'),
(NULL, 'Outros', 'receita', 'plus-circle', '#95a5a6');
```

---

### 📦 Código SQL para SQLite 3 (Desenvolvimento Local)

```sql
-- Habilitar suporte a Chaves Estrangeiras no SQLite
PRAGMA foreign_keys = ON;

-- 1. Tabela de Usuários
CREATE TABLE IF NOT EXISTS usuarios (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    senha_hash TEXT NOT NULL,
    criado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
    atualizado_em DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 2. Tabela de Categorias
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

-- 3. Tabela de Movimentações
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

-- 4. Tabela de Contas
CREATE TABLE IF NOT EXISTS contas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    usuario_id INTEGER NOT NULL,
    nome_banco TEXT NOT NULL,
    saldo_inicial_centavos INTEGER DEFAULT 0,
    tipo_conta TEXT DEFAULT 'corrente',
    criado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);

-- 5. Tabela de Metas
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

-- Índices de Desempenho no SQLite
CREATE INDEX IF NOT EXISTS idx_mov_user_date ON movimentacoes(usuario_id, data_movimentacao);
CREATE INDEX IF NOT EXISTS idx_mov_cat ON movimentacoes(categoria_id);
```

---

## 6. Script Python de Inicialização do Banco Local (SQLite)

Você pode salvar e executar este script em Python dentro do seu projeto para criar automaticamente o arquivo do banco de dados `cdp_local.db` com todas as tabelas e dados padrão.

```python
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
```

---

## 7. Estrutura de Arquivos no Repositório

Conforme visualizado na estrutura do projeto (`estrutura1.png` e `estrutura2.png`), os arquivos de banco de dados devem ser organizados da seguinte forma:

```text
projeto-cdp/
├── docs/
│   ├── Arquitetura/
│   │   └── Mapa-do-Banco-de-Dados-CDP.md
│   └── BancoDeDados/
│       └── schema.sql
├── database/ (ou backend/database/)
│   ├── init_db.py
│   └── cdp_local.db (gerado ao rodar o script Python)
```
