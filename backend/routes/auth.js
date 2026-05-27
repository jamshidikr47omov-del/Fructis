const express = require('express');
const router = express.Namespace ? express.Namespace() : express.Router();
const authController = require('../controllers/authController');

router.post('/register', authController.register);
router.post('/login', authController.login);

module.exports = router;
