const Contact = require('../models/Contact');

class ContactService {
  async getAllContacts() {
    try {
      const contacts = await Contact.find();
      return contacts;
    } catch (error) {
      throw new Error('Error fetching contacts: ' + error.message);
    }
  }

  async getContactById(id) {
    try {
      const contact = await Contact.findById(id);
      if (!contact) {
        const error = new Error('Contact not found');
        error.statusCode = 404;
        throw error;
      }
      return contact;
    } catch (error) {
      if (error.statusCode) throw error;
      throw new Error('Error fetching contact: ' + error.message);
    }
  }

  async createContact(contactData) {
    try {
      const contact = new Contact(contactData);
      const savedContact = await contact.save();
      return savedContact;
    } catch (error) {
      throw error;
    }
  }

  async updateContact(id, contactData) {
    try {
      const contact = await Contact.findByIdAndUpdate(id, contactData, { new: true });
      if (!contact) {
        const error = new Error('Contact not found');
        error.statusCode = 404;
        throw error;
      }
      return contact;
    } catch (error) {
      if (error.statusCode) throw error;
      throw error;
    }
  }

  async deleteContact(id) {
    try {
      const contact = await Contact.findByIdAndDelete(id);
      if (!contact) {
        const error = new Error('Contact not found');
        error.statusCode = 404;
        throw error;
      }
      return contact;
    } catch (error) {
      if (error.statusCode) throw error;
      throw new Error('Error deleting contact: ' + error.message);
    }
  }
}

module.exports = new ContactService();