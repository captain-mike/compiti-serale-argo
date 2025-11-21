const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/contacts", {});
    console.log("Database connected");

    // Gestione eventi di connessione
    mongoose.connection.on("error", (err) => {
      console.error("❌ Errore di connessione al database:", err);
    });

    mongoose.connection.on("disconnected", () => {
      console.log("Database disconnected");
    });
  } catch (error) {
    console.error("❌ Errore di connessione al database:", error.message);
    process.exit(1); // Termina l'applicazione se non può connettersi al DB
    // In un'applicazione più complessa, si potrebbe voler implementare una logica di retry o altre strategie di gestione degli errori
  }
};

module.exports = connectDB;
