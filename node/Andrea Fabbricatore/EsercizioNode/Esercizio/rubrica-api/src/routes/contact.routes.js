const express = require('express');
const ctrl = require('../controllers/contact.controller');
const validateObjectId = require('../middleware/validateObjectId');

const router = express.Router();

router.post('/', ctrl.create);              // POST /api/contacts
router.get('/', ctrl.list);                 // GET  /api/contacts
router.get('/:id', validateObjectId, ctrl.getById);   // GET /api/contacts/id
router.put('/:id', validateObjectId, ctrl.update);    // PUT /api/contacts/id
router.delete('/:id', validateObjectId, ctrl.remove); // DELETE /api/contacts/id

module.exports = router;