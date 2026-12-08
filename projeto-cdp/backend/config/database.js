const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

dotenv.config();

// Seleção do driver de banco de dados.
// O sistema suporta SQLite e MySQL.
// A escolha é feita pela variável DB_DRIVER do ambiente.
// Caso não seja informada, utiliza SQLite como padrão.
const driver = process.env.DB_DRIVER || 'sqlite';

let pool = null;
let sqliteDb = null;
let isInitializing = null;

const CATEGORIAS_PADRAO = [
  { nome: 'Alimentação', tipo: 'despesa', icone: 'utensils', cor: '#e74c3c' },
  { nome: 'Transporte', tipo: 'despesa', icone: 'car', cor: '#3498db' },
  { nome: 'Moradia', tipo: 'despesa', icone: 'home', cor: '#f39c12' },
  { nome: 'Saúde', tipo: 'despesa', icone: 'heartbeat', cor: '#2ecc71' },
  { nome: 'Lazer', tipo: 'despesa', icone: 'gamepad', cor: '#9b59b6' },
  { nome: 'Salário', tipo: 'receita', icone: 'money-bill-wave', cor: '#27ae60' },
  { nome: 'Investimentos', tipo: 'receita', icone: 'chart-line', cor: '#2980b9' },
  { nome: 'Outros', tipo: 'receita', icone: 'plus-circle', cor: '#95a5a6' },
];

