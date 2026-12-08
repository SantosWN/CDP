const bcrypt = require('bcryptjs');
const { initDatabase, query, getDriver } = require('../config/database');

const DEMO_USER = {
  nome: 'Usuário Teste CDP',
  email: 'teste@cdp.local',
  senha: 'password123',
};

const LANCAMENTOS_SEED = [
  {
    uuid_local: 'seed-2026-12-01-salario',
    descricao: 'Salário mensal',
    valor_centavos: 450000, // R$ 4.500,00
    tipo: 'receita',
    categoria_nome: 'Salário',
    categoria_tipo: 'receita',
    data_movimentacao: '2026-12-01',
  },
  {
    uuid_local: 'seed-2026-12-02-moradia',
    descricao: 'Aluguel e condomínio',
    valor_centavos: 145000, // R$ 1.450,00
    tipo: 'despesa',
    categoria_nome: 'Moradia',
    categoria_tipo: 'despesa',
    data_movimentacao: '2026-12-02',
  },
  {
    uuid_local: 'seed-2026-12-04-supermercado',
    descricao: 'Compras do supermercado',
    valor_centavos: 52890, // R$ 528,90
    tipo: 'despesa',
    categoria_nome: 'Alimentação',
    categoria_tipo: 'despesa',
    data_movimentacao: '2026-12-04',
  },
  {
    uuid_local: 'seed-2026-12-05-transporte',
    descricao: 'Combustível / transporte',
    valor_centavos: 24000, // R$ 240,00
    tipo: 'despesa',
    categoria_nome: 'Transporte',
    categoria_tipo: 'despesa',
    data_movimentacao: '2026-12-05',
  },
  {
    uuid_local: 'seed-2026-12-06-lazer',
    descricao: 'Cinema e lanche',
    valor_centavos: 11550, // R$ 115,50
    tipo: 'despesa',
    categoria_nome: 'Lazer',
    categoria_tipo: 'despesa',
    data_movimentacao: '2026-12-06',
  },
  {
    uuid_local: 'seed-2026-12-07-saude',
    descricao: 'Farmácia',
    valor_centavos: 8900, // R$ 89,00
    tipo: 'despesa',
    categoria_nome: 'Saúde',
    categoria_tipo: 'despesa',
    data_movimentacao: '2026-12-07',
  },
];

async function seed() {
  await initDatabase();
  const driver = getDriver();

  // 1. Garante usuário de teste
  let users = await query('SELECT id, nome, email FROM usuarios WHERE email = ? LIMIT 1', [
    DEMO_USER.email,
  ]);

  let userId;
  if (users.length === 0) {
    const senhaHash = await bcrypt.hash(DEMO_USER.senha, 10);
    const insertUser = await query(
      'INSERT INTO usuarios (nome, email, senha_hash) VALUES (?, ?, ?)',
      [DEMO_USER.nome, DEMO_USER.email, senhaHash]
    );
    userId = insertUser.insertId || (insertUser[0] && insertUser[0].insertId);
  } else {
    userId = users[0].id;
  }

  // 2. Garante conta padrão para o usuário
  const contas = await query('SELECT id FROM contas WHERE usuario_id = ? LIMIT 1', [userId]);
  if (contas.length === 0) {
    await query(
      'INSERT INTO contas (usuario_id, nome_banco, saldo_inicial) VALUES (?, ?, ?)',
      [userId, 'Carteira Principal', 0]
    );
  }

  // 3. Insere lançamentos de exemplo sem duplicar
  let inseridos = 0;
  for (const item of LANCAMENTOS_SEED) {
    const existentes = await query(
      'SELECT id FROM movimentacoes WHERE uuid_local = ? LIMIT 1',
      [item.uuid_local]
    );

    if (existentes.length > 0) continue;

    const cats = await query(
      'SELECT id FROM categorias WHERE nome = ? AND tipo = ? LIMIT 1',
      [item.categoria_nome, item.categoria_tipo]
    );

    if (cats.length === 0) continue;

    await query(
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
        item.uuid_local,
        userId,
        cats[0].id,
        item.descricao,
        item.valor_centavos,
        item.tipo,
        item.data_movimentacao,
      ]
    );

    inseridos++;
  }

  console.log(`[CDP Seed] Concluído (${driver.toUpperCase()}).`);
  console.log(`[CDP Seed] Login de teste: ${DEMO_USER.email} / ${DEMO_USER.senha}`);
  console.log(`[CDP Seed] Novos lançamentos inseridos: ${inseridos}`);
  process.exit(0);
}

seed().catch((err) => {
  console.error('[CDP Seed] Erro ao popular banco:', err);
  process.exit(1);
});