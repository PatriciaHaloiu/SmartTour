import React, { useEffect, useState } from 'react';
import './Castele.css'; // reutilizăm același fișier CSS

const Muzee = () => {
  const [muzee, setMuzee] = useState([]);
  const [selectedMuzeu, setSelectedMuzeu] = useState(null);

  useEffect(() => {
    fetch('/muzee_romania.json')
      .then(res => res.json())
      .then(data => setMuzee(data));
  }, []);

  const handleCardClick = (muzeu) => {
    setSelectedMuzeu(muzeu);
  };

  const closeModal = () => {
    setSelectedMuzeu(null);
  };

  return (
    <div className="castele-container">
      <h1 className="castele-title">Muzee din România</h1>
      <div className="castele-grid">
        {muzee.map((muzeu, index) => {
          const name = muzeu["Nume muzeu"] || muzeu["Localitate"];
          const location = muzeu["Localitate"];
          const image = muzeu["Poză"] || "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/No_image_available.svg/200px-No_image_available.svg.png";

          return (
            <div key={index} className="castele-card" onClick={() => handleCardClick(muzeu)}>
              <img
                src={image}
                alt={name}
                className="castele-image"
              />
              <div className="castele-content">
                <h3 className="castele-name">{name}</h3>
                <p className="castele-location">{location}</p>
              </div>
            </div>
          );
        })}
      </div>

      {selectedMuzeu && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>×</button>
            <h2>{selectedMuzeu["Nume muzeu"]}</h2>
            <p><span role="img" aria-label="pin">📍</span> <strong>Locație:</strong> {selectedMuzeu["Localitate"]}</p>
            <p style={{ marginTop: '1rem' }}>{selectedMuzeu["Descriere"]}</p>
            <button className="modal-button">TRASEU</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Muzee;
