const express = require('express');
const router = express.Router();
const habitacion30Controller = require('../controllers/habitacion30.controller');

router.get('/', habitacion30Controller.index);
router.get('/create', habitacion30Controller.create);
router.post('/', habitacion30Controller.store);
router.get('/:id', habitacion30Controller.show);

module.exports = router;