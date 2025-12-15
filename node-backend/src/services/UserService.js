/**
 * Servicio de Usuarios
 * PRINCIPIO SOLID: Dependency Inversion - depende de abstracciones (Repository)
 */
const UserRepository = require('../repositories/UserRepository');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

class UserService {
    // Crear usuario
    async createUser(userData) {
        // Verificar si el email ya existe
        const existingUser = await UserRepository.findByEmail(userData.email);
        if (existingUser) {
            throw new Error('El email ya está registrado');
        }

        // Encriptar contraseña
        const hashedPassword = await bcrypt.hash(userData.password, 10);

        const user = {
            nombre: userData.nombre,
            email: userData.email,
            password: hashedPassword,
            rol: userData.rol || 'vendedor', // admin, vendedor
            activo: true
        };

        return UserRepository.create(user);
    }

    // Obtener todos los usuarios
    async getAllUsers() {
        const users = await UserRepository.findAll();
        // Remover passwords de la respuesta
        return users.map(({ password, ...user }) => user);
    }

    // Obtener usuario por ID
    async getUserById(id) {
        const user = await UserRepository.findById(id);
        if (!user) {
            throw new Error('Usuario no encontrado');
        }
        const { password, ...userWithoutPassword } = user;
        return userWithoutPassword;
    }

    // Actualizar usuario
    async updateUser(id, userData) {
        const user = await UserRepository.findById(id);
        if (!user) {
            throw new Error('Usuario no encontrado');
        }

        const updateData = { ...userData };
        if (userData.password) {
            updateData.password = await bcrypt.hash(userData.password, 10);
        }

        return UserRepository.update(id, updateData);
    }

    // Eliminar usuario (baja)
    async deleteUser(id) {
        const user = await UserRepository.findById(id);
        if (!user) {
            throw new Error('Usuario no encontrado');
        }
        return UserRepository.delete(id);
    }

    // Login
    async login(email, password) {
        const user = await UserRepository.findByEmail(email);
        if (!user) {
            throw new Error('Credenciales inválidas');
        }

        if (!user.activo) {
            throw new Error('Usuario desactivado');
        }

        const isValidPassword = await bcrypt.compare(password, user.password);
        if (!isValidPassword) {
            throw new Error('Credenciales inválidas');
        }

        const token = jwt.sign(
            { id: user.id, email: user.email, rol: user.rol },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );

        const { password: _, ...userWithoutPassword } = user;
        return { user: userWithoutPassword, token };
    }

    // Obtener vendedores
    async getVendedores() {
        return UserRepository.findVendedores();
    }

    // Cambiar estado de usuario
    async toggleUserStatus(id) {
        const user = await UserRepository.findById(id);
        if (!user) {
            throw new Error('Usuario no encontrado');
        }
        return UserRepository.updateStatus(id, !user.activo);
    }
}

module.exports = new UserService();
