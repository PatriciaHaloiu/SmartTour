const express = require('express');
const router = express.Router();
const Objective = require('../models/Objective');

// Ruta GET pentru a obtine toate obiectivele din baza de date
router.get('/', async (req, res) => {
  try {
    // Se extrag toate obiectivele din colectia Objective
    const objectives = await Objective.find();

    // Se trimit obiectivele ca raspuns in format JSON
    res.json(objectives);
  } catch (err) {
    // In caz de eroare, se trimite cod 500 si mesajul erorii
    res.status(500).json({ message: err.message });
  }
});

// Exporta routerul pentru a putea fi folosit in aplicatia principala
module.exports = router;
