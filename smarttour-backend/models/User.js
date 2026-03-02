const mongoose = require('mongoose');

// Definirea schemei pentru un utilizator
const userSchema = new mongoose.Schema({
  // Adresa de email - obligatorie si unica
  email: { type: String, required: true, unique: true },

  // Parola - obligatorie (va fi criptata inainte de salvare)
  password: { type: String, required: true },

  // Rolul utilizatorului - poate fi 'user' sau 'admin', implicit este 'user'
  role: { type: String, enum: ['user', 'admin'], default: 'user' }
}, { 
  // Adauga automat campuri createdAt si updatedAt
  timestamps: true 
});

// Exporta modelul pentru a fi folosit in alte fisiere
module.exports = mongoose.model('User', userSchema);
