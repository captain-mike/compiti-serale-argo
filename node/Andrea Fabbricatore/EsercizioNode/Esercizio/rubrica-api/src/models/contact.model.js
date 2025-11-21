const { Schema, model } = require('mongoose');

const ContactSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, 'Il nome è obbligatorio'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'L’email è obbligatoria'],
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Email non valida'],
    },
    phone: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true }
);

module.exports = model('Contact', ContactSchema);