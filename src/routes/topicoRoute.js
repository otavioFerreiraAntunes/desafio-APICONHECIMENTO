const express = require('express');
const router = express.Router();
const topicosController = require('../controllers/topicoController');

// Rotas para a tabela Tópicos
router.get('/', topicosController.listarTodos);
router.get('/:id', topicosController.buscarPorId);
router.post('/', topicosController.criar);
router.put('/:id', topicosController.atualizar);
router.delete('/:id', topicosController.deletar);

module.exports = router;