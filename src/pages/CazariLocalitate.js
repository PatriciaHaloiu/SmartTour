import React from 'react';
import { useLocation } from 'react-router-dom';

const CazariLocalitate = () => {
  const location = useLocation();

  // Preia parametrii din URL (localitate si link)
  const params = new URLSearchParams(location.search);
  const nume = params.get('localitate');
  const link = params.get('link');

  return (
    <div>
      {/* Titlu cu numele localitatii */}
      <h2>Cazari in {nume}</h2>

      {/* Link extern catre pagina TuristInfo */}
      <a href={link} target="_blank" rel="noreferrer">
        Vezi pe TuristInfo
      </a>
    </div>
  );
};

export default CazariLocalitate;
