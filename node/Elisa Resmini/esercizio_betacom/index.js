const express = require("express");
const server = express();
const PORT = 8000;
//nella scorsa lezione mi ero dimenticato importare ed avviare la connessione al database
const connectDB = require("./db");
connectDB();

const contactsRoute = require("./routes/contacts.route");

const mainLogger = require("./middleware/mainLogger.middleware");

server.use(mainLogger); //log su tutte le richieste
server.use(express.json());

// Middleware per gestire errori di parsing JSON
server.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ error: "Formato JSON non valido" });
  }
  next(err);
});

// server.use(contactsRoute)//Importa le rotte dei contatti direttamente sul Path "/"
// Ma se voglio posso importare le rotte come sotto rotte di una che definisco in questo file, ad esempio "/contacts"
server.use("/contacts", contactsRoute);

server.listen(PORT, () => {
  console.log(`Running on port ${PORT}`);
});
