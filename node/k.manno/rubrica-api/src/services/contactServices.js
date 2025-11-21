const Contact = require('../models/contacts');
const mongoose = require('mongoose');



exports.createContact = async (data) => {
    return await Contact.create(data);
  };

  
exports.getContacts = async () => {
    return await Contact.find({ deletedAt: null });
  };

  exports.deleteContact = async (id) => {

    if (!mongoose.isValidObjectId(id)) {
      throw new Error('ID non valido');
    }


    return await Contact.findByIdAndUpdate(
      id,
      { deletedAt: new Date() }, // soft delete
      { new: true }
    );
  };

  exports.getContactById = async (id) => {

    if (!mongoose.isValidObjectId(id)) {
      throw new Error('ID non valido');
    }


    return await Contact.findOne({ _id: id, deletedAt: null });
  };
  
  exports.updateContact = async (id, data) => {
    if (!mongoose.isValidObjectId(id)) {
      throw new Error('ID non valido');
    }
    return await Contact.findOneAndUpdate(
      { _id: id, deletedAt: null }, 
      data,
      { new: true, runValidators: true }
    );
  };
  