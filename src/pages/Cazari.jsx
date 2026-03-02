import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import RomaniaMap from '../components/RomaniaMap';

// Importa listele de localitati pentru fiecare judet
import localitatiPrahova from '../data/localitati_prahova.json';
import localitatiConstanta from '../data/localitati_constanta.json';
import localitatiHd from '../data/localitati_hd.json';
import localitatiTimis from '../data/localitati_timis.json';
import localitatiVl from '../data/localitati_vl.json';

// Mapare coduri SVG la numele judetelor
const countyIdToName = {
  ROPH: 'Prahova',
  ROCT: 'Constanta',
  ROHD: 'Hunedoara',
  ROTM: 'Timis',
  ROVL: 'Valcea',
};

// Asociere nume judet cu lista de localitati
const localitatiPeJudet = {
  Prahova: localitatiPrahova,
  Constanta: localitatiConstanta,
  Hunedoara: localitatiHd,
  Timis: localitatiTimis,
  Valcea: localitatiVl,
};

// Normalizeaza un string pentru URL (fara diacritice, spatii etc.)
const normalize = (str) =>
  str.toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, '_')
    .replace(/[^a-z0-9_]/g, '');

const Cazari = () => {
  const [selectedCountyName, setSelectedCountyName] = useState(null);
  const [localitati, setLocalitati] = useState([]);
  const navigate = useNavigate();

  // Cand se da click pe un judet din harta
  const handleCountyClick = (countyId) => {
    const countyName = countyIdToName[countyId];
    setSelectedCountyName(countyName);

    const lista = localitatiPeJudet[countyName] || [];

    // Filtrare localitati valide (cu nume si link, fara valori "adauga")
    const filtrate = lista.filter(loc =>
      loc.nume &&
      !loc.nume.toLowerCase().includes('adauga') &&
      loc.link
    );
    setLocalitati(filtrate);
  };

  return (
    <div style={{ padding: '0 10px' }}>
      <h2>Selecteaza judetul pe harta</h2>
      <RomaniaMap onCountyClick={handleCountyClick} />

      {selectedCountyName && (
        <div style={{ marginTop: '30px' }}>
          <h3>Localitati in judetul {selectedCountyName}:</h3>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '15px',
              marginTop: '15px'
            }}
          >
            {localitati.map((loc, index) => (
              <div
                key={index}
                onClick={() => navigate(`/unitati/${normalize(loc.nume)}`)}
                style={{
                  backgroundColor: '#e6f4ea',
                  border: '1px solid #a0c4a8',
                  borderRadius: '8px',
                  padding: '10px 15px',
                  minWidth: '120px',
                  transition: 'all 0.3s',
                  fontWeight: 500,
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#d2ebdc'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#e6f4ea'}
              >
                {loc.nume}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Cazari;
