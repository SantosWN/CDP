const db = require('../config/database');

async function listar(req, res) {
  try {
    const usuarioId = req.user.id;
    const sql = `
      SELECT * FROM categorias 
      WHERE usuario_id IS NULL OR usuario_id = ? 
      ORDER BY tipo ASC, nome ASC
    `;
    const categorias = await db.query(sql, [usuarioId]);
    return res.json({ categorias });
  } catch (error) {
    console.error('[CDP CategoriaController Listar Error]:', error);
    return res.status(500).json({ error: 'Erro ao listar categorias.' });
  }
}

async function criar(req, res) {
  try {
    const usuarioId = req.user.id;
    const { nome, tipo, icone, cor } = req.body;

    if (!nome || !tipo) {
      return res.status(400).json({ error: 'Nome e tipo são obrigatórios.' });
    }

    if (!['receita', 'despesa'].includes(tipo)) {
      return res.status(400).json({ error: 'O tipo deve ser "receita" ou "despesa".' });
    }

    const result = await db.query(
      'INSERT INTO categorias (usuario_id, nome, tipo, icone, cor) VALUES (?, ?, ?, ?, ?)',
      [usuarioId, nome.trim(), tipo, icone || 'tag', cor || '#6c757d']
    );

    const newId = result.insertId || (result[0] && result[0].insertId);

    return res.status(201).json({
      message: 'Categoria personalizada criada com sucesso!',
      categoria: {
        id: newId,
        usuario_id: usuarioId,
        nome: nome.trim(),
        tipo,
        icone: icone || 'tag',
        cor: cor || '#6c757d'
      }
    });
  } catch (error) {
    console.error('[CDP CategoriaController Criar Error]:', error);
    return res.status(500).json({ error: 'Erro ao criar categoria.' });
  }
}

module.exports = {
  listar,
  criar
};
