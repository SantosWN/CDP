const crypto = require('crypto');
const db = require('../config/database');

function resolverIntervaloPeriodo(queryParams) {
  const agora = new Date();
  let ano = agora.getFullYear();
  let mes = agora.getMonth() + 1; // 1..12

  if (typeof queryParams.mes === 'string' && /^\d{4}-\d{2}$/.test(queryParams.mes.trim())) {
    const [anoStr, mesStr] = queryParams.mes.trim().split('-');
    ano = parseInt(anoStr, 10);
    mes = parseInt(mesStr, 10);
  } else {
    if (queryParams.ano) {
      const anoParsed = parseInt(String(queryParams.ano), 10);
      if (!Number.isNaN(anoParsed)) ano = anoParsed;
    }
    if (queryParams.mes) {
      const mesParsed = parseInt(String(queryParams.mes), 10);
      if (!Number.isNaN(mesParsed) && mesParsed >= 1 && mesParsed <= 12) {
        mes = mesParsed;
      }
    }
  }

  const mesFormatado = String(mes).padStart(2, '0');
  const dataInicio = `${ano}-${mesFormatado}-01`;

  // Último dia do mês (dia 0 do mês seguinte)
  const ultimoDia = new Date(ano, mes, 0).getDate();
  const dataFim = `${ano}-${mesFormatado}-${String(ultimoDia).padStart(2, '0')}`;

  return {
    periodo: `${ano}-${mesFormatado}`,
    ano,
    mes,
    dataInicio,
    dataFim,
  };
}

function normalizarValorCentavos(body) {
  if (body.valor_centavos !== undefined && body.valor_centavos !== null && body.valor_centavos !== '') {
    const centavos = Math.round(Number(body.valor_centavos));
    return Number.isFinite(centavos) ? centavos : NaN;
  }

  if (body.valor !== undefined && body.valor !== null && body.valor !== '') {
    const normalizado = String(body.valor).replace(',', '.');
    const reais = Number(normalizado);
    return Number.isFinite(reais) ? Math.round(reais * 100) : NaN;
  }

  return NaN;
}

async function listar(req, res) {
  try {
    const userId = req.user.id;
    const { periodo, dataInicio, dataFim } = resolverIntervaloPeriodo(req.query);

    const sql = `
      SELECT
        m.id,
        m.uuid_local,
        m.usuario_id,
        m.categoria_id,
        m.descricao,
        m.valor_centavos,
        m.tipo,
        m.data_movimentacao,
        m.status_sincronizacao,
        m.criado_em,
        c.nome AS categoria_nome,
        c.icone AS categoria_icone,
        c.cor AS categoria_cor
      FROM movimentacoes m
      LEFT JOIN categorias c ON m.categoria_id = c.id
      WHERE m.usuario_id = ?
        AND m.data_movimentacao >= ?
        AND m.data_movimentacao <= ?
      ORDER BY m.data_movimentacao DESC, m.id DESC
    `;

    const movimentacoes = await db.query(sql, [userId, dataInicio, dataFim]);

    return res.json({
      periodo,
      movimentacoes,
    });
  } catch (error) {
    console.error('[CDP MovimentacaoController Listar Error]:', error);
    return res.status(500).json({ error: 'Erro ao listar movimentações.' });
  }
}

async function obterResumo(req, res) {
  try {
    const userId = req.user.id;
    const { periodo, dataInicio, dataFim } = resolverIntervaloPeriodo(req.query);

    const rows = await db.query(
      `
      SELECT
        m.tipo,
        m.valor_centavos,
        m.categoria_id,
        c.nome AS categoria_nome,
        c.icone AS categoria_icone,
        c.cor AS categoria_cor
      FROM movimentacoes m
      LEFT JOIN categorias c ON m.categoria_id = c.id
      WHERE m.usuario_id = ?
        AND m.data_movimentacao >= ?
        AND m.data_movimentacao <= ?
      `,
      [userId, dataInicio, dataFim]
    );

    let receitaCentavos = 0;
    let despesaCentavos = 0;
    const mapaCategorias = new Map();

    for (const row of rows) {
      const valor = Number(row.valor_centavos) || 0;
      const tipo = String(row.tipo || '').toLowerCase();

      if (tipo === 'receita') {
        receitaCentavos += valor;
      } else if (tipo === 'despesa') {
        despesaCentavos += valor;

        const catId = row.categoria_id ?? 'sem-categoria';
        const atual = mapaCategorias.get(catId) || {
          categoria_id: row.categoria_id ?? null,
          nome: row.categoria_nome || 'Sem categoria',
          icone: row.categoria_icone || 'tag',
          cor: row.categoria_cor || '#64748b',
          total_centavos: 0,
        };

        atual.total_centavos += valor;
        mapaCategorias.set(catId, atual);
      }
    }

    const saldoCentavos = receitaCentavos - despesaCentavos;
    const distribuicaoDespesas = Array.from(mapaCategorias.values())
      .sort((a, b) => b.total_centavos - a.total_centavos)
      .map((item) => ({
        ...item,
        percentual:
          despesaCentavos > 0
            ? Number(((item.total_centavos / despesaCentavos) * 100).toFixed(1))
            : 0,
      }));

    return res.json({
      periodo,
      resumo: {
        saldo_centavos: saldoCentavos,
        receita_centavos: receitaCentavos,
        despesa_centavos: despesaCentavos,
        saldo: Number((saldoCentavos / 100).toFixed(2)),
        receita: Number((receitaCentavos / 100).toFixed(2)),
        despesa: Number((despesaCentavos / 100).toFixed(2)),
      },
      distribuicaoDespesas,
    });
  } catch (error) {
    console.error('[CDP MovimentacaoController ObterResumo Error]:', error);
    return res.status(500).json({ error: 'Erro ao calcular resumo do período.' });
  }
}

async function criar(req, res) {
  try {
    const userId = req.user.id;
    const descricao = (req.body.descricao ?? '').trim();
    const tipo = (req.body.tipo ?? '').trim().toLowerCase();
    const categoriaId = req.body.categoria_id ? Number(req.body.categoria_id) : null;
    const dataMovimentacao = (
      req.body.data_movimentacao ||
      req.body.data ||
      new Date().toISOString().slice(0, 10)
    ).trim();
    const valorCentavos = normalizarValorCentavos(req.body);
    const uuidLocal =
      (req.body.uuid_local && String(req.body.uuid_local).trim()) ||
      (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`);
    const statusSincronizacao = req.body.status_sincronizacao || 'sincronizado';

    if (!descricao) {
      return res.status(400).json({ error: 'A descrição é obrigatória.' });
    }

    if (tipo !== 'despesa' && tipo !== 'receita') {
      return res.status(400).json({ error: 'O tipo deve ser "despesa" ou "receita".' });
    }

    if (!Number.isFinite(valorCentavos) || valorCentavos <= 0) {
      return res.status(400).json({ error: 'Informe um valor válido maior que zero.' });
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(dataMovimentacao)) {
      return res.status(400).json({ error: 'Data inválida. Use o formato YYYY-MM-DD.' });
    }

    if (!categoriaId) {
      return res.status(400).json({ error: 'A categoria é obrigatória.' });
    }

    // Verifica se a categoria existe e pertence ao usuário ou é padrão do sistema
    const categorias = await db.query(
      'SELECT id, nome, icone, cor FROM categorias WHERE id = ? AND (usuario_id IS NULL OR usuario_id = ?)',
      [categoriaId, userId]
    );

    if (categorias.length === 0) {
      return res.status(400).json({ error: 'Categoria inválida para este usuário.' });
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
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `,
      [
        uuidLocal,
        userId,
        categoriaId,
        descricao,
        valorCentavos,
        tipo,
        dataMovimentacao,
        statusSincronizacao,
      ]
    );

    const insertId = result.insertId || (result[0] && result[0].insertId);
    const categoria = categorias[0];

    return res.status(201).json({
      movimentacao: {
        id: insertId,
        uuid_local: uuidLocal,
        usuario_id: userId,
        categoria_id: categoriaId,
        descricao,
        valor_centavos: valorCentavos,
        tipo,
        data_movimentacao: dataMovimentacao,
        status_sincronizacao: statusSincronizacao,
        categoria_nome: categoria.nome,
        categoria_icone: categoria.icone,
        categoria_cor: categoria.cor,
      },
    });
  } catch (error) {
    console.error('[CDP MovimentacaoController Criar Error]:', error);
    return res.status(500).json({ error: 'Erro ao criar movimentação.' });
  }
}

