import React from 'react';
import './Icon.css';

function Icon({ silhouette }: { silhouette: string }) {
  return <img className="social-icon" src={silhouette} width="44" height="44" alt="" />;
}

export default Icon;
