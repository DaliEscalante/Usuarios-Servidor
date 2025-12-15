/**
 * Repository para Ventas
 * Las ventas están asociadas a un vendedor (vendedorId)
 */
const BaseRepository = require('./BaseRepository');
const { db } = require('../config/firebase');

class SaleRepository extends BaseRepository {
    constructor() {
        super(db, 'ventas');
    }

    // Obtener ventas de un vendedor específico
    async findByVendedor(vendedorId) {
        return this.findByField('vendedorId', vendedorId);
    }

    // Obtener ventas por fecha
    async findByDateRange(startDate, endDate) {
        const snapshot = await this.collection
            .where('fecha', '>=', startDate)
            .where('fecha', '<=', endDate)
            .get();

        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
    }

    // Crear venta con productos
    async createSale(ventaData) {
        const venta = {
            ...ventaData,
            fecha: new Date().toISOString(),
            estado: 'completada'
        };
        return this.create(venta);
    }

    // Obtener resumen de ventas por vendedor
    async getSalesSummaryByVendedor(vendedorId) {
        const ventas = await this.findByVendedor(vendedorId);
        const total = ventas.reduce((sum, venta) => sum + (venta.total || 0), 0);
        return {
            vendedorId,
            totalVentas: ventas.length,
            montoTotal: total
        };
    }
}

module.exports = new SaleRepository();
