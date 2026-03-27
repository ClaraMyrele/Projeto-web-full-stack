const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/CategoryController');
const verifyToken = require('../middleware/authMiddleware');

// Rotas públicas (Navegação da loja)
router.get('/search', categoryController.listCategories);
router.get('/:id', categoryController.getCategoryById);

// Rotas protegidas (Painel Administrativo)
router.post('/', verifyToken, categoryController.createCategory);
router.put('/:id', verifyToken, categoryController.updateCategory);
router.delete('/:id', verifyToken, categoryController.deleteCategory);

module.exports = router;