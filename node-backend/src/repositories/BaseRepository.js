/**
 * PATRÓN DE DISEÑO: Repository Pattern
 * PRINCIPIO SOLID: Single Responsibility Principle (SRP)
 *
 * Cada repositorio tiene una única responsabilidad:
 * gestionar el acceso a datos de una entidad específica
 */

class BaseRepository {
    constructor(db, collectionName) {
        this.collection = db.collection(collectionName);
        this.collectionName = collectionName;
    }

    // Crear un documento
    async create(data) {
        const docRef = await this.collection.add({
            ...data,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        });
        return { id: docRef.id, ...data };
    }

    // Obtener todos los documentos
    async findAll() {
        const snapshot = await this.collection.get();
        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
    }

    // Obtener por ID
    async findById(id) {
        const doc = await this.collection.doc(id).get();
        if (!doc.exists) {
            return null;
        }
        return { id: doc.id, ...doc.data() };
    }

    // Actualizar documento
    async update(id, data) {
        await this.collection.doc(id).update({
            ...data,
            updatedAt: new Date().toISOString()
        });
        return this.findById(id);
    }

    // Eliminar documento
    async delete(id) {
        await this.collection.doc(id).delete();
        return { id, deleted: true };
    }

    // Buscar por campo específico
    async findByField(field, value) {
        const snapshot = await this.collection.where(field, '==', value).get();
        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
    }
}

module.exports = BaseRepository;
