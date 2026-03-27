const express = require('express');
const router = express.Router();
const userController = require('../controllers/UserController');
const verifyToken = require('../middleware/authMiddleware');

// Rotas Públicas
router.post('/', userController.register); // Cadastro inicial
router.post('/token', userController.generateToken); // Nova rota de geração de Token (Requisito 05)

// Rotas Protegidas (Gestão de Perfil mantida exatamente como você fez)
router.get('/:id', verifyToken, userController.getUserById);
router.put('/:id', verifyToken, userController.updateUser);
router.delete('/:id', verifyToken, userController.deleteUser);

module.exports = router;