import axios from 'axios';

// URL-ul de baza pentru rutele backend legate de utilizatori
const API_URL = 'http://localhost:5000/api/users/';

/**
 * Trimite o cerere POST pentru autentificare
 */
export const login = (email, password) => {
  return axios.post(`${API_URL}login`, { email, password });
};

/**
 * Trimite o cerere POST pentru inregistrarea unui utilizator nou
 */
export const register = (email, password) => {
  return axios.post(`${API_URL}register`, { email, password });
};
