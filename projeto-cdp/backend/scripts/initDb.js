const db = require('../config/database');

async function run() {
  console.log('[CDP Scripts] Inicializando schema do banco de dados...');
  await db.initDatabase();

  const isSqlite = db.getDriver() === 'sqlite';

  if (isSqlite) {
    await db.query(`
      CREATE TABLE IF NOT EXISTS usuarios (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        senha_hash TEXT NOT NULL,
        criado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
        atualizado_em DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `);

    await db.query(`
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
    `);

    await db.query(`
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
    `);
  } else {
    await db.query(`
      CREATE TABLE IF NOT EXISTS usuarios (
        id INT AUTO_INCREMENT PRIMARY KEY,
        nome VARCHAR(100) NOT NULL,
        email VARCHAR(150) NOT NULL UNIQUE,
        senha_hash VARCHAR(255) NOT NULL,
        criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB;
    `);

    await db.query(`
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
    `);

    await db.query(`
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
    `);
  }

  // Inserir categorias padrão se vazia
  const countRes = await db.query('SELECT COUNT(*) as total FROM categorias WHERE usuario_id IS NULL');
  const count = countRes[0]?.total || countRes[0]?.['COUNT(*)'] || 0;

  if (count === 0) {
    const padrao = [
      ['Alimentação', 'despesa', 'utensils', '#e74c3c'],
      ['Transporte', 'despesa', 'car', '#3498db'],
      ['Moradia', 'despesa', 'home', '#f39c12'],
      ['Saúde', 'despesa', 'heartbeat', '#2ecc71'],
      ['Lazer', 'despesa', 'gamepad', '#9b59b6'],
      ['Salário', 'receita', 'money-bill-wave', '#27ae60'],
      ['Investimentos', 'receita', 'chart-line', '#2980b9'],
      ['Outros', 'receita', 'plus-circle', '#95a5a6']
    ];

    for (const cat of padrao) {
      await db.query(
        'INSERT INTO categorias (usuario_id, nome, tipo, icone, cor) VALUES (NULL, ?, ?, ?, ?)',
        cat
      );
    }
    console.log('[CDP Scripts] Categorias padrão inseridas com sucesso!');
  }

  console.log('[CDP Scripts] Banco de dados configurado com sucesso!');
  process.exit(0);
}

run().catch(err => {
  console.error('[CDP Scripts Error]:', err);
  process.exit(1);
});
