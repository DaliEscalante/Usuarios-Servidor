/**
 * Rutas de Reportes
 */
const express = require('express');
const router = express.Router();
const ReportController = require('../controllers/ReportController');
const { verifyToken, isAdmin } = require('../middlewares/auth');

// Todas las rutas requieren autenticación
router.use(verifyToken);

// Reportes de ventas (vendedores ven sus propias ventas, admin ve todas)
router.get('/ventas/pdf', ReportController.salesPDF);
router.get('/ventas/excel', ReportController.salesExcel);

// Reportes de productos (accesible para todos los usuarios autenticados)
router.get('/productos/pdf', ReportController.productsPDF);
router.get('/productos/excel', ReportController.productsExcel);

// Reporte de usuarios (solo admin)
router.get('/usuarios/pdf', isAdmin, ReportController.usersPDF);

module.exports = router;
