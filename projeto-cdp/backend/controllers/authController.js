const bcrypt = require('bcryptjs');
const db = require('../config/database');
const { generateToken } = require('../utils/jwt');

async function register(req, res) {
  try {
    const { nome, email, senha } = req.body;

    if (!nome || !email || !senha) {
      return res.status(400).json({ error: 'Os campos nome, email e senha são obrigatórios.' });
    }

    if (senha.length < 6) {
      return res.status(400).json({ error: 'A senha deve ter pelo menos 6 caracteres.' });
    }

    // Verificar se e-mail já está cadastrado
    const existingUsers = await db.query('SELECT id FROM usuarios WHERE email = ?', [email.toLowerCase().trim()]);
    if (existingUsers.length > 0) {
      return res.status(400).json({ error: 'Este e-mail já está em uso por outra conta.' });
    }

    // Hash da senha (RNF01)
    const salt = await bcrypt.genSalt(10);
    const senhaHash = await bcrypt.hash(senha, salt);

    // Inserir novo usuário
    const result = await db.query(
      'INSERT INTO usuarios (nome, email, senha_hash) VALUES (?, ?, ?)',
      [nome.trim(), email.toLowerCase().trim(), senhaHash]
    );

    const userId = result.insertId || (result[0] && result[0].insertId);

    // Gerar Token JWT
    const token = generateToken({ id: userId, email: email.toLowerCase().trim() });

    return res.status(201).json({
      message: 'Usuário cadastrado com sucesso!',
      user: {
        id: userId,
        nome: nome.trim(),
        email: email.toLowerCase().trim()
      },
      token
    });
  } catch (error) {
    console.error('[CDP AuthController Register Error]:', error);
    return res.status(500).json({ error: 'Erro interno no servidor ao registrar usuário.' });
  }
}

async function login(req, res) {
  try {
    const { email, senha } = req.body;

    if (!email || !senha) {
      return res.status(400).json({ error: 'E-mail e senha são obrigatórios.' });
    }

    // Buscar usuário pelo e-mail
    const users = await db.query('SELECT * FROM usuarios WHERE email = ?', [email.toLowerCase().trim()]);
    if (users.length === 0) {
      return res.status(401).json({ error: 'Credenciais inválidas (e-mail ou senha incorretos).' });
    }

    const user = users[0];

    // Verificar hash da senha
    const isMatch = await bcrypt.compare(senha, user.senha_hash);
    if (!isMatch) {
      return res.status(401).json({ error: 'Credenciais inválidas (e-mail ou senha incorretos).' });
    }

    // Gerar Token JWT
    const token = generateToken({ id: user.id, email: user.email });

    return res.json({
      message: 'Login realizado com sucesso!',
      user: {
        id: user.id,
        nome: user.nome,
        email: user.email
      },
      token
    });
  } catch (error) {
    console.error('[CDP AuthController Login Error]:', error);
    return res.status(500).json({ error: 'Erro interno no servidor ao realizar login.' });
  }
}

async function getMe(req, res) {
  try {
    const userId = req.user.id;
    const users = await db.query('SELECT id, nome, email, criado_em FROM usuarios WHERE id = ?', [userId]);

    if (users.length === 0) {
      return res.status(404).json({ error: 'Usuário não encontrado.' });
    }

    return res.json({ user: users[0] });
  } catch (error) {
    console.error('[CDP AuthController GetMe Error]:', error);
    return res.status(500).json({ error: 'Erro ao buscar dados do perfil.' });
  }
}

module.exports = {
  register,
  login,
  getMe
};
