const { verifyToken } = require('../utils/jwt');

function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      error: 'Acesso negado. Token de autenticação não fornecido ou inválido.'
    });
  }

  const token = authHeader.split(' ')[1];
  const decoded = verifyToken(token);

  if (!decoded) {
    return res.status(401).json({
      error: 'Token inválido ou expirado. Por favor, faça login novamente.'
    });
  }

  req.user = decoded; // Ex: { id: 1, email: 'usuario@email.com' }
  next();
}

module.exports = authMiddleware;
