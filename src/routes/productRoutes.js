const express = require('express');
const router = express.Router();
const productController = require('../controllers/ProductController');
const verifyToken = require('../middleware/authMiddleware');

// Rotas Abertas (Públicas)
// A URL final será http://localhost:3000/v1/product/search
router.get('/search', productController.listProducts);

// A URL final será http://localhost:3000/v1/product/:id
router.get('/:id', productController.getProductById);

// Rotas Protegidas (Exigem o Token)
// O "/" aqui herda o "/v1/product" do app.js
router.post('/', verifyToken, productController.createProduct);
router.put('/:id', verifyToken, productController.updateProduct);
router.delete('/:id', verifyToken, productController.deleteProduct);

module.exports = router;