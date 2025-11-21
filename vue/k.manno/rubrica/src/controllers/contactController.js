const contactServices= require('../services/contactServices');


exports.createContact = async (req, res) => {
    try {
      const contact = await contactServices.createContact(req.body);
      res.status(201).json(contact);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  };
  
  exports.getContacts = async (req, res) => {
    try {
      const contacts = await contactServices.getContacts();
      res.status(200).json(contacts);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  };
  
  exports.deleteContact = async (req, res) => {
    try {
      const contact = await contactServices.deleteContact(req.params.id);
      if (!contact) {
        return res.status(404).json({ error: 'Contatto non trovato' });
      }
      res.json({ message: 'Contatto eliminato', deletedAt: contact.deletedAt });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  };
  


  exports.getContactById = async (req, res) => {
    try {
      const contact = await contactServices.getContactById(req.params.id);
      if (!contact) {
        return res.status(404).json({ error: 'Contatto non trovato' });
      }
      res.status(200).json(contact);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  };

  // PUT /api/contacts/:id
exports.updateContact = async (req, res) => {
    try {
      const contact = await contactServices.updateContact(req.params.id, req.body);
      if (!contact) {
        return res.status(404).json({ error: 'Contatto non trovato' });
      }
      res.status(200).json(contact);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  };