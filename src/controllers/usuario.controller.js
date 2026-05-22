const prisma = require('../data/prisma.js');

const cadastrar = async (req, res) => {
    const data = req.body;

    const item = await prisma.usuario.create({
        data
    });

    res.status(201).json(item);
};

const listar = async (req, res) => {
    const itens = await prisma.usuario.findMany();
    res.status(200).json(itens);
};

const deletar = async (req, res) => {
   const data = req.params;

 const item = await prisma.usuario.delete({
    where: { id: data.id }
   });

   res.status(200).json(item);
};



const atualizar = async (req, res) => {
    const { data } = req.params;
    const data = req.body;

    const item = await prisma.usuario.update({
        where: { id: data.id },
        data
    });

    res.status(200).json(item);
};

module.exports = {
    cadastrar,
    listar,
    deletar,
    atualizar
};