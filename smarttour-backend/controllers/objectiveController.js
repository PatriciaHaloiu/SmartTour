const Objective = require('../models/Objective');

// Functie pentru a obtine toate obiectivele din baza de date
exports.getObjectives = async (req, res) => {
  try {
    // Se cauta toate obiectivele folosind modelul Objective
    const objectives = await Objective.find();

    // Se trimit obiectivele ca raspuns in format JSON
    res.json(objectives);
  } catch (error) {
    // In caz de eroare, se trimite un mesaj si un cod de eroare 500
    res.status(500).json({ message: 'Error fetching objectives.' });
  }
};
