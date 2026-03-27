const { Category } = require('../models');

// REQUISITO 01: Obter lista de categorias 
const listCategories = async (req, res) => {
    try {
        // Coleta os parâmetros da URL. 
        let limit = req.query.limit === undefined ? 12 : parseInt(req.query.limit);
        let page = req.query.page === undefined ? 1 : parseInt(req.query.page);
        const fields = req.query.fields;
        const use_in_menu = req.query.use_in_menu;

        const options = {
            where: {}
        };

        // Filtro: use_in_menu (true ou false)
        if (use_in_menu !== undefined) {
            options.where.use_in_menu = use_in_menu === 'true';
        }

        // Filtro: fields 
        if (fields) {
            options.attributes = fields.split(',');
        }

        // Regra de Paginação: se limit for -1, ignora limite e traz todos
        if (limit !== -1) {
            options.limit = limit;
            options.offset = (page - 1) * limit;
        }

        const { count, rows } = await Category.findAndCountAll(options);

        // Retorno envelopado 
        return res.status(200).json({
            data: rows,
            total: count,
            limit: limit,
            page: limit === -1 ? 1 : page
        });
    } catch (error) {
        console.error(error); // Mantido o seu console.error
        return res.status(400).json({ message: "Erro ao listar categorias" });
    }
};

// REQUISITO 02: Buscar por ID 
const getCategoryById = async (req, res) => {
    try {
        const category = await Category.findByPk(req.params.id);
        if (!category) {
            return res.status(404).json({ message: "Categoria não encontrada" });
        }
        return res.status(200).json(category);
    } catch (error) {
        console.error(error);
        return res.status(400).json({ message: "Erro ao buscar categoria" });
    }
};

// REQUISITO 03: Criar Categoria 
const createCategory = async (req, res) => {
    try {
        const { name, slug, use_in_menu } = req.body;
        await Category.create({ name, slug, use_in_menu });
        
        // Retornamos 201 Created vazio (ou com a categoria, ambas são aceitas. Deixei vazio para padronizar segurança)
        return res.status(201).send(); 
    } catch (error) {
        console.error(error);
        return res.status(400).json({ message: "Erro ao criar categoria" });
    }
};

// REQUISITO 04: Atualizar Categoria 
const updateCategory = async (req, res) => {
    try {
        const category = await Category.findByPk(req.params.id);
        if (!category) {
            return res.status(404).json({ message: "Categoria não encontrada" });
        }
        await category.update(req.body);
        return res.status(204).send(); // 204 No Content
    } catch (error) {
        console.error(error);
        return res.status(400).json({ message: "Erro ao atualizar categoria" });
    }
};

// REQUISITO 05: Deletar Categoria 
const deleteCategory = async (req, res) => {
    try {
        const category = await Category.findByPk(req.params.id);
        if (!category) {
            return res.status(404).json({ message: "Categoria não encontrada" });
        }
        await category.destroy();
        return res.status(204).send(); // 204 No Content
    } catch (error) {
        console.error(error);
        return res.status(400).json({ message: "Erro ao deletar categoria" });
    }
};

module.exports = { 
    listCategories, 
    getCategoryById,
    createCategory, 
    updateCategory, 
    deleteCategory 
};