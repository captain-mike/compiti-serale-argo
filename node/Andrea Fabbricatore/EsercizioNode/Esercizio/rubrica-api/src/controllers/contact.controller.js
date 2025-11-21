const service = require('../services/contact.service');

async function create(req, res, next) {
  try {
    const contact = await service.createContact(req.body);
    res.status(201).json(contact);
  } catch (err) {
    next(err);
  }
}

async function list(req, res, next) {
  try {
    const contacts = await service.listContacts();
    res.json(contacts);
  } catch (err) {
    next(err);
  }
}

async function getById(req, res, next) {
  try {
    const contact = await service.getContact(req.params.id);
    if (!contact) return res.status(404).json({ message: 'Contatto non trovato' });
    res.json(contact);
  } catch (err) {
    next(err);
  }
}

async function update(req, res, next) {
  try {
    const contact = await service.updateContact(req.params.id, req.body);
    if (!contact) return res.status(404).json({ message: 'Contatto non trovato' });
    res.json(contact);
  } catch (err) {
    next(err);
  }
}

async function remove(req, res, next) {
  try {
    const contact = await service.deleteContact(req.params.id);
    if (!contact) return res.status(404).json({ message: 'Contatto non trovato' });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

module.exports = { create, list, getById, update, remove };
