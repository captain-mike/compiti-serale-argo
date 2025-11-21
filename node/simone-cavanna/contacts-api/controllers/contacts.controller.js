// Lo scopo dei controller è quello di utilizzare i metodi dei service per elaborare i dati 
// ottenuti dal database (o altre fonti) e fornirli alle rotte 
const mongoose = require('mongoose');
const contactsSvc = require('../services/contacts.service');

const getContacts = async (req, res, next) => {
    try {
        const contacts = await contactsSvc.getContacts();
        res.status(200).send(contacts);
    } catch(error) {
        next(error); // Cosí l'errore lo gestisce il middleware di errore
    }
}

const getContact = async (req, res, next) => {
    try {
        const {contact_id} = req.params;
        // Validazione input
        if (!mongoose.Types.ObjectId.isValid(contact_id)) {
            return res.status(400).json({ message: 'ID contatto non valido' });
        }

        // Qua ci andrebbe, per ulteriore sicurezza, anche la sanitizzazione dell'input 
        // per evitare che ci sia html o js malevolo
        contact_id_sanitized = contact_id.trim();

        const contact = await contactsSvc.getContactById(contact_id_sanitized)
        if(!contact) return res.status(404).send({
            message: "Contact not found"
        });

        res.status(200).send(contact);
    } catch(error) {
        next(error); // Cosí l'errore lo gestisce il middleware di errore
    }
}

const createContact = async(req, res, next) => {
    try {
        const { name, email, phone } = req.body;
        
        // Validazione
        if (!name?.trim()) {
            return res.status(400).json({ message: 'Nome richiesto' });
        }
        if (!email?.trim()) {
            return res.status(400).json({ message: 'Email richiesta' });
        }
        if (!email.includes('@')) {
            return res.status(400).json({ message: 'Email inserita non valida' });
        }
        // Qua dovrei controllare con una regex che il numero di telefono sia effettivamente 
        // un numero di telefono, per esempio max 15 caratteri il `+` all'inizio 
        // e il resto solo numeri

        // Qua ci andrebbe, per ulteriore sicurezza, anche la sanitizzazione dell'input per 
        // evitare che ci sia html o js malevolo
        bodySanitized = {
            name: name.trim(), 
            email: email?.trim(), 
            phone: phone?.trim()
        }

        const newContact = await contactsSvc.createContact(bodySanitized);
        res.status(201).json(newContact);
    } catch (error) {
        next(error); // Cosí l'errore lo gestisce il middleware di errore
    }
}

const updateContact = async(req, res, next) => {
    try {
        const {contact_id} = req.params;
        const { name, email, phone } = req.body;
        // Valdazione input
        if (!mongoose.Types.ObjectId.isValid(contact_id)) {
            return res.status(400).json({ message: 'ID contatto non valido' });
        }
        if (!name?.trim()) {
            return res.status(400).json({ message: 'Nome richiesto' });
        }
        if (!email.includes('@')) {
            return res.status(400).json({ message: 'Email inserita non valida' });
        }
        // Qua dovrei controllare con una regex che il numero di telefono sia effettivamente 
        // un numero di telefono, per esempio max 15 caratteri il `+` all'inizio 
        // e il resto solo numeri

        // Qua ci andrebbe, per ulteriore sicurezza, anche la sanitizzazione dell'input per 
        // evitare che ci sia html o js malevolo
        contact_id_sanitized = contact_id.trim();
        bodySanitized = {
            name: name.trim(), 
            email: email?.trim(), 
            phone: phone?.trim()
        }

        const updatedContact = await contactsSvc.updateContact(contact_id_sanitized, bodySanitized);
        if(!updatedContact) {
            return res.status(404).send({
                message: "Contact not found"
            });
        }

        res.status(200).send(updatedContact); 
    } catch(error) {
        next(error); // Cosí l'errore lo gestisce il middleware di errore
    }
}

const deleteContact = async(req, res, next) => {
    const {contact_id} = req.params;
    // Validazione input
    if (!mongoose.Types.ObjectId.isValid(contact_id)) {
        return res.status(400).json({ message: 'ID contatto non valido' });
    }

    // Qua ci andrebbe, per ulteriore sicurezza, anche la sanitizzazione dell'input 
    // per evitare che ci sia html o js malevolo
    contact_id_sanitized = contact_id.trim();

    const deleted = await contactsSvc.deleteContact(contact_id_sanitized);
    if(!deleted) {
        return res.status(404).send({
            message: "Contact not found"
        });
    }

    res.status(200).send({message: "Contact eliminata"});
}

module.exports = {
    getContacts,
    getContact,
    createContact,
    updateContact,
    deleteContact
}