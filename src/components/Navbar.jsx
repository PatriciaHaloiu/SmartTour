import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';
import logo from '../assets/logo.png';

function Navbar() {
  // State pentru afisarea dropdown-ului de cont
  const [showAccountDropdown, setShowAccountDropdown] = useState(false);
  const timeoutRef = useRef(null);
  const navigate = useNavigate();

  // State pentru utilizatorul logat
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // La montare, verifica din nou daca exista utilizator salvat in localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    setUser(savedUser ? JSON.parse(savedUser) : null);
  }, []);

  // Functie pentru logout
  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    navigate('/login');
  };

  // Afiseaza dropdown-ul cand mouse-ul intra
  const handleMouseEnter = () => {
    clearTimeout(timeoutRef.current);
    setShowAccountDropdown(true);
  };

  // Ascunde dropdown-ul cu intarziere cand mouse-ul iese
  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setShowAccountDropdown(false);
    }, 200);
  };

  return (
    <nav className="navbar">
      {/* Partea stanga a meniului cu logo si linkuri */}
      <div className="navbar-left">
        <Link to="/" className="logo">
          <img src={logo} alt="SmartTour Logo" className="logo-img" />
        </Link>
        <Link to="/Cazari">Cazari</Link>
        <Link to="/map">Harta</Link>
        <Link to="/objectives">Obiective</Link>
        <Link to="/smart-trasee">Trasee Smart</Link>
      </div>

      {/* Partea dreapta a meniului cu contul utilizatorului */}
      <div className="navbar-right">
        {user ? (
          <>
            {/* Dropdown pentru contul utilizatorului */}
            <div
              className="dropdown"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <span className="dropdown-title">Contul Meu ▾</span>
              {showAccountDropdown && (
                <div
                  className="dropdown-content"
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  <div className="dropdown-column">
                    <Link to="/wishlist">Wishlist</Link>
                    <Link to="/history">History</Link>
                    <Link to="/profile">Profile</Link>
                    {user.role === 'admin' && (
                      <>
                        <Link to="/admin">Admin Panel</Link>
                        <Link to="/admin/users">Manage Users</Link>
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Buton de logout */}
            <button onClick={handleLogout} className="btn-outline">
              Logout
            </button>
          </>
        ) : (
          // Buton pentru autentificare daca nu este logat
          <Link to="/login" className="btn-filled">
            Sign In
          </Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
