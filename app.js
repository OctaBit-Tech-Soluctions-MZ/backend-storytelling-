const express = require('express');
const cors = require('cors');
require('dotenv').config();
const authRoutes = require('./authorization/routes');
const userRoutes = require('./users/routes');
const presetationRoutes = require('./presentation/routes');
const slideRoutes = require('./slide/routes');
const xss = require('xss-clean');
const app = express();
const helmet = require('helmet');

app.use(cors({ origin: process.env.FRONTEND_URL }));
app.use(express.json());
app.use(xss());
app.use(helmet());

// rota de status
app.get('/status', (req, res) => {
  res.json({ status: 'Running', timestamp: new Date().toISOString() });
});

// rotas REST
app.use('/', authRoutes);
app.use('/user', userRoutes);
app.use('/presentation', presetationRoutes);
app.use('/slide', slideRoutes);

// handler global de erros HTTP
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, error: 'Something went wrong' });
});

module.exports = app;