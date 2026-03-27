const { ProductImage } = require('../models');

const createProductImage = async (req, res) => {
    try {
        const image = await ProductImage.create(req.body);
        return res.status(201).json(image);
    } catch (error) {
        console.error("ERRO ADICIONAR IMAGEM:", error);
        return res.status(400).json({ message: "Erro ao adicionar imagem" });
    }
};

const deleteProductImage = async (req, res) => {
    try {
        const image = await ProductImage.findByPk(req.params.id);
        if (!image) {
            return res.status(404).json({ message: "Imagem não encontrada" });
        }
        await image.destroy();
        return res.status(204).send();
    } catch (error) {
        console.error("ERRO DELETAR IMAGEM:", error);
        return res.status(400).json({ message: "Erro ao deletar imagem" });
    }
};

module.exports = { createProductImage, deleteProductImage };