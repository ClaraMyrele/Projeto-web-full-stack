const { User } = require('../models');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// POST /v1/user (Cadastro)
const register = async (req, res) => {
    try {
        const { firstname, surname, email, password, confirmPassword } = req.body;

        if (!firstname || !surname || !email || !password || !confirmPassword) {
            return res.status(400).json({ message: "Dados incompletos" });
        }

        if (password !== confirmPassword) {
            return res.status(400).json({ message: "As senhas não conferem" });
        }

        const userExists = await User.findOne({ where: { email } });
        if (userExists) {
            return res.status(400).json({ message: "E-mail já cadastrado" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await User.create({
            firstname,
            surname,
            email,
            password: hashedPassword
        });

        // Status 201 sem corpo conforme Seção 02, Requisição 02
        return res.status(201).send();
    } catch (error) {
        return res.status(400).json({ message: "Erro ao cadastrar usuário" });
    }
};

// GET /v1/user/:id
const getUserById = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id, {
            attributes: ['id', 'firstname', 'surname', 'email'] 
        });
        
        if (!user) {
            return res.status(404).json({ message: "Usuário não encontrado" });
        }
        return res.status(200).json(user);
    } catch (error) {
        return res.status(400).json({ message: "Erro ao buscar usuário" });
    }
};

// PUT /v1/user/:id
const updateUser = async (req, res) => {
    try {
        const { firstname, surname, email } = req.body;
        const user = await User.findByPk(req.params.id);
        
        if (!user) {
            return res.status(404).json({ message: "Usuário não encontrado" });
        }

        await user.update({ firstname, surname, email });
        // Status 204 sem corpo conforme Seção 02, Requisição 04
        return res.status(204).send();
    } catch (error) {
        return res.status(400).json({ message: "Erro ao atualizar usuário" });
    }
};

// DELETE /v1/user/:id
const deleteUser = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id);
        if (!user) {
            return res.status(404).json({ message: "Usuário não encontrado" });
        }

        await user.destroy();
        // Status 204 sem corpo conforme Seção 02, Requisição 05
        return res.status(204).send();
    } catch (error) {
        return res.status(400).json({ message: "Erro ao deletar usuário" });
    }
};

// POST /v1/user/token (Geração de Token)
const generateToken = async (req, res) => {
    try {
        const { email, password } = req.body;
        
        if (!email || !password) {
            return res.status(400).json({ message: "E-mail e senha são obrigatórios" });
        }

        const user = await User.findOne({ where: { email } });

        // Validação unificada de segurança
        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(400).json({ message: "E-mail ou senha incorretos" });
        }

        const token = jwt.sign(
            { id: user.id }, 
            process.env.JWT_SECRET, 
            { expiresIn: '1d' }
        );

        // Retorno exato conforme Seção 05, Requisição 01
        return res.status(200).json({ token });
    } catch (error) {
        return res.status(400).json({ message: "Erro ao processar login" });
    }
};

module.exports = { register, getUserById, updateUser, deleteUser, generateToken };