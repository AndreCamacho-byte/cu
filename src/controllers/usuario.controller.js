const prisma = require('../data/prisma.js');

const cadastrar = async (req, res) => {
    try {
        const data = req.body;

        const item = await prisma.usuario.create({
            data
        });

        res.status(201).json(item);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const listar = async (req, res) => {
    try {
        const itens = await prisma.usuario.findMany();
        res.status(200).json(itens);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const deletar = async (req, res) => {
    try {
        const { id } = req.params;
        console.log('id recebido:', id, typeof id);

        const item = await prisma.usuario.delete({
            where: { id: parseInt(id) }
        });

        res.status(200).json(item);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const atualizar = async (req, res) => {
    try {
        const { id } = req.params;
        const data = req.body;

        const item = await prisma.usuario.update({
            where: { id: parseInt(id) },
            data
        });

        res.status(200).json(item);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    cadastrar,
    listar,
    deletar,
    atualizar
};