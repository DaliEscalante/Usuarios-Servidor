/**
 * Servicio de Ventas
 * Las ventas están asociadas a un vendedor
 */
const SaleRepository = require('../repositories/SaleRepository');
const axios = require('axios');

class SaleService {
    // Crear venta
    async createSale(ventaData) {
        // Validar que tenga vendedor asociado
        if (!ventaData.vendedorId) {
            throw new Error('La venta debe tener un vendedor asociado');
        }

        // Calcular total
        const total = ventaData.productos.reduce((sum, prod) => {
            return sum + (prod.precio * prod.cantidad);
        }, 0);

        const venta = {
            vendedorId: ventaData.vendedorId,
            vendedorNombre: ventaData.vendedorNombre,
            cliente: ventaData.cliente,
            productos: ventaData.productos,
            total,
            metodoPago: ventaData.metodoPago || 'efectivo'
        };

        return SaleRepository.createSale(venta);
    }

    // Obtener todas las ventas
    async getAllSales() {
        return SaleRepository.findAll();
    }

    // Obtener venta por ID
    async getSaleById(id) {
        const sale = await SaleRepository.findById(id);
        if (!sale) {
            throw new Error('Venta no encontrada');
        }
        return sale;
    }

    // Obtener ventas de un vendedor
    async getSalesByVendedor(vendedorId) {
        return SaleRepository.findByVendedor(vendedorId);
    }

    // Actualizar venta
    async updateSale(id, ventaData) {
        const sale = await SaleRepository.findById(id);
        if (!sale) {
            throw new Error('Venta no encontrada');
        }

        if (ventaData.productos) {
            ventaData.total = ventaData.productos.reduce((sum, prod) => {
                return sum + (prod.precio * prod.cantidad);
            }, 0);
        }

        return SaleRepository.update(id, ventaData);
    }

    // Eliminar venta
    async deleteSale(id) {
        const sale = await SaleRepository.findById(id);
        if (!sale) {
            throw new Error('Venta no encontrada');
        }
        return SaleRepository.delete(id);
    }

    // Obtener resumen de ventas
    async getSalesSummary() {
        const ventas = await SaleRepository.findAll();
        const totalVentas = ventas.length;
        const montoTotal = ventas.reduce((sum, v) => sum + (v.total || 0), 0);

        // Agrupar por vendedor
        const ventasPorVendedor = {};
        ventas.forEach(venta => {
            const vid = venta.vendedorId;
            if (!ventasPorVendedor[vid]) {
                ventasPorVendedor[vid] = {
                    vendedorId: vid,
                    vendedorNombre: venta.vendedorNombre,
                    cantidad: 0,
                    total: 0
                };
            }
            ventasPorVendedor[vid].cantidad++;
            ventasPorVendedor[vid].total += venta.total || 0;
        });

        return {
            totalVentas,
            montoTotal,
            ventasPorVendedor: Object.values(ventasPorVendedor)
        };
    }

    // Obtener ventas por rango de fecha
    async getSalesByDateRange(startDate, endDate) {
        return SaleRepository.findByDateRange(startDate, endDate);
    }
}

module.exports = new SaleService();
