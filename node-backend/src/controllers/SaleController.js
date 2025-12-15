/**
 * Controlador de Ventas
 * CRUD completo con ventas asociadas a vendedores
 */
const SaleService = require('../services/SaleService');

class SaleController {
    // Alta - Crear venta
    async create(req, res) {
        try {
            // Asociar la venta al vendedor actual si no se especifica
            const ventaData = {
                ...req.body,
                vendedorId: req.body.vendedorId || req.user.id,
                vendedorNombre: req.body.vendedorNombre || req.user.nombre
            };
            const venta = await SaleService.createSale(ventaData);
            res.status(201).json({ message: 'Venta registrada exitosamente', data: venta });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    // Consulta - Obtener todas las ventas
    async getAll(req, res) {
        try {
            let ventas;
            // Si es vendedor, solo ve sus ventas. Admin ve todas
            if (req.user.rol === 'vendedor') {
                ventas = await SaleService.getSalesByVendedor(req.user.id);
            } else {
                ventas = await SaleService.getAllSales();
            }
            res.json({ data: ventas });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    // Consulta - Obtener venta por ID
    async getById(req, res) {
        try {
            const venta = await SaleService.getSaleById(req.params.id);
            // Verificar que el vendedor solo vea sus propias ventas
            if (req.user.rol === 'vendedor' && venta.vendedorId !== req.user.id) {
                return res.status(403).json({ error: 'Acceso denegado' });
            }
            res.json({ data: venta });
        } catch (error) {
            res.status(404).json({ error: error.message });
        }
    }

    // Consulta - Obtener ventas de un vendedor
    async getByVendedor(req, res) {
        try {
            const ventas = await SaleService.getSalesByVendedor(req.params.vendedorId);
            res.json({ data: ventas });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    // Modificación - Actualizar venta
    async update(req, res) {
        try {
            const venta = await SaleService.updateSale(req.params.id, req.body);
            res.json({ message: 'Venta actualizada', data: venta });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    // Baja - Eliminar venta
    async delete(req, res) {
        try {
            await SaleService.deleteSale(req.params.id);
            res.json({ message: 'Venta eliminada exitosamente' });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    // Obtener resumen de ventas
    async getSummary(req, res) {
        try {
            const summary = await SaleService.getSalesSummary();
            res.json({ data: summary });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    // Mis ventas (para vendedores)
    async getMySales(req, res) {
        try {
            const ventas = await SaleService.getSalesByVendedor(req.user.id);
            res.json({ data: ventas });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = new SaleController();
