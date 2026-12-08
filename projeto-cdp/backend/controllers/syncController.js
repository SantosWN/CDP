const crypto = require('crypto');
const db = require('../config/database');

function normalizarValorCentavos(item) {
  if (item.valor_centavos !== undefined && item.valor_centavos !== null && item.valor_centavos !== '') {
    const centavos = Math.round(Number(item.valor_centavos));
    return Number.isFinite(centavos) ? centavos : NaN;
  }

  if (item.valor !== undefined && item.valor !== null && item.valor !== '') {
    const normalizado = String(item.valor).replace(',', '.');
    const reais = Number(normalizado);
    return Number.isFinite(reais) ? Math.round(reais * 100) : NaN;
  }

  return NaN;
}

async function sincronizarFila(req, res) {
  try {
    const userId = req.user.id;
    const fila = Array.isArray(req.body.movimentacoes)
      ? req.body.movimentacoes
      : Array.isArray(req.body.itens)
        ? req.body.itens
        : Array.isArray(req.body)
          ? req.body
          : [];

    if (fila.length === 0) {
      return res.json({
        message: 'Nenhuma movimentação pendente para sincronizar.',
        sincronizados: [],
        ignorados: [],
        erros: [],
      });
    }

    const sincronizados = [];
    const ignorados = [];
    const erros = [];

    for (let i = 0; i < fila.length; i++) {
      const item = fila[i] || {};
      const uuidLocal =
        (item.uuid_local && String(item.uuid_local).trim()) ||
        (crypto.randomUUID ? crypto.randomUUID() : `sync-${Date.now()}-${i}-${Math.random()}`);
      const descricao = (item.descricao ?? '').trim();
      const tipo = (item.tipo ?? '').trim().toLowerCase();
      const categoriaId = item.categoria_id ? Number(item.categoria_id) : null;
      const dataMovimentacao = (
        item.data_movimentacao ||
        item.data ||
        new Date().toISOString().slice(0, 10)
      ).trim();
      const valorCentavos = normalizarValorCentavos(item);

      if (!descricao || (tipo !== 'despesa' && tipo !== 'receita') || !Number.isFinite(valorCentavos) || valorCentavos <= 0) {
        erros.push({
          indice: i,
          uuid_local: uuidLocal,
          motivo: 'Dados inválidos (descrição, tipo ou valor).',
        });
        continue;
      }

      if (!/^\d{4}-\d{2}-\d{2}$/.test(String(dataMovimentacao))) {
        erros.push({
          indice: i,
          uuid_local: uuidLocal,
          motivo: 'Data inválida (esperado YYYY-MM-DD).',
        });
        continue;
      }

      // Evita duplicidade se o mesmo uuid_local já foi sincronizado antes
      const existentes = await db.query(
        'SELECT id FROM movimentacoes WHERE uuid_local = ? AND usuario_id = ? LIMIT 1',
        [uuidLocal, userId]
      );

      if (existentes.length > 0) {
        ignorados.push({
          uuid_local: uuidLocal,
          id: existentes[0].id,
          motivo: 'Já sincronizado anteriormente.',
        });
        continue;
      }

      // Se categoria_id não vier ou for inválida, tenta pegar uma categoria padrão compatível com o tipo
      let categoriaFinalId = categoriaId;
      if (categoriaFinalId) {
        const cats = await db.query(
          'SELECT id FROM categorias WHERE id = ? AND (usuario_id IS NULL OR usuario_id = ?)',
          [categoriaFinalId, userId]
        );
        if (cats.length === 0) categoriaFinalId = null;
      }

      if (!categoriaFinalId) {
        const fallbackCats = await db.query(
          'SELECT id FROM categorias WHERE tipo = ? AND usuario_id IS NULL ORDER BY id ASC LIMIT 1',
          [tipo]
        );
        categoriaFinalId = fallbackCats.length > 0 ? fallbackCats[0].id : 1;
      }

      const result = await db.query(
        `
        INSERT INTO movimentacoes (
          uuid_local,
          usuario_id,
          categoria_id,
          descricao,
          valor_centavos,
          tipo,
          data_movimentacao,
          status_sincronizacao
        ) VALUES (?, ?, ?, ?, ?, ?, ?, 'sincronizado')
        `,
        [
          uuidLocal,
          userId,
          categoriaFinalId,
          descricao,
          valorCentavos,
          tipo,
          dataMovimentacao,
        ]
      );

      const insertId = result.insertId || (result[0] && result[0].insertId);
      sincronizados.push({
        id: insertId,
        uuid_local: uuidLocal,
      });
    }

    return res.json({
      message: 'Sincronização concluída.',
      sincronizados,
      ignorados,
      erros,
    });
  } catch (error) {
    console.error('[CDP SyncController Error]:', error);
    return res.status(500).json({ error: 'Erro ao sincronizar movimentações.' });
  }
}

module.exports = {
  sincronizarFila,
};