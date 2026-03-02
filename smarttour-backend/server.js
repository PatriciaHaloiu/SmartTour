const express = require('express');
const cors = require('cors');  
const connectDB = require('./config/db');
const userRoutes = require('./routes/userRoutes');
const objectiveRoutes = require('./routes/objectiveRoutes');
require('dotenv').config();

const app = express();

// Conectare la baza de date
connectDB();

// Middleware pentru parsarea request-urilor JSON
app.use(express.json());

// Configurare CORS pentru a permite cereri de pe frontend
app.use(cors({
  origin: 'http://localhost:3000', 
  credentials: true
}));

// Rute
app.use('/api/users', userRoutes);           // Rute pentru inregistrare si autentificare
app.use('/api/objectives', objectiveRoutes); // Rute pentru gestionarea obiectivelor

// Ruta de test pentru a verifica daca API-ul functioneaza
app.get('/', (req, res) => {
  res.send('API SmartTour este live');
});

// Pornirea serverului
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Serverul ruleaza pe portul ${PORT}`);
});
