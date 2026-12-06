const db = require('../config/database');

async function sincronizarFila(req, res) {
  try {
    const usuarioId = req.user.id;
    const { itens } = req.body; // Array de movimentações gravadas offline no IndexedDB

    if (!Array.isArray(itens) || itens.length === 0) {
      return res.status(400).json({ error: 'Nenhum item enviado na fila de sincronização.' });
    }

    const resultados = [];
    let processados = 0;
    let inseridos = 0;
    let duplicados = 0;
    let erros = 0;

    for (const item of itens) {
      processados++;
      const { uuid_local, descricao, valor_centavos, valor, tipo, categoria_id, data_movimentacao } = item;

      if (!uuid_local || !descricao || !tipo || !categoria_id || !data_movimentacao) {
        resultados.push({
          uuid_local: uuid_local || null,
          status: 'erro',
          mensagem: 'Dados incompletos no registro offline.'
        });
        erros++;
        continue;
      }

      let finalValorCentavos = valor_centavos;
      if (finalValorCentavos === undefined && valor !== undefined) {
        finalValorCentavos = Math.round(Number(valor) * 100);
      }

      // Verificar se o uuid_local já existe para evitar duplicatas (Idempotência - ADR-007)
      const existing = await db.query(
        'SELECT id FROM movimentacoes WHERE uuid_local = ? AND usuario_id = ?',
        [uuid_local, usuarioId]
      );

      if (existing.length > 0) {
        resultados.push({
          uuid_local,
          server_id: existing[0].id,
          status: 'duplicado_ignorado',
          mensagem: 'Registro já existia no banco de dados da nuvem.'
        });
        duplicados++;
        continue;
      }

      // Inserir registro vindo do offline
      const result = await db.query(
        `INSERT INTO movimentacoes 
          (uuid_local, usuario_id, categoria_id, descricao, valor_centavos, tipo, data_movimentacao, status_sincronizacao) 
         VALUES (?, ?, ?, ?, ?, ?, ?, 'sincronizado')`,
        [uuid_local, usuarioId, categoria_id, descricao.trim(), finalValorCentavos, tipo, data_movimentacao]
      );

      const newId = result.insertId || (result[0] && result[0].insertId);

      resultados.push({
        uuid_local,
        server_id: newId,
        status: 'sucesso',
        mensagem: 'Sincronizado e salvo com sucesso no servidor!'
      });
      inseridos++;
    }

    return res.json({
      message: 'Processamento da fila de sincronização concluído com sucesso!',
      resumo: {
        total_enviados: itens.length,
        processados,
        inseridos,
        duplicados,
        erros
      },
      detalhes: resultados
    });
  } catch (error) {
    console.error('[CDP SyncController Error]:', error);
    return res.status(500).json({ error: 'Erro interno ao sincronizar a fila offline.' });
  }
}

module.exports = {
  sincronizarFila
};
