const db = require('../config/database');

async function listar(req, res) {
  try {
    const userId = req.user.id;
    const { tipo } = req.query;

    let sql = `
      SELECT id, usuario_id, nome, tipo, icone, cor
      FROM categorias
      WHERE (usuario_id IS NULL OR usuario_id = ?)
    `;
    const params = [userId];

    if (tipo === 'despesa' || tipo === 'receita') {
      sql += ' AND tipo = ?';
      params.push(tipo);
    }

    sql += ' ORDER BY usuario_id IS NULL DESC, nome ASC';

    const categorias = await db.query(sql, params);
    return res.json({ categorias });
  } catch (error) {
    console.error('[CDP CategoriaController Listar Error]:', error);
    return res.status(500).json({ error: 'Erro ao listar categorias.' });
  }
}

async function criar(req, res) {
  try {
    const userId = req.user.id;
    const nome = (req.body.nome ?? '').trim();
    const tipo = (req.body.tipo ?? '').trim().toLowerCase();
    const icone = (req.body.icone ?? 'tag').trim();
    const cor = (req.body.cor ?? '#64748b').trim();

    if (!nome) {
      return res.status(400).json({ error: 'O nome da categoria é obrigatório.' });
    }

    if (tipo !== 'despesa' && tipo !== 'receita') {
      return res.status(400).json({ error: 'O tipo deve ser "despesa" ou "receita".' });
    }

    const result = await db.query(
      'INSERT INTO categorias (usuario_id, nome, tipo, icone, cor) VALUES (?, ?, ?, ?, ?)',
      [userId, nome, tipo, icone, cor]
    );

    const insertId = result.insertId || (result[0] && result[0].insertId);

    return res.status(201).json({
      categoria: {
        id: insertId,
        usuario_id: userId,
        nome,
        tipo,
        icone,
        cor,
      },
    });
  } catch (error) {
    console.error('[CDP CategoriaController Criar Error]:', error);
    return res.status(500).json({ error: 'Erro ao criar categoria.' });
  }
}

module.exports = {
  listar,
  criar,
};