const { ProductOption } = require('../models');

const createOption = async (req, res) => {
    try {
        const option = await ProductOption.create(req.body);
        return res.status(201).json(option);
    } catch (error) {
        console.error("ERRO CRIAR OPÇÃO:", error);
        return res.status(400).json({ message: "Erro ao criar opção" });
    }
};

const updateOption = async (req, res) => {
    try {
        const option = await ProductOption.findByPk(req.params.id);
        if (!option) {
            return res.status(404).json({ message: "Opção não encontrada" });
        }
        await option.update(req.body);
        return res.status(204).send();
    } catch (error) {
        console.error("ERRO ATUALIZAR OPÇÃO:", error);
        return res.status(400).json({ message: "Erro ao atualizar opção" });
    }
};

const deleteOption = async (req, res) => {
    try {
        const option = await ProductOption.findByPk(req.params.id);
        if (!option) {
            return res.status(404).json({ message: "Opção não encontrada" });
        }
        await option.destroy();
        return res.status(204).send();
    } catch (error) {
        console.error("ERRO DELETAR OPÇÃO:", error);
        return res.status(400).json({ message: "Erro ao deletar opção" });
    }
};

module.exports = { createOption, updateOption, deleteOption };