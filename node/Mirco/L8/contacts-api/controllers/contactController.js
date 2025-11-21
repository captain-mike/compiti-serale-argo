const contactService = require('../services/contactService');

const contactController = {
  async getAllContacts(req, res, next) {
    try {
      const contacts = await contactService.getAllContacts();
      res.status(200).json({
        success: true,
        count: contacts.length,
        data: contacts
      });
    } catch (error) {
      next(error);
    }
  },

  async getContactById(req, res, next) {
    try {
      const contact = await contactService.getContactById(req.params.id);
      res.status(200).json({
        success: true,
        data: contact
      });
    } catch (error) {
      next(error);
    }
  },

  async createContact(req, res, next) {
    try {
      const contact = await contactService.createContact(req.body);
      res.status(201).json({
        success: true,
        data: contact
      });
    } catch (error) {
      next(error);
    }
  },

  async updateContact(req, res, next) {
    try {
      const contact = await contactService.updateContact(req.params.id, req.body);
      res.status(200).json({
        success: true,
        data: contact
      });
    } catch (error) {
      next(error);
    }
  },

  async deleteContact(req, res, next) {
    try {
      await contactService.deleteContact(req.params.id);
      res.status(200).json({
        success: true,
        data: {},
        message: 'Contact deleted successfully'
      });
    } catch (error) {
      next(error);
    }
  }
};

module.exports = contactController;