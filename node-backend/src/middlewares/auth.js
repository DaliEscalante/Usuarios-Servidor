/**
 * Middleware de Autenticación y Autorización
 */
const jwt = require('jsonwebtoken');

// Verificar token JWT
const verifyToken = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ error: 'Token no proporcionado' });
    }

    const token = authHeader.split(' ')[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({ error: 'Token inválido' });
    }
};

// Verificar rol de administrador
const isAdmin = (req, res, next) => {
    if (req.user.rol !== 'admin') {
        return res.status(403).json({ error: 'Acceso denegado. Se requiere rol de administrador' });
    }
    next();
};

// Verificar rol de vendedor o admin
const isVendedorOrAdmin = (req, res, next) => {
    if (req.user.rol !== 'vendedor' && req.user.rol !== 'admin') {
        return res.status(403).json({ error: 'Acceso denegado' });
    }
    next();
};

// Verificar que el usuario accede a sus propios recursos o es admin
const isSelfOrAdmin = (req, res, next) => {
    const userId = req.params.id;
    if (req.user.id !== userId && req.user.rol !== 'admin') {
        return res.status(403).json({ error: 'Acceso denegado' });
    }
    next();
};

module.exports = {
    verifyToken,
    isAdmin,
    isVendedorOrAdmin,
    isSelfOrAdmin
};
