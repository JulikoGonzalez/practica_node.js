// routes/index.js
const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
// Página del formulario para crear producto
router.get('/new', (req, res) => {
  if (!req.session.user) return res.redirect('/login');
  res.render('new-product');
});

// Procesar el formulario (crear producto)
router.post('/new', async (req, res, next) => {
  try {
    if (!req.session.user) return res.redirect('/login');

    const { name, price, tags } = req.body;

    const product = new Product({
      name,
      owner: req.session.user,
      price,
      tags: tags ? tags.split(',').map(tag => tag.trim()) : []
    });

    await product.save();
    console.log('✅ Producto creado:', product.name);

    res.redirect('/');
  } catch (err) {
    next(err);
  }
});


// Página de login
router.get('/login', (req, res) => {
  res.render('login');
});

// Procesar login (formulario)
router.post('/login', (req, res) => {
  const { username } = req.body;
  req.session.user = username;
  console.log('✅ Usuario logueado:', username);
  res.redirect('/');
});

// Cerrar sesión
router.get('/logout', (req, res) => {
  req.session.destroy(() => {
    res.redirect('/login');
  });
});

// Página principal: lista con filtros y paginación
router.get('/', async (req, res, next) => {
  try {
    if (!req.session.user) {
      return res.redirect('/login');
    }

    const username = req.session.user;
    const { tag, name, minPrice, maxPrice, skip = 0, limit = 0, sort } = req.query;
    const filter = { owner: username }; // 👈 solo productos del usuario

    if (tag) filter.tags = tag;
    if (name) filter.name = new RegExp('^' + name, 'i');
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = parseFloat(minPrice);
      if (maxPrice) filter.price.$lte = parseFloat(maxPrice);
    }

    const products = await Product.find(filter)
      .skip(parseInt(skip))
      .limit(parseInt(limit))
      .sort(sort)
      .lean();

    // 👇 Aquí añadimos "user" para que lo use EJS
    res.render('index', {
      title: 'Nodepop',
      products,
      user: username, // 👈 ESTA LÍNEA ES LA CLAVE
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
