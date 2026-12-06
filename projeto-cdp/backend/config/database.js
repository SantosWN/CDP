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

async function initDatabase() {
  if (driver === 'mysql') {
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

    // Testar conexão
    const connection = await pool.getConnection();

    console.log('[CDP Database] Conexão MySQL estabelecida com sucesso!');

    connection.release();
  } else {
    const sqlite3 = require('sqlite3');
    const { open } = require('sqlite');

    const dbPath =
      process.env.SQLITE_FILENAME ||
      path.join(__dirname, '../../database/cdp_local.db');

    console.log(`[CDP Database] Conectando ao SQLite local: ${dbPath}`);

    sqliteDb = await open({
      filename: dbPath,
      driver: sqlite3.Database
    });

    await sqliteDb.run('PRAGMA foreign_keys = ON;');

    console.log('[CDP Database] Conexão SQLite estabelecida com sucesso!');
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