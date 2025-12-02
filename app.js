const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
require('dotenv').config();

const { sequelize } = require('./models');
const createDefaultRolesAndAdmin = require('./config/initialSetup');

// Importa rutas
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const fieldRoutes = require('./routes/fieldRoutes');
const holeRoutes = require('./routes/holeRoutes');
const locationRoutes = require('./routes/locationRoutes');
const gameRoutes = require('./routes/gameRoutes');
const alertRoutes = require('./routes/alertRoutes');

const app = express();

// Middlewares
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// Rutas
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/fields', fieldRoutes);
app.use('/api/holes', holeRoutes);
app.use('/api/locations', locationRoutes);
app.use('/api/games', gameRoutes); 

app.use('/api/alerts', alertRoutes);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ success: false, message: err.message || 'Server error' });
});

module.exports = app;
