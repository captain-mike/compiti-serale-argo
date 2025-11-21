const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connesso a MongoDB');
        console.log(`Database: ${mongoose.connection.db.databaseName}`);
    } catch (error) {
        console.error('Errore connessione MongoDB:', error);
        process.exit(1);
    }
}

module.exports = connectDB;