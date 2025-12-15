/**
 * Rutas de Usuarios
 */
const express = require('express');
const router = express.Router();
const UserController = require('../controllers/UserController');
const { verifyToken, isAdmin, isSelfOrAdmin } = require('../middlewares/auth');

// Rutas públicas
router.post('/login', UserController.login);

// Rutas protegidas
router.use(verifyToken);

// Perfil del usuario actual
router.get('/perfil', UserController.getProfile);

// Obtener vendedores (para asignar ventas)
router.get('/vendedores', UserController.getVendedores);

// CRUD - Solo administradores
router.get('/', isAdmin, UserController.getAll);
router.get('/:id', isSelfOrAdmin, UserController.getById);
router.post('/', isAdmin, UserController.create);
router.put('/:id', isSelfOrAdmin, UserController.update);
router.delete('/:id', isAdmin, UserController.delete);
router.patch('/:id/toggle-status', isAdmin, UserController.toggleStatus);

module.exports = router;
