const prisma = require('../data/prisma.js');

const cadastrar = async (req, res) => {
    try {
        const data = req.body;

        const item = await prisma.escola.create({
            data
        });

        res.status(201).json(item);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const listar = async (req, res) => {
    try {
        const itens = await prisma.escola.findMany({
            include: { alunos: true }
        });

        res.status(200).json(itens);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const buscarPorId = async (req, res) => {
    try {
        const { id } = req.params;

        const item = await prisma.escola.findUnique({
            where: { id: parseInt(id) },
            include: { alunos: true }
        });

        if (!item) {
            return res.status(404).json({ error: 'Escola não encontrada' });
        }

        res.status(200).json(item);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const atualizar = async (req, res) => {
    try {
        const { id } = req.params;
        const data = req.body;

        const item = await prisma.escola.update({
            where: { id: parseInt(id) },
            data
        });

        res.status(200).json(item);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const deletar = async (req, res) => {
    try {
        const { id } = req.params;

        const item = await prisma.escola.delete({
            where: { id: parseInt(id) }
        });

        res.status(200).json(item);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    cadastrar,
    listar,
    buscarPorId,
    atualizar,
    deletar
};