import React, { useEffect, useState } from 'react';
import './Castele.css';

const Castele = () => {
  const [castele, setCastele] = useState([]);
  const [selectedCastel, setSelectedCastel] = useState(null);

  // Incarca datele despre castele din fisierul JSON
  useEffect(() => {
    fetch('/castele_romania.json')
      .then(res => res.json())
      .then(data => setCastele(data));
  }, []);

  // Deschide modalul pentru un castel selectat
  const handleCardClick = (castel) => {
    setSelectedCastel(castel);
  };

  // Inchide modalul
  const closeModal = () => {
    setSelectedCastel(null);
  };

  return (
    <div className="castele-container">
      <h1 className="castele-title">Castele din Romania</h1>

      {/* Afiseaza carduri cu castele */}
      <div className="castele-grid">
        {castele.map((castel, index) => {
          const name = castel["Nume castel"] || castel["Localitate"];
          const location = castel["Localitate"];
          const judet = castel["Judet"];
          const image = castel["Poză"] || "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/No_image_available.svg/200px-No_image_available.svg.png";

          return (
            <div key={index} className="castele-card" onClick={() => handleCardClick(castel)}>
              <img
                src={image}
                alt={name}
                className="castele-image"
              />
              <div className="castele-content">
                <h3 className="castele-name">{name}</h3>
                <p className="castele-location">{location}, {judet}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal cu detalii despre castel */}
      {selectedCastel && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>×</button>
            <h2>{selectedCastel["Nume castel"]}</h2>
            <p>
              <span role="img" aria-label="pin">📍</span>{' '}
              <strong>Locatie:</strong> {selectedCastel["Localitate"]}, {selectedCastel["Judet"]}
            </p>
            <p style={{ marginTop: '1rem' }}>{selectedCastel["Descriere"]}</p>
            <button className="modal-button">TRASEU</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Castele;
