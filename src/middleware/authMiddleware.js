const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];

    // Seção 05, Req 02: Se não houver token, retornar 400
    if (!authHeader) {
        return res.status(400).json({ message: "Token de autorização não enviado" });
    }

    // Limpeza do Bearer
    const token = authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : authHeader;

    try {
        const secret = process.env.JWT_SECRET;
        if (!secret) throw new Error("JWT_SECRET missing");

        const decoded = jwt.verify(token, secret);
        req.userId = decoded.id;
        next();
    } catch (err) {
        // Seção 05, Requisição 02: Se o token for inválido/expirado, retornar 400
        return res.status(400).json({ message: "Token inválido ou incorreto" });
    }
};

module.exports = verifyToken;