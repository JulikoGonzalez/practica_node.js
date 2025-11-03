// testDB.js
const mongoose = require('./lib/connectMongoose');

async function testConnection() {
    try {
        console.log('Conectando a MongoDB...');
        await mongoose.connection.asPromise(); // Espera a que se conecte
        console.log('✅ Conexión establecida correctamente.');
        process.exit(0); // Terminar el script
    } catch (err) {
        console.error('❌ Error conectando a MongoDB:', err);
        process.exit(1);
    }
}

testConnection();
