const express = require('express');
const { registerUser, loginUser } = require('../controllers/userController');
const router = express.Router();

// Ruta POST pentru inregistrarea unui utilizator nou
router.post('/register', registerUser);

// Ruta POST pentru autentificarea unui utilizator existent
router.post('/login', loginUser);

// Exporta routerul pentru a fi folosit in aplicatia principala
module.exports = router;
