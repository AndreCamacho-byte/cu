const express = require('express');
const router = express.Router();

const { cadastrar, listar, buscarPorId, atualizar, deletar } = require('../controllers/escola.controller');

router.post('/cadastrar', cadastrar);
router.get('/listar', listar);
router.get('/buscar/:id', buscarPorId);
router.put('/atualizar/:id', atualizar);
router.delete('/deletar/:id', deletar);

module.exports = router;