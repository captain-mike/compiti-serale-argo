require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');
const contactRoutes = require('./routes/contactRoutes');
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

connectDB();

app.use(cors());
app.use(express.json());
app.use(logger);

app.use('/api/contacts', contactRoutes);

app.get('/', (req, res) => {
  res.json({
    message: 'API REST per gestire rubrica contatti',
    version: '1.0.0',
    endpoints: {
      'GET /api/contacts': 'Ottieni tutti i contatti',
      'GET /api/contacts/:id': 'Ottieni un contatto specifico',
      'POST /api/contacts': 'Crea un nuovo contatto',
      'PUT /api/contacts/:id': 'Aggiorna un contatto',
      'DELETE /api/contacts/:id': 'Elimina un contatto'
    }
  });
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});