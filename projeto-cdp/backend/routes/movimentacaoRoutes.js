const express = require('express');
const router = express.Router();
const movimentacaoController = require('../controllers/movimentacaoController');
const authMiddleware = require('../middlewares/authMiddleware');

router.use(authMiddleware);

router.get('/', movimentacaoController.listar);
router.get('/resumo', movimentacaoController.obterResumo);
router.post('/', movimentacaoController.criar);
router.put('/:id', movimentacaoController.atualizar);
router.delete('/:id', movimentacaoController.excluir);

module.exports = router;
