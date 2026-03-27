const express = require('express');
const router = express.Router();
const productOptionController = require('../controllers/ProductOptionController');
const verifyToken = require('../middleware/authMiddleware');

// Rotas protegidas (Gestão de variações de produto)
router.post('/', verifyToken, productOptionController.createOption);
router.put('/:id', verifyToken, productOptionController.updateOption);
router.delete('/:id', verifyToken, productOptionController.deleteOption);

module.exports = router;