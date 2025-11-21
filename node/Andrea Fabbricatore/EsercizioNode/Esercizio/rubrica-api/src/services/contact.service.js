const Contact = require('../models/contact.model');

async function listContacts() {
  return Contact.find().sort({ createdAt: -1 });
}

async function getContact(id) {
  return Contact.findById(id);
}

async function createContact(data) {
  return Contact.create(data);
}

async function updateContact(id, data) {
  return Contact.findByIdAndUpdate(id, data, { new: true, runValidators: true });
}

async function deleteContact(id) {
  return Contact.findByIdAndDelete(id);
}

module.exports = {
  listContacts,
  getContact,
  createContact,
  updateContact,
  deleteContact,
};