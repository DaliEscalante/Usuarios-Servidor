/**
 * Controlador de Productos
 * Proxy hacia el backend PHP que maneja MySQL
 */
const ProductService = require('../services/ProductService');

class ProductController {
    // Obtener todos los productos
    async getAll(req, res) {
        try {
            const productos = await ProductService.getAllProducts();
            res.json({ data: productos });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    // Obtener producto por ID
    async getById(req, res) {
        try {
            const producto = await ProductService.getProductById(req.params.id);
            res.json({ data: producto });
        } catch (error) {
            res.status(404).json({ error: error.message });
        }
    }

    // Crear producto (solo admin)
    async create(req, res) {
        try {
            const producto = await ProductService.createProduct(req.body);
            res.status(201).json({ message: 'Producto creado', data: producto });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    // Actualizar producto (solo admin)
    async update(req, res) {
        try {
            const producto = await ProductService.updateProduct(req.params.id, req.body);
            res.json({ message: 'Producto actualizado', data: producto });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    // Eliminar producto (solo admin)
    async delete(req, res) {
        try {
            await ProductService.deleteProduct(req.params.id);
            res.json({ message: 'Producto eliminado' });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    // Buscar productos
    async search(req, res) {
        try {
            const productos = await ProductService.searchProducts(req.query.q);
            res.json({ data: productos });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    // Obtener por categoría
    async getByCategory(req, res) {
        try {
            const productos = await ProductService.getProductsByCategory(req.params.categoria);
            res.json({ data: productos });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = new ProductController();
