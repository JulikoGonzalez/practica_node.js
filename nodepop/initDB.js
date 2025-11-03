// initDB.js
const mongoose = require('./lib/connectMongoose');
const Product = require('./models/Product');

async function initDB() {
    try {
        console.log('🧹 Borrando productos antiguos...');
        await Product.deleteMany(); // borrar todos los productos

        console.log('📦 Insertando productos nuevos...');
        await Product.insertMany([
            { name: 'Bicicleta', owner: 'julio', price: 230, tags: ['lifestyle', 'motor'] },
            { name: 'iPhone 13', owner: 'ana', price: 750, tags: ['mobile', 'work'] },
            { name: 'Casco moto', owner: 'julio', price: 60, tags: ['motor'] },
            { name: 'Mochila urbana', owner: 'pedro', price: 35, tags: ['lifestyle', 'work'] },
        ]);

        console.log('✅ Base de datos inicializada correctamente.');
    } catch (err) {
        console.error('❌ Error inicializando la base de datos:', err);
    } finally {
        mongoose.connection.close();
    }
}

initDB();
