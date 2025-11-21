
const express = require('express');
const connectDB = require('./config/db');
const logger = require('./middleware/logger');
//const errorHandler = require('./middleware/errorHandler');
const contactRoutes = require('./routes/contactRoutes');
const app = express();

/*
app.use(logger);
*/

connectDB();
app.use(express.json());



app.get('/', (req, res) => {
  res.send('Server attivo!');
});

app.use('/api/contacts', contactRoutes);

// // 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Risorsa non trovata' });
});

//app.use(errorHandler);
module.exports = app;
