const express = require('express');
const router = express.Router();
const authController = require('../controllers/AuthController');

// Rota para geração do token JWT
router.post('/token', authController.login);

module.exports = router;