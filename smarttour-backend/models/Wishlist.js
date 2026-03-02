// models/Wishlist.js
const mongoose = require('mongoose');

// Definirea schemei pentru wishlist (lista de dorinte)
const wishlistSchema = new mongoose.Schema({
  // ID-ul utilizatorului care adauga obiectivul in wishlist
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

  // ID-ul obiectivului adaugat in wishlist
  objectiveId: { type: mongoose.Schema.Types.ObjectId, ref: 'Objective', required: true },

  // Data la care obiectivul a fost adaugat in wishlist
  addedAt: { type: Date, default: Date.now }
});

// Exporta modelul pentru a fi folosit in alte fisiere
module.exports = mongoose.model('Wishlist', wishlistSchema);
