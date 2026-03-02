import React, { useEffect, useState } from 'react';
import './Cascade.css';

const Cascade = () => {
  const [cascade, setCascade] = useState([]);
  const [selectedCascade, setSelectedCascade] = useState(null);

  // Incarca datele din fisierul JSON la montarea componentei
  useEffect(() => {
    fetch('/cascade_romania.json')
      .then(res => res.json())
      .then(data => setCascade(data));
  }, []);

  // Seteaza cascada selectata pentru afisare in modal
  const handleCardClick = (cascada) => {
    setSelectedCascade(cascada);
  };

  // Inchide modalul
  const closeModal = () => {
    setSelectedCascade(null);
  };

  return (
    <div className="cascade-container">
      <h1 className="cascade-title">Cascade din Romania</h1>

      {/* Afisare carduri cu cascade */}
      <div className="cascade-grid">
        {cascade.map((cascada, index) => {
          const name = cascada["Nume cascada"] || cascada["Localitate"];
          const location = cascada["Localitate"];
          const image = cascada["Poză"] || "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/No_image_available.svg/200px-No_image_available.svg.png";

          return (
            <div key={index} className="cascade-card" onClick={() => handleCardClick(cascada)}>
              <img
                src={image}
                alt={name}
                className="cascade-image"
              />
              <div className="cascade-content">
                <h3 className="cascade-name">{name}</h3>
                <p className="cascade-location">{location}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal cu detalii despre cascada selectata */}
      {selectedCascade && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>✕</button>
            <h2>{selectedCascade["Nume cascada"]}</h2>
            <p><strong>📍 Locatie:</strong> {selectedCascade["Localitate"]}</p>
            <p style={{ marginTop: '1rem' }}>{selectedCascade["Descriere"]}</p>
            <button className="modal-button">TRASEU</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cascade;
