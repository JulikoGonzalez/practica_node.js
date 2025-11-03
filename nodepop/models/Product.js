// models/Product.js
const mongoose = require('mongoose');

// Definimos la estructura (schema) del producto
const productSchema = new mongoose.Schema({
    name: { type: String, required: true },         // nombre del producto
    owner: { type: String, required: true },        // propietario o usuario que lo publicó
    price: { type: Number, required: true },        // precio
    tags: [String]                                  // etiquetas: work, lifestyle, motor, mobile
});

// Creamos el modelo (nombre de la colección: 'products')
const Product = mongoose.model('Product', productSchema);

module.exports = Product;
