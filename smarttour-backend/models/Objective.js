const mongoose = require('mongoose');

// Definirea schemei pentru un obiectiv turistic
const objectiveSchema = new mongoose.Schema({
  // Numele obiectivului - obligatoriu
  name: { type: String, required: true },

  // Descriere optionala
  description: { type: String },

  // Coordonate geografice - latitudine si longitudine, ambele obligatorii
  coords: {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true }
  },

  // Categoria obiectivului - trebuie sa fie una dintre valorile specificate
  category: { type: String, enum: ['cultural', 'natural', 'adventure'], required: true }
});

// Exporta modelul pentru a fi folosit in alte fisiere
module.exports = mongoose.model('Objective', objectiveSchema);