async function ensureSchema() {
  if (driver === 'mysql') {
    await query(`
      CREATE TABLE IF NOT EXISTS usuarios (
        id INT AUTO_INCREMENT PRIMARY KEY,
        nome VARCHAR(100) NOT NULL,
        email VARCHAR(150) NOT NULL UNIQUE,
        senha_hash VARCHAR(255) NOT NULL,
        criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await query(`
      CREATE TABLE IF NOT EXISTS categorias (
        id INT AUTO_INCREMENT PRIMARY KEY,
        usuario_id INT NULL,
        nome VARCHAR(100) NOT NULL,
        tipo VARCHAR(20) NOT NULL,
        icone VARCHAR(50) DEFAULT 'tag',
        cor VARCHAR(20) DEFAULT '#64748b',
        CONSTRAINT fk_cat_usuario FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
      )
    `);

    await query(`
      CREATE TABLE IF NOT EXISTS contas (
        id INT AUTO_INCREMENT PRIMARY KEY,
        usuario_id INT NOT NULL,
        nome_banco VARCHAR(100) NOT NULL,
        saldo_inicial BIGINT NOT NULL DEFAULT 0,
        CONSTRAINT fk_conta_usuario FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
      )
    `);

    await query(`
      CREATE TABLE IF NOT EXISTS movimentacoes (
        id INT AUTO_INCREMENT PRIMARY KEY,
        uuid_local VARCHAR(36) NOT NULL UNIQUE,
        usuario_id INT NOT NULL,
        categoria_id INT NOT NULL,
        descricao VARCHAR(255) NOT NULL,
        valor_centavos BIGINT NOT NULL,
        tipo VARCHAR(10) NOT NULL,
        data_movimentacao DATE NOT NULL,
        status_sincronizacao VARCHAR(20) DEFAULT 'sincronizado',
        criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        CONSTRAINT fk_mov_usuario FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
        CONSTRAINT fk_mov_categoria FOREIGN KEY (categoria_id) REFERENCES categorias(id)
      )
    `);
  } else {
    await query(`
      CREATE TABLE IF NOT EXISTS usuarios (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome VARCHAR(100) NOT NULL,
        email VARCHAR(150) NOT NULL UNIQUE,
        senha_hash VARCHAR(255) NOT NULL,
        criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await query(`
      CREATE TABLE IF NOT EXISTS categorias (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        usuario_id INTEGER NULL,
        nome VARCHAR(100) NOT NULL,
        tipo VARCHAR(20) NOT NULL,
        icone VARCHAR(50) DEFAULT 'tag',
        cor VARCHAR(20) DEFAULT '#64748b',
        FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
      )
    `);

    await query(`
      CREATE TABLE IF NOT EXISTS contas (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        usuario_id INTEGER NOT NULL,
        nome_banco VARCHAR(100) NOT NULL,
        saldo_inicial BIGINT NOT NULL DEFAULT 0,
        FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
      )
    `);

    await query(`
      CREATE TABLE IF NOT EXISTS movimentacoes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        uuid_local VARCHAR(36) NOT NULL UNIQUE,
        usuario_id INTEGER NOT NULL,
        categoria_id INTEGER NOT NULL,
        descricao VARCHAR(255) NOT NULL,
        valor_centavos BIGINT NOT NULL,
        tipo VARCHAR(10) NOT NULL,
        data_movimentacao DATE NOT NULL,
        status_sincronizacao VARCHAR(20) DEFAULT 'sincronizado',
        criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
        FOREIGN KEY (categoria_id) REFERENCES categorias(id)
      )
    `);
  }

  for (const cat of CATEGORIAS_PADRAO) {
    const existentes = await query(
      'SELECT id FROM categorias WHERE usuario_id IS NULL AND nome = ? AND tipo = ? LIMIT 1',
      [cat.nome, cat.tipo]
    );

    if (existentes.length === 0) {
      await query(
        'INSERT INTO categorias (usuario_id, nome, tipo, icone, cor) VALUES (NULL, ?, ?, ?, ?)',
        [cat.nome, cat.tipo, cat.icone, cat.cor]
      );
    }
  }
}

async function initDatabase() {
  if (isInitializing) {
    return isInitializing;
  }

  isInitializing = (async () => {
    if (driver === 'mysql') {
      if (!pool) {
        const mysql = require('mysql2/promise');

        console.log('[CDP Database] Conectando ao MySQL...');

        pool = mysql.createPool({
          host: process.env.DB_HOST || 'localhost',
          port: process.env.DB_PORT ? parseInt(process.env.DB_PORT, 10) : 3306,
          user: process.env.DB_USER || 'root',
          password: process.env.DB_PASSWORD || '',
          database: process.env.DB_NAME || 'cdp_db',
          waitForConnections: true,
          connectionLimit: 10,
          queueLimit: 0
        });

        const connection = await pool.getConnection();
        console.log('[CDP Database] Conexão MySQL estabelecida com sucesso!');
        connection.release();
      }
    } else {
      if (!sqliteDb) {
        const sqlite3 = require('sqlite3');
        const { open } = require('sqlite');

        const dbPath =
          process.env.SQLITE_FILENAME ||
          path.join(__dirname, '../../database/cdp_local.db');

        fs.mkdirSync(path.dirname(dbPath), { recursive: true });

        console.log(`[CDP Database] Conectando ao SQLite local: ${dbPath}`);

        sqliteDb = await open({
          filename: dbPath,
          driver: sqlite3.Database
        });

        await sqliteDb.run('PRAGMA foreign_keys = ON;');

        console.log('[CDP Database] Conexão SQLite estabelecida com sucesso!');
      }
    }

    await ensureSchema();
  })();

  try {
    await isInitializing;
  } finally {
    isInitializing = null;
  }
}

async function query(sql, params = []) {
  if (driver === 'mysql') {
    if (!pool) {
      await initDatabase();
    }

    const [rows] = await pool.execute(sql, params);

    return rows;
  } else {
    if (!sqliteDb) {
      await initDatabase();
    }

    const trimmedSql = sql.trim().toUpperCase();

    if (trimmedSql.startsWith('SELECT')) {
      return await sqliteDb.all(sql, params);
    }

    if (trimmedSql.startsWith('INSERT')) {
      const result = await sqliteDb.run(sql, params);

      return {
        insertId: result.lastID,
        affectedRows: result.changes
      };
    }

    const result = await sqliteDb.run(sql, params);

    return {
      affectedRows: result.changes
    };
  }
}

module.exports = {
  initDatabase,
  query,
  getDriver: () => driver
};