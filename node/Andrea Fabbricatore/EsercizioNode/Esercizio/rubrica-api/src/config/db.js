const mongoose = require('mongoose');

async function connectDB(uri) {
  try {
    await mongoose.connect(uri);
    console.log('✅ MongoDB connesso');
  } catch (err) {
    console.error('❌ Errore connessione MongoDB:', err.message);
    process.exit(1);
  }
}

module.exports = connectDB;