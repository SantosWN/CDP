const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { initDatabase, getDriver } = require('./config/database');

// Carregar variáveis de ambiente
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares Globais
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rota de Health Check (Verificação de Saúde para o Render / Frontend)
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    app: 'CDP - Controle De Despesas (Backend)',
    version: '2.0.0',
    mode: process.env.NODE_ENV || 'development',
    db_driver: getDriver(),
    timestamp: new Date().toISOString()
  });
});

// Importação das Rotas da Aplicação
const authRoutes = require('./routes/authRoutes');
const movimentacaoRoutes = require('./routes/movimentacaoRoutes');
const syncRoutes = require('./routes/syncRoutes');
const categoriaRoutes = require('./routes/categoriaRoutes');

// Registro das Rotas da API REST
app.use('/api/auth', authRoutes);
app.use('/api/movimentacoes', movimentacaoRoutes);
app.use('/api/sync', syncRoutes);
app.use('/api/categorias', categoriaRoutes);

// Rota 404 para endpoints inexistentes
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint não encontrado no servidor do CDP.' });
});

// Tratar erros não capturados
app.use((err, req, res, next) => {
  console.error('[CDP Unhandled Error]:', err.stack);
  res.status(500).json({ error: 'Erro interno crítico no servidor.' });
});

// Inicialização do Servidor e Banco de Dados
async function startServer() {
  try {
    await initDatabase();
    app.listen(PORT, () => {
      console.log(`==================================================`);
      console.log(`🚀 Servidor CDP rodando na porta: ${PORT}`);
      console.log(`🌐 Driver de Banco Ativo: ${getDriver().toUpperCase()}`);
      console.log(`🔗 Checando a saúde do servidor: http://localhost:${PORT}/api/health`);
      console.log(`==================================================`);
    });
  } catch (error) {
    console.error('❌ Falha crítica ao iniciar o servidor CDP:', error);
    process.exit(1);
  }
}

startServer();
