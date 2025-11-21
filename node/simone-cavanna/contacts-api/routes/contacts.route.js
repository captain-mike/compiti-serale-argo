const express = require('express');

const contacts = express.Router();
const contactsController = require('../controllers/contacts.controller');

contacts.get('/', contactsController.getContacts);
contacts.get('/:contact_id', contactsController.getContact);
contacts.post('/', contactsController.createContact);
contacts.put('/:contact_id', contactsController.updateContact);
contacts.delete('/:contact_id', contactsController.deleteContact);

module.exports = contacts;