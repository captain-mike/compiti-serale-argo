//Lo scopo dei service è quello di contenere e raggruppare contestualmente delle funzioni che 
// effettuino le query al database o che in qualche altro modo restituiscono dati
const Contact = require('../models/Contact');


const getContacts = async () => {
    return await Contact.find();
}

const getContactById = async (id) => {
    return await Contact.findById(id);
}

const createContact = async (data) => {
    const contact = new Contact(data);
    return await contact.save();
}

const updateContact = async (id, data) => {
    return await Contact.findByIdAndUpdate(id, data, {new : true});
}

const deleteContact = async (id) => {
    return await Contact.findByIdAndDelete(id);
}

module.exports = {
    getContacts,
    getContactById,
    createContact,
    updateContact,
    deleteContact
}