const express = require('express');
const router = express.Router();
const productImageController = require('../controllers/ProductImageController');
const verifyToken = require('../middleware/authMiddleware');

// Rotas protegidas (Apenas admin logado)
router.post('/', verifyToken, productImageController.createProductImage);
router.delete('/:id', verifyToken, productImageController.deleteProductImage);

module.exports = router;