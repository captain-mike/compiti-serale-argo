const express = require('express');
const cors = require('cors');
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');
const contactRoutes = require('./routes/contact.routes');

const app = express();

app.use(cors({
  origin: 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type']
}));

app.use(express.json());
app.use(logger);

app.use('/api/contacts', contactRoutes);

app.use((req, res) => {
  res.status(404).json({ message: 'Risorsa non trovata' });
});

app.use(errorHandler);

module.exports = app;
