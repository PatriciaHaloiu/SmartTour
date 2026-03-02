const mongoose = require('mongoose');
require('dotenv').config();

// Functie asincrona pentru conectarea la baza de date MongoDB
const connectDB = async () => {
  try {
    // Se incearca conectarea folosind URI-ul din fisierul .env
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    // Daca conectarea reuseste, se afiseaza un mesaj in consola
    console.log('Conexiune MongoDB realizata cu succes!');
  } catch (error) {
    // Daca apare o eroare, se afiseaza mesajul si se opreste aplicatia
    console.error('Eroare la conectarea MongoDB:', error.message);
    process.exit(1); // Iesire cu cod de eroare
  }
};

// Exporta functia pentru a putea fi folosita in alte fisiere
module.exports = connectDB;
