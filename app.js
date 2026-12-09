const express = require('express');
const app = express();

const artistRoutes = require('./routes/artists');
const galleriesRoutes = require('./routes/galleries');
const paintingsRoutes = require('./routes/paintings');

app.use('/api', artistRoutes);
app.use('/api', galleriesRoutes);
app.use('/api', paintingsRoutes);

module.exports = app;