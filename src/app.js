const express = require('express');
const cors = require('cors');

// Importação das rotas
const userRoutes = require('./routes/userRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const productRoutes = require('./routes/productRoutes');
const productImageRoutes = require('./routes/productImageRoutes');
const productOptionRoutes = require('./routes/productOptionRoutes');

const app = express();

// Middlewares Globais
app.use(cors());
app.use(express.json());

// Definição dos caminhos base (Prefixos v1)
app.use('/v1/user', userRoutes); // Token gerado aqui 
app.use('/v1/category', categoryRoutes);

// Importante: sub-rotas de produtos vêm antes da rota raiz de produtos
app.use('/v1/product/image', productImageRoutes);
app.use('/v1/product/option', productOptionRoutes);
app.use('/v1/product', productRoutes);

module.exports = app;