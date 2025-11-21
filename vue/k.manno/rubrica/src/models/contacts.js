const mongoose = require('mongoose');


const contactSchema = new mongoose.Schema({
    nome: { type: String, required: true },
    cognome: { type: String, required: true },
    telefono: { type: String, required: true},
    email: { type: String },
    deletedAt: { type: Date, default: null } // soft delete
  }, { timestamps: true });

module.exports = mongoose.model('Contact', contactSchema);
