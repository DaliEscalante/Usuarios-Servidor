/**
 * Rutas de Productos
 * Proxy hacia el backend PHP
 */
const express = require('express');
const router = express.Router();
const ProductController = require('../controllers/ProductController');
const { verifyToken, isAdmin } = require('../middlewares/auth');

// Rutas públicas (para ver productos)
router.get('/', ProductController.getAll);
router.get('/search', ProductController.search);
router.get('/categoria/:categoria', ProductController.getByCategory);
router.get('/:id', ProductController.getById);

// Rutas protegidas (solo admin puede modificar productos)
router.use(verifyToken);
router.post('/', isAdmin, ProductController.create);
router.put('/:id', isAdmin, ProductController.update);
router.delete('/:id', isAdmin, ProductController.delete);

module.exports = router;
