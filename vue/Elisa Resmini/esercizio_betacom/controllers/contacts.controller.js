const contactsSvc = require("../services/contacts.services");
const Contact = require("../models/Contacts");

// GET ALL
const getAllContacts = async (req, res) => {
  try {
    const contacts = await contactsSvc.getAllContacts();
    res.status(200).json(contacts);
  } catch (error) {
    res.status(500).json({ message: "❌ Errore nel recupero dei contatti" });
  }
};

// GET BY ID
const getSingleContact = async (req, res) => {
  const { id } = req.params;
  try {
    if (!id || typeof id !== "string") {
      return res.status(400).json({ message: "❌ ID mancante o non valido" });
    }

    if (id.length !== 24 || !id.match(/^[0-9a-fA-F]{24}$/)) {
      // Validazione semplice per ObjectId di MongoDB
      return res.status(400).json({ message: "❌ Formato ID non valido" });
    }
    const contact = await contactsSvc.updateContact(id);
    if (!contact) {
      return res.status(404).json({ message: "❌ Contatto non trovato" });
    }
    res.status(200).json(contact);
  } catch (error) {
    res.status(500).json({ message: "❌ Errore nel recupero del contatto" });
  }
};

const createNewContact = async (req, res) => {
  try {
    const newContact = new Contact(req.body);
    const savedContact = await newContact.save();
    console.log("✅ Contatto salvato:", savedContact);
    res
      .status(201)
      .json({ message: "Contatto inserito", contact: savedContact });
  } catch (error) {
    console.error("❌ Errore:", error.message);
    if (error.code === 11000) {
      return res.status(400).json({ error: "❌ Email già esistente" });
    }
    res.status(400).json({ error: error.message });
  }
};

const updateContactById = async (req, res) => {
  const { id } = req.params;
  const updatedData = req.body;
  try {
    const updatedContact = await contactsSvc.updateContact(id, updatedData);
    if (!updatedContact) {
      return res.status(404).json({ message: "❌ Contatto non trovato" });
    }
    res.status(200).json(updatedContact);
  } catch (error) {
    res
      .status(500)
      .json({ message: "❌ Errore nell'aggiornamento del contatto" });
  }
};

const deleteContactById = async (req, res) => {
  const { id } = req.params;
  try {
    if (!id || typeof id !== "string") {
      return res.status(400).json({ message: "❌ ID mancante o non valido" });
    }

    if (id.length !== 24 || !id.match(/^[0-9a-fA-F]{24}$/)) {
      // Validazione semplice per ObjectId di MongoDB
      return res.status(400).json({ message: "❌ Formato ID non valido" });
    }

    const deleted = await contactsSvc.deleteContact(id);
    if (!deleted) {
      return res.status(404).json({ message: "❌ Contatto non trovato" });
    }
    // res.status(204).send(); // Nessun body più conorme agli standard ma non restituisce messaggio
    res.status(200).json({ message: "✅ Contatto eliminato con successo" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "❌ Errore nella cancellazione del contatto" });
  }
};

module.exports = {
  getAllContacts,
  getSingleContact,
  createNewContact,
  updateContactById,
  deleteContactById,
};
