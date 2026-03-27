const { Product, Category, ProductImage, ProductOption, sequelize } = require('../models');
const { Op } = require('sequelize');

const listProducts = async (req, res) => {
    try {
        const { 
            limit = 12, 
            page = 1, 
            fields, 
            match, 
            category_ids, 
            'price-range': priceRange 
        } = req.query;

        const queryOptions = {
            where: {},
            include: [
                { model: Category, as: 'categories', attributes: ['id'], thorough: { attributes: [] } },
                // Mapeia 'path' do banco para 'content' da resposta
                { model: ProductImage, as: 'images', attributes: ['id', ['path', 'content']] },
                { model: ProductOption, as: 'options' }
            ],
            limit: limit === "-1" ? null : parseInt(limit),
            offset: limit === "-1" ? null : (parseInt(page) - 1) * parseInt(limit),
            attributes: fields ? fields.split(',') : undefined,
            distinct: true 
        };

        if (match) {
            queryOptions.where[Op.or] = [
                { name: { [Op.like]: `%${match}%` } },
                { description: { [Op.like]: `%${match}%` } }
            ];
        }

        if (priceRange) {
            const [min, max] = priceRange.split('-').map(Number);
            queryOptions.where.price = { [Op.between]: [min, max] };
        }

        if (category_ids) {
            const ids = category_ids.split(',').map(Number);
            queryOptions.include[0].where = { id: { [Op.in]: ids } };
        }

        const { count, rows } = await Product.findAndCountAll(queryOptions);

        
        const formattedRows = rows.map(product => {
            const p = product.toJSON();
            // Transforma o array de objetos de categorias em array simples de IDs
            p.category_ids = p.categories ? p.categories.map(c => c.id) : [];
            delete p.categories; 
            return p;
        });

        return res.status(200).json({
            data: formattedRows,
            total: count,
            limit: parseInt(limit),
            page: parseInt(page)
        });
    } catch (error) {
        console.error("ERRO LISTAR PRODUTOS:", error);
        return res.status(400).json({ message: "Erro ao buscar produtos" });
    }
};

const getProductById = async (req, res) => {
    try {
        const product = await Product.findByPk(req.params.id, {
            include: [
                { model: Category, as: 'categories', attributes: ['id'], thorough: { attributes: [] } },
                { model: ProductImage, as: 'images', attributes: ['id', ['path', 'content']] },
                { model: ProductOption, as: 'options' }
            ]
        });

        if (!product) return res.status(404).json({ message: "Produto não encontrado" });

        const p = product.toJSON();
        p.category_ids = p.categories ? p.categories.map(c => c.id) : [];
        delete p.categories;

        return res.status(200).json(p);
    } catch (error) {
        console.error("ERRO BUSCAR POR ID:", error);
        return res.status(400).json({ message: "Erro ao buscar produto" });
    }
};

const createProduct = async (req, res) => {
    const t = await sequelize.transaction();
    try {
        const { category_ids, images, options, ...productData } = req.body;
        const product = await Product.create(productData, { transaction: t });

        if (category_ids && category_ids.length > 0) {
            await product.setCategories(category_ids, { transaction: t });
        }

        if (images && images.length > 0) {
            const imageRecords = images.map(img => ({
                product_id: product.id,
                path: img.content, 
                enabled: true
            }));
            await ProductImage.bulkCreate(imageRecords, { transaction: t });
        }

        if (options && options.length > 0) {
            const optionRecords = options.map(opt => {
                // Prevenção de erro caso values seja indefinido 
                let processedValues = '';
                if (Array.isArray(opt.values)) processedValues = opt.values.join(',');
                else if (Array.isArray(opt.value)) processedValues = opt.value.join(',');
                else processedValues = opt.values || opt.value || '';

                return {
                    product_id: product.id,
                    title: opt.title,
                    shape: opt.shape || 'square',
                    radius: parseInt(opt.radius) || 0,
                    type: opt.type || 'text',
                    values: processedValues
                };
            });
            await ProductOption.bulkCreate(optionRecords, { transaction: t });
        }

        await t.commit();
        return res.status(201).send(); 
    } catch (error) {
        await t.rollback();
        console.error("ERRO CRIAR PRODUTO:", error);
        return res.status(400).json({ message: "Erro ao criar produto" });
    }
};

const updateProduct = async (req, res) => {
    const t = await sequelize.transaction();
    try {
        const { category_ids, images, options, ...productData } = req.body;
        const product = await Product.findByPk(req.params.id);
        
        if (!product) {
            await t.rollback();
            return res.status(404).json({ message: "Produto não encontrado" });
        }

        await product.update(productData, { transaction: t });

        if (category_ids) {
            await product.setCategories(category_ids, { transaction: t });
        }

        // Lógica de Sincronização de Imagens (Requisito 04: Delete, Update, Insert)
        if (images) {
            for (const img of images) {
                if (img.id && img.deleted) {
                    await ProductImage.destroy({ where: { id: img.id, product_id: product.id }, transaction: t });
                } else if (img.id) {
                    // Atualiza a imagem existente
                    await ProductImage.update(
                        { path: img.content }, 
                        { where: { id: img.id, product_id: product.id }, transaction: t }
                    );
                } else {
                    // Cria uma nova imagem
                    await ProductImage.create({ product_id: product.id, path: img.content, enabled: true }, { transaction: t });
                }
            }
        }

        // Lógica de Sincronização de Opções (Requisito 04: Delete, Update, Insert)
        if (options) {
            for (const opt of options) {
                
                // Prevenção de erro na conversão de array para string
                let processedValues = '';
                if (Array.isArray(opt.values)) processedValues = opt.values.join(',');
                else if (Array.isArray(opt.value)) processedValues = opt.value.join(',');
                else processedValues = opt.values || opt.value || '';

                if (opt.id && opt.deleted) {
                    await ProductOption.destroy({ where: { id: opt.id, product_id: product.id }, transaction: t });
                } else if (opt.id) {
                    // Atualiza a opção existente
                    await ProductOption.update({
                        title: opt.title,
                        shape: opt.shape,
                        radius: parseInt(opt.radius) || 0,
                        type: opt.type,
                        values: processedValues
                    }, { where: { id: opt.id, product_id: product.id }, transaction: t });
                } else {
                    // Cria uma nova opção
                    await ProductOption.create({
                        product_id: product.id,
                        title: opt.title,
                        shape: opt.shape || 'square',
                        radius: parseInt(opt.radius) || 0,
                        type: opt.type || 'text',
                        values: processedValues
                    }, { transaction: t });
                }
            }
        }

        await t.commit();
        return res.status(204).send();
    } catch (error) {
        await t.rollback();
        console.error("ERRO ATUALIZAR PRODUTO:", error);
        return res.status(400).json({ message: "Erro ao atualizar produto" });
    }
};

const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByPk(req.params.id);
        if (!product) return res.status(404).json({ message: "Produto não encontrado" });
        await product.destroy();
        return res.status(204).send();
    } catch (error) {
        console.error("ERRO DELETAR PRODUTO:", error);
        return res.status(400).json({ message: "Erro ao deletar produto" });
    }
};

module.exports = { listProducts, getProductById, createProduct, updateProduct, deleteProduct };