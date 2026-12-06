const db = require('../config/database');

async function listar(req, res) {
  try {
    const usuarioId = req.user.id;
    const { data_inicio, data_fim, tipo, categoria_id, busca } = req.query;

    let sql = `
      SELECT m.*, c.nome as categoria_nome, c.icone as categoria_icone, c.cor as categoria_cor
      FROM movimentacoes m
      JOIN categorias c ON m.categoria_id = c.id
      WHERE m.usuario_id = ?
    `;
    const params = [usuarioId];

    if (data_inicio) {
      sql += ' AND m.data_movimentacao >= ?';
      params.push(data_inicio);
    }
    if (data_fim) {
      sql += ' AND m.data_movimentacao <= ?';
      params.push(data_fim);
    }
    if (tipo) {
      sql += ' AND m.tipo = ?';
      params.push(tipo);
    }
    if (categoria_id) {
      sql += ' AND m.categoria_id = ?';
      params.push(categoria_id);
    }
    if (busca) {
      sql += ' AND m.descricao LIKE ?';
      params.push(`%${busca}%`);
    }

    sql += ' ORDER BY m.data_movimentacao DESC, m.id DESC';

    const movimentacoes = await db.query(sql, params);
    return res.json({ movimentacoes });
  } catch (error) {
    console.error('[CDP MovimentacaoController Listar Error]:', error);
    return res.status(500).json({ error: 'Erro ao listar movimentações.' });
  }
}

async function obterResumo(req, res) {
  try {
    const usuarioId = req.user.id;
    const { mes, ano } = req.query;

    let sql = `
      SELECT 
        COALESCE(SUM(CASE WHEN tipo = 'receita' THEN valor_centavos ELSE 0 END), 0) AS total_receitas_centavos,
        COALESCE(SUM(CASE WHEN tipo = 'despesa' THEN valor_centavos ELSE 0 END), 0) AS total_despesas_centavos
      FROM movimentacoes
      WHERE usuario_id = ?
    `;
    const params = [usuarioId];

    if (mes && ano) {
      const dataInicio = `${ano}-${String(mes).padStart(2, '0')}-01`;
      const dataFim = `${ano}-${String(mes).padStart(2, '0')}-31`;
      sql += ' AND data_movimentacao BETWEEN ? AND ?';
      params.push(dataInicio, dataFim);
    }

    const rows = await db.query(sql, params);
    const resumo = rows[0] || { total_receitas_centavos: 0, total_despesas_centavos: 0 };

    const totalReceitas = Number(resumo.total_receitas_centavos);
    const totalDespesas = Number(resumo.total_despesas_centavos);
    const saldoTotal = totalReceitas - totalDespesas;

    return res.json({
      saldo_total_centavos: saldoTotal,
      total_receitas_centavos: totalReceitas,
      total_despesas_centavos: totalDespesas,
      saldo_total_formatado: (saldoTotal / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }),
      total_receitas_formatado: (totalReceitas / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }),
      total_despesas_formatado: (totalDespesas / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
    });
  } catch (error) {
    console.error('[CDP MovimentacaoController ObterResumo Error]:', error);
    return res.status(500).json({ error: 'Erro ao calcular resumo financeiro.' });
  }
}

async function criar(req, res) {
  try {
    const usuarioId = req.user.id;
    const { uuid_local, descricao, valor_centavos, valor, tipo, categoria_id, data_movimentacao } = req.body;

    if (!descricao || !tipo || !categoria_id || !data_movimentacao) {
      return res.status(400).json({ error: 'Os campos descrição, tipo, categoria_id e data_movimentacao são obrigatórios.' });
    }

    if (!['receita', 'despesa'].includes(tipo)) {
      return res.status(400).json({ error: 'O tipo deve ser "receita" ou "despesa".' });
    }

    // Calcular valor em centavos se for passado o valor em reais float
    let finalValorCentavos = valor_centavos;
    if (finalValorCentavos === undefined && valor !== undefined) {
      finalValorCentavos = Math.round(Number(valor) * 100);
    }

    if (!finalValorCentavos || finalValorCentavos <= 0) {
      return res.status(400).json({ error: 'O valor da movimentação deve ser maior que zero (RNF08).' });
    }

    // Verificar se uuid_local já existe (Idempotência / ADR-007)
    if (uuid_local) {
      const existing = await db.query('SELECT id FROM movimentacoes WHERE uuid_local = ? AND usuario_id = ?', [uuid_local, usuarioId]);
      if (existing.length > 0) {
        return res.status(200).json({
          message: 'Movimentação já cadastrada anteriormente (duplicata ignorada via uuid_local).',
          id: existing[0].id,
          uuid_local
        });
      }
    }

    // Inserir movimentação
    const result = await db.query(
      `INSERT INTO movimentacoes 
        (uuid_local, usuario_id, categoria_id, descricao, valor_centavos, tipo, data_movimentacao, status_sincronizacao) 
       VALUES (?, ?, ?, ?, ?, ?, ?, 'sincronizado')`,
      [uuid_local || null, usuarioId, categoria_id, descricao.trim(), finalValorCentavos, tipo, data_movimentacao]
    );

    const newId = result.insertId || (result[0] && result[0].insertId);

    return res.status(201).json({
      message: 'Movimentação criada com sucesso!',
      movimentacao: {
        id: newId,
        uuid_local,
        usuario_id: usuarioId,
        categoria_id,
        descricao: descricao.trim(),
        valor_centavos: finalValorCentavos,
        tipo,
        data_movimentacao,
        status_sincronizacao: 'sincronizado'
      }
    });
  } catch (error) {
    console.error('[CDP MovimentacaoController Criar Error]:', error);
    return res.status(500).json({ error: 'Erro interno ao cadastrar movimentação.' });
  }
}

async function atualizar(req, res) {
  try {
    const usuarioId = req.user.id;
    const { id } = req.params;
    const { descricao, valor_centavos, valor, tipo, categoria_id, data_movimentacao } = req.body;

    // Verificar se a movimentação pertence ao usuário logado (RNF01)
    const existing = await db.query('SELECT id FROM movimentacoes WHERE id = ? AND usuario_id = ?', [id, usuarioId]);
    if (existing.length === 0) {
      return res.status(404).json({ error: 'Movimentação não encontrada ou acesso não autorizado.' });
    }

    let finalValorCentavos = valor_centavos;
    if (finalValorCentavos === undefined && valor !== undefined) {
      finalValorCentavos = Math.round(Number(valor) * 100);
    }

    await db.query(
      `UPDATE movimentacoes 
       SET descricao = ?, valor_centavos = ?, tipo = ?, categoria_id = ?, data_movimentacao = ? 
       WHERE id = ? AND usuario_id = ?`,
      [descricao.trim(), finalValorCentavos, tipo, categoria_id, data_movimentacao, id, usuarioId]
    );

    return res.json({ message: 'Movimentação atualizada com sucesso!' });
  } catch (error) {
    console.error('[CDP MovimentacaoController Atualizar Error]:', error);
    return res.status(500).json({ error: 'Erro ao atualizar movimentação.' });
  }
}

async function excluir(req, res) {
  try {
    const usuarioId = req.user.id;
    const { id } = req.params;

    const result = await db.query('DELETE FROM movimentacoes WHERE id = ? AND usuario_id = ?', [id, usuarioId]);
    
    return res.json({ message: 'Movimentação excluída com sucesso!' });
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
  excluir
};