async function atualizar(req, res) {
  try {
    const userId = req.user.id;
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: 'ID de movimentação inválido.' });
    }

    const existentes = await db.query(
      'SELECT * FROM movimentacoes WHERE id = ? AND usuario_id = ?',
      [id, userId]
    );

    if (existentes.length === 0) {
      return res.status(404).json({ error: 'Movimentação não encontrada.' });
    }

    const atual = existentes[0];
    const descricao =
      req.body.descricao !== undefined ? String(req.body.descricao).trim() : atual.descricao;
    const tipo =
      req.body.tipo !== undefined ? String(req.body.tipo).trim().toLowerCase() : atual.tipo;
    const categoriaId =
      req.body.categoria_id !== undefined ? Number(req.body.categoria_id) : atual.categoria_id;
    const dataMovimentacao =
      req.body.data_movimentacao !== undefined
        ? String(req.body.data_movimentacao).trim()
        : atual.data_movimentacao;

    const temNovoValor =
      (req.body.valor_centavos !== undefined && req.body.valor_centavos !== '') ||
      (req.body.valor !== undefined && req.body.valor !== '');

    const valorCentavos = temNovoValor
      ? normalizarValorCentavos(req.body)
      : Number(atual.valor_centavos);

    if (!descricao) {
      return res.status(400).json({ error: 'A descrição é obrigatória.' });
    }

    if (tipo !== 'despesa' && tipo !== 'receita') {
      return res.status(400).json({ error: 'O tipo deve ser "despesa" ou "receita".' });
    }

    if (!Number.isFinite(valorCentavos) || valorCentavos <= 0) {
      return res.status(400).json({ error: 'Informe um valor válido maior que zero.' });
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(dataMovimentacao))) {
      return res.status(400).json({ error: 'Data inválida. Use o formato YYYY-MM-DD.' });
    }

    const categorias = await db.query(
      'SELECT id, nome, icone, cor FROM categorias WHERE id = ? AND (usuario_id IS NULL OR usuario_id = ?)',
      [categoriaId, userId]
    );

    if (categorias.length === 0) {
      return res.status(400).json({ error: 'Categoria inválida para este usuário.' });
    }

    await db.query(
      `
      UPDATE movimentacoes
      SET categoria_id = ?,
          descricao = ?,
          valor_centavos = ?,
          tipo = ?,
          data_movimentacao = ?,
          status_sincronizacao = 'sincronizado'
      WHERE id = ? AND usuario_id = ?
      `,
      [categoriaId, descricao, valorCentavos, tipo, dataMovimentacao, id, userId]
    );

    const categoria = categorias[0];

    return res.json({
      movimentacao: {
        ...atual,
        id,
        categoria_id: categoriaId,
        descricao,
        valor_centavos: valorCentavos,
        tipo,
        data_movimentacao: dataMovimentacao,
        status_sincronizacao: 'sincronizado',
        categoria_nome: categoria.nome,
        categoria_icone: categoria.icone,
        categoria_cor: categoria.cor,
      },
    });
  } catch (error) {
    console.error('[CDP MovimentacaoController Atualizar Error]:', error);
    return res.status(500).json({ error: 'Erro ao atualizar movimentação.' });
  }
}

async function excluir(req, res) {
  try {
    const userId = req.user.id;
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: 'ID de movimentação inválido.' });
    }

    const result = await db.query(
      'DELETE FROM movimentacoes WHERE id = ? AND usuario_id = ?',
      [id, userId]
    );

    if (!result.affectedRows) {
      return res.status(404).json({ error: 'Movimentação não encontrada.' });
    }

    return res.json({ message: 'Movimentação excluída com sucesso.' });
  } catch (error) {
    console.error('[CDP MovimentacaoController Excluir Error]:', error);
    return res.status(500).json({ error: 'Erro ao excluir movimentação.' });
  }
}

module.exports = {
  listar,
  obterResumo,
  criar,
  atualizar,
  excluir,
};