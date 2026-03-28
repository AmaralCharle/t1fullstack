const express = require('express');
const userRoutes = require('./routes/index');
const carRoutes = require('./routes/carRoutes');
const logger = require('./middlewares/logger');

const app = express();

//Middleware que Intercepta o JSON
app.use(express.json());

//Frontend estático
app.use(express.static('public'));

//Middleware Global
app.use(logger);

//Rotas Users
app.use(userRoutes);

//Rotas Cars
app.use(carRoutes)

module.exports = app;