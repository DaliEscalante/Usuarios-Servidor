/**
 * Script para crear usuario administrador inicial
 * Ejecutar: node src/scripts/createAdmin.js
 */
require('dotenv').config();
const { db } = require('../config/firebase');
const bcrypt = require('bcryptjs');

async function createAdmin() {
    const adminData = {
        nombre: 'Administrador',
        email: 'admin@sistema.com',
        password: await bcrypt.hash('admin123', 10),
        rol: 'admin',
        activo: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };

    try {
        // Verificar si ya existe
        const existing = await db.collection('usuarios')
            .where('email', '==', adminData.email)
            .get();

        if (!existing.empty) {
            console.log('El usuario administrador ya existe');
            process.exit(0);
        }

        const docRef = await db.collection('usuarios').add(adminData);
        console.log('Usuario administrador creado exitosamente');
        console.log('ID:', docRef.id);
        console.log('Email: admin@sistema.com');
        console.log('Password: admin123');
        process.exit(0);
    } catch (error) {
        console.error('Error:', error.message);
        process.exit(1);
    }
}

createAdmin();
