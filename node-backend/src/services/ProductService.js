/**
 * Servicio de Productos
 * Actúa como proxy hacia el backend PHP que maneja MySQL
 */
const axios = require('axios');

const PHP_BACKEND_URL = process.env.PHP_BACKEND_URL || 'http://localhost:8080';

class ProductService {
    constructor() {
        this.apiUrl = `${PHP_BACKEND_URL}/api/productos`;
    }

    // Obtener todos los productos
    async getAllProducts() {
        try {
            const response = await axios.get(this.apiUrl);
            return response.data;
        } catch (error) {
            throw new Error('Error al obtener productos: ' + error.message);
        }
    }

    // Obtener producto por ID
    async getProductById(id) {
        try {
            const response = await axios.get(`${this.apiUrl}/${id}`);
            return response.data;
        } catch (error) {
            throw new Error('Error al obtener producto: ' + error.message);
        }
    }

    // Crear producto
    async createProduct(productData) {
        try {
            const response = await axios.post(this.apiUrl, productData);
            return response.data;
        } catch (error) {
            throw new Error('Error al crear producto: ' + error.message);
        }
    }

    // Actualizar producto
    async updateProduct(id, productData) {
        try {
            const response = await axios.put(`${this.apiUrl}/${id}`, productData);
            return response.data;
        } catch (error) {
            throw new Error('Error al actualizar producto: ' + error.message);
        }
    }

    // Eliminar producto
    async deleteProduct(id) {
        try {
            const response = await axios.delete(`${this.apiUrl}/${id}`);
            return response.data;
        } catch (error) {
            throw new Error('Error al eliminar producto: ' + error.message);
        }
    }

    // Buscar productos
    async searchProducts(query) {
        try {
            const response = await axios.get(`${this.apiUrl}/search`, {
                params: { q: query }
            });
            return response.data;
        } catch (error) {
            throw new Error('Error al buscar productos: ' + error.message);
        }
    }

    // Obtener productos por categoría
    async getProductsByCategory(categoria) {
        try {
            const response = await axios.get(`${this.apiUrl}/categoria/${categoria}`);
            return response.data;
        } catch (error) {
            throw new Error('Error al obtener productos por categoría: ' + error.message);
        }
    }
}

module.exports = new ProductService();
