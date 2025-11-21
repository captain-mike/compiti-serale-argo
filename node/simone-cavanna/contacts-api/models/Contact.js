const mongoose = require("mongoose");

// A questo si potrebbero aggiungere altri attributi come la maxlength della stringa, 
// o anche direttamente un validator al posto di metterlo nel controller 
// o i timestamps createdat e updatedat
const contactSchema = new mongoose.Schema({
    name: {type: String, required: true},
    email: {type: String, required: true, unique: true, lowercase: true},
    phone: {type: String, required: false},
})

module.exports = mongoose.model("Contact", contactSchema);