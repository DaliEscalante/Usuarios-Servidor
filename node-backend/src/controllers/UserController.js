/**
 * Controlador de Usuarios
 * CRUD: Altas, Bajas, Consultas y Modificaciones
 */
const UserService = require('../services/UserService');

class UserController {
    // Alta - Crear usuario
    async create(req, res) {
        try {
            const user = await UserService.createUser(req.body);
            res.status(201).json({ message: 'Usuario creado exitosamente', data: user });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    // Consulta - Obtener todos los usuarios
    async getAll(req, res) {
        try {
            const users = await UserService.getAllUsers();
            res.json({ data: users });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    // Consulta - Obtener usuario por ID
    async getById(req, res) {
        try {
            const user = await UserService.getUserById(req.params.id);
            res.json({ data: user });
        } catch (error) {
            res.status(404).json({ error: error.message });
        }
    }

    // Modificación - Actualizar usuario
    async update(req, res) {
        try {
            const user = await UserService.updateUser(req.params.id, req.body);
            res.json({ message: 'Usuario actualizado', data: user });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    // Baja - Eliminar usuario
    async delete(req, res) {
        try {
            await UserService.deleteUser(req.params.id);
            res.json({ message: 'Usuario eliminado exitosamente' });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    // Login
    async login(req, res) {
        try {
            const { email, password } = req.body;
            const result = await UserService.login(email, password);
            res.json({ message: 'Login exitoso', data: result });
        } catch (error) {
            res.status(401).json({ error: error.message });
        }
    }

    // Obtener vendedores
    async getVendedores(req, res) {
        try {
            const vendedores = await UserService.getVendedores();
            res.json({ data: vendedores });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    // Cambiar estado de usuario
    async toggleStatus(req, res) {
        try {
            const user = await UserService.toggleUserStatus(req.params.id);
            res.json({ message: 'Estado actualizado', data: user });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    // Obtener perfil del usuario actual
    async getProfile(req, res) {
        try {
            const user = await UserService.getUserById(req.user.id);
            res.json({ data: user });
        } catch (error) {
            res.status(404).json({ error: error.message });
        }
    }
}

module.exports = new UserController();
