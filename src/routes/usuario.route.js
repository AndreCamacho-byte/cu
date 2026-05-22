const express = require('express');
const router = express.Router();

const {cadastrar, listar, deletar, atualizar} = require('../controllers/usuario.controller');

router.post('/cadastrar', cadastrar);
router.get('/listar', listar);
router.delete('/deletar/:id', deletar);
router.put('/atualizar/:id', atualizar);

module.exports = router;