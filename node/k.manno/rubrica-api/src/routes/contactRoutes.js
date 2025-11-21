const contactController = require('../controllers/contactController');




  const express = require('express');
  const logger = require('../middleware/logger');
const router = express.Router();


router.post('/',logger, contactController.createContact);
router.get('/',contactController.getContacts);
 router.get('/:id', contactController.getContactById);
 router.put('/:id',logger, contactController.updateContact);
 router.delete('/:id',logger, contactController.deleteContact);

module.exports = router;



