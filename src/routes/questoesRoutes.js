const express = require('express');
const router = express.Router();
const questoesController = require('../controllers/questoesController');

// Rotas Específicas (Sempre antes do /:id)
router.get('/detalhes', questoesController.listarDetalhesView);
router.get('/topico/:topid', questoesController.listarPorTopico);
router.get('/buscar/:termo', questoesController.listarPorTermo);

// Rotas CRUD
router.get('/', questoesController.listarTodos);
router.get('/:id', questoesController.buscarPorId);
router.post('/', questoesController.criar);
router.put('/:id', questoesController.atualizar);
router.delete('/:id', questoesController.deletar);

module.exports = router;