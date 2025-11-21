const Contact = require("../models/Contacts");

const createContact = async (contactData) => {
  try {
    const newContact = new Contact(contactData);
    return await newContact.save();
  } catch (error) {
    console.error("Errore nella creazione del contatto:", error);
    throw error;
  }
};

const getAllContacts = async () => {
  try {
    return await Contact.find();
  } catch (error) {
    console.error("Errore nel recupero dei contatti:", error);
    throw error;
  }
};

const getSingleContact = async (id) => {
  try {
    return await Contact.findById(id);
  } catch (error) {
    console.error("Errore nel recupero del contatto:", error);
    throw error;
  }
};

const updateContact = async (id, contactData) => {
  try {
    return await Contact.findByIdAndUpdate(id, contactData, { new: true });
  } catch (error) {
    console.error("Errore nell'aggiornamento del contatto:", error);
    throw error;
  }
};

const deleteContact = async (id) => {
  try {
    return await Contact.findByIdAndDelete(id);
  } catch (error) {
    console.error("Errore nella cancellazione del contatto:", error);
    throw error;
  }
};

module.exports = {
  getAllContacts,
  createContact,
  getSingleContact,
  updateContact,
  deleteContact,
};
