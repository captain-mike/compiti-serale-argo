const express = require("express");
const cors = require("cors");
const server = express();
const PORT = 8000;

const connectDB = require("./db");
connectDB();

const contactsRoute = require("./routes/contacts.route");

const mainLogger = require("./middleware/mainLogger.middleware");
const jsonErrorHandler = require("./middleware/jsonErrorHandler.middleware");

server.use(
  cors({
    origin: "http://localhost:5173", // solo per dev, in produzione mettere l'url del frontend
    // nel corso era '*' ma posso specificare l'url
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true, // se usi i cookie, altrimenti false
  })
);

server.use(mainLogger); //log su tutte le richieste
server.use(express.json());

// Middleware per gestire errori di parsing JSON
server.use(jsonErrorHandler);

// server.use(contactsRoute)//Importa le rotte dei contatti direttamente sul Path "/"
// Ma se voglio posso importare le rotte come sotto rotte di una che definisco in questo file, ad esempio "/contacts"
server.use("/contacts", contactsRoute);

server.listen(PORT, () => {
  console.log(`Running on port ${PORT}`);
});
