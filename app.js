const express = require('express');
const app = express();

const artistRoutes = require('./routes/artists');

app.use('/api', artistRoutes);

module.exports = app;