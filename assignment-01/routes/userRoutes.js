const express = require('express');
const userController = require('../controllers/userController');

const router = express.Router();

router.get('/', userController.showHome);
router.get('/about', userController.showAbout);
router.get('/register', userController.showRegister);
router.post('/register', userController.registerUser);
router.get('/users', userController.showUsers);

module.exports = router;
