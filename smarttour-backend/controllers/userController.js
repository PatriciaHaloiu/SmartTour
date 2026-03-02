const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// REGISTER - inregistrare utilizator
const registerUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    // Verifica daca utilizatorul exista deja
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: 'User already exists' });

    // Cripteaza parola inainte de salvare
    const hashedPassword = await bcrypt.hash(password, 10);

    // Creeaza un nou utilizator si il salveaza in baza de date
    const newUser = new User({ email, password: hashedPassword });
    await newUser.save();

    // Returneaza mesaj de succes
    res.status(201).json({ message: 'User registered successfully' });
  } catch (error) {
    // Returneaza mesaj de eroare
    res.status(500).json({ message: error.message });
  }
};

// LOGIN - autentificare utilizator
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    // Cauta utilizatorul dupa email
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'User not found' });

    // Verifica daca parola introdusa este corecta
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

    // Genereaza un token JWT pentru sesiune
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
      expiresIn: '1d'
    });

    // Trimite tokenul si informatiile utilizatorului ca raspuns
    res.json({ token, user: { id: user._id, email: user.email, role: user.role } });
  } catch (error) {
    // Returneaza mesaj de eroare
    res.status(500).json({ message: error.message });
  }
};

// Exporta functiile pentru a putea fi folosite in alte fisiere
module.exports = { registerUser, loginUser };
