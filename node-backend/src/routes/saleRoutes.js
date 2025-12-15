/**
 * Rutas de Ventas
 */
const express = require('express');
const router = express.Router();
const SaleController = require('../controllers/SaleController');
const { verifyToken, isAdmin, isVendedorOrAdmin } = require('../middlewares/auth');

// Todas las rutas requieren autenticación
router.use(verifyToken);

// Rutas para vendedores y admins
router.get('/mis-ventas', SaleController.getMySales);
router.post('/', isVendedorOrAdmin, SaleController.create);
router.get('/', SaleController.getAll);
router.get('/resumen', isAdmin, SaleController.getSummary);
router.get('/vendedor/:vendedorId', isAdmin, SaleController.getByVendedor);
router.get('/:id', SaleController.getById);

// Solo administradores pueden modificar/eliminar
router.put('/:id', isAdmin, SaleController.update);
router.delete('/:id', isAdmin, SaleController.delete);

module.exports = router;
