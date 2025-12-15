/**
 * Servidor Principal - Node.js Backend
 * Sistema de Ventas
 *
 * Patrón de Diseño: Repository Pattern
 * Principio SOLID: Single Responsibility Principle (SRP)
 */
require('dotenv').config();
const express = require('express');
const cors = require('cors');

const userRoutes = require('./routes/userRoutes');
const saleRoutes = require('./routes/saleRoutes');
const productRoutes = require('./routes/productRoutes');
const reportRoutes = require('./routes/reportRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas
app.use('/api/usuarios', userRoutes);
app.use('/api/ventas', saleRoutes);
app.use('/api/productos', productRoutes);
app.use('/api/reportes', reportRoutes);

// Ruta de estado
app.get('/api/health', (req, res) => {
    res.json({
        status: 'OK',
        message: 'Sistema de Ventas - Backend Node.js',
        timestamp: new Date().toISOString()
    });
});

// Manejo de errores global
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Error interno del servidor' });
});

// Ruta no encontrada
app.use((req, res) => {
    res.status(404).json({ error: 'Ruta no encontrada' });
});

app.listen(PORT, () => {
    console.log(`Servidor Node.js corriendo en puerto ${PORT}`);
    console.log(`API disponible en http://localhost:${PORT}/api`);
});
