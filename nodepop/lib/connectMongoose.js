// lib/connectMongoose.js
const mongoose = require('mongoose');

// URL de conexión a tu base de datos local
const mongoUrl = 'mongodb://127.0.0.1:27017/nodepop';

// Conectamos a MongoDB
mongoose.connect(mongoUrl)
    .then(() => console.log('✅ Conectado a MongoDB:', mongoUrl))
    .catch(err => console.error('❌ Error de conexión a MongoDB:', err));

module.exports = mongoose;
