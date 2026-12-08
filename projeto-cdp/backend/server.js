const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { initDatabase, getDriver } = require('./config/database');

const authRoutes = require('./routes/authRoutes');
const categoriaRoutes = require('./routes/categoriaRoutes');
const movimentacaoRoutes = require('./routes/movimentacaoRoutes');
const syncRoutes = require('./routes/syncRoutes');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Rota de saúde para verificar se o servidor e o banco estão no ar
app.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    driver: getDriver(),
    timestamp: new Date().toISOString(),
  });
});

// Rotas principais (/api/...)
app.use('/api/auth', authRoutes);
app.use('/api/categorias', categoriaRoutes);
app.use('/api/movimentacoes', movimentacaoRoutes);
app.use('/api/sync', syncRoutes);

// Compatibilidade caso alguma rota seja chamada sem prefixo /api
app.use('/auth', authRoutes);
app.use('/categorias', categoriaRoutes);
app.use('/movimentacoes', movimentacaoRoutes);
app.use('/sync', syncRoutes);

// Tratamento para rotas inexistentes
app.use((_req, res) => {
  res.status(404).json({ error: 'Rota não encontrada.' });
});

// Middleware global de erro
app.use((err, _req, res, _next) => {
  console.error('[CDP Server Error]:', err);
  res.status(500).json({ error: 'Erro interno no servidor.' });
});

async function startServer() {
  try {
    await initDatabase();
    app.listen(PORT, () => {
      console.log(`[CDP Server] Rodando em http://localhost:${PORT} (${getDriver().toUpperCase()})`);
    });
  } catch (error) {
    console.error('[CDP Server] Falha crítica ao iniciar:', error);
    process.exit(1);
  }
}

startServer();