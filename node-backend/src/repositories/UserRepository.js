/**
 * Repository para Usuarios
 * Extiende BaseRepository - Principio Open/Closed (SOLID)
 */
const BaseRepository = require('./BaseRepository');
const { db } = require('../config/firebase');

class UserRepository extends BaseRepository {
    constructor() {
        super(db, 'usuarios');
    }

    // Buscar usuario por email
    async findByEmail(email) {
        const users = await this.findByField('email', email);
        return users.length > 0 ? users[0] : null;
    }

    // Obtener usuarios por rol
    async findByRole(rol) {
        return this.findByField('rol', rol);
    }

    // Obtener solo vendedores
    async findVendedores() {
        return this.findByRole('vendedor');
    }

    // Actualizar estado del usuario (activo/inactivo)
    async updateStatus(id, activo) {
        return this.update(id, { activo });
    }
}

module.exports = new UserRepository();
