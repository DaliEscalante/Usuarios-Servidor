/**
 * Controlador de Reportes
 * Genera reportes en PDF y Excel
 */
const ReportService = require('../services/ReportService');
const SaleService = require('../services/SaleService');
const UserService = require('../services/UserService');
const ProductService = require('../services/ProductService');

class ReportController {
    // Reporte de ventas en PDF
    async salesPDF(req, res) {
        try {
            let ventas;
            if (req.user.rol === 'vendedor') {
                ventas = await SaleService.getSalesByVendedor(req.user.id);
            } else {
                ventas = await SaleService.getAllSales();
            }

            const pdfBuffer = await ReportService.generateSalesPDF(ventas);

            res.setHeader('Content-Type', 'application/pdf');
            res.setHeader('Content-Disposition', 'attachment; filename=reporte-ventas.pdf');
            res.send(pdfBuffer);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    // Reporte de ventas en Excel
    async salesExcel(req, res) {
        try {
            let ventas;
            if (req.user.rol === 'vendedor') {
                ventas = await SaleService.getSalesByVendedor(req.user.id);
            } else {
                ventas = await SaleService.getAllSales();
            }

            const excelBuffer = await ReportService.generateSalesExcel(ventas);

            res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
            res.setHeader('Content-Disposition', 'attachment; filename=reporte-ventas.xlsx');
            res.send(excelBuffer);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    // Reporte de productos en PDF
    async productsPDF(req, res) {
        try {
            const productos = await ProductService.getAllProducts();
            const pdfBuffer = await ReportService.generateProductsPDF(productos);

            res.setHeader('Content-Type', 'application/pdf');
            res.setHeader('Content-Disposition', 'attachment; filename=catalogo-productos.pdf');
            res.send(pdfBuffer);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    // Reporte de productos en Excel
    async productsExcel(req, res) {
        try {
            const productos = await ProductService.getAllProducts();
            const excelBuffer = await ReportService.generateProductsExcel(productos);

            res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
            res.setHeader('Content-Disposition', 'attachment; filename=catalogo-productos.xlsx');
            res.send(excelBuffer);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    // Reporte de usuarios en PDF (solo admin)
    async usersPDF(req, res) {
        try {
            const usuarios = await UserService.getAllUsers();
            const pdfBuffer = await ReportService.generateUsersPDF(usuarios);

            res.setHeader('Content-Type', 'application/pdf');
            res.setHeader('Content-Disposition', 'attachment; filename=reporte-usuarios.pdf');
            res.send(pdfBuffer);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = new ReportController();
