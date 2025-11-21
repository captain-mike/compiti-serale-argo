const express = require("express");
const contacts = express.Router();

const contactsController = require("../controllers/contacts.controller");

const logger = require("../middleware/mainLogger.middleware");

contacts.use(logger); //log su tutte le richieste che passano da qui

// Sotto-path di /contacts
contacts.get("/", contactsController.getAllContacts);
contacts.get("/:id", contactsController.getSingleContact);
contacts.post("/", contactsController.createNewContact);
contacts.put("/:id", contactsController.updateContactById);
contacts.delete("/:id", contactsController.deleteContactById);

module.exports = contacts;
