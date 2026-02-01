import React from 'react';
import { Link } from 'react-router-dom';
import { calculateRiskLevel } from '../utils/insightCalculator';

const CountryCard = ({ country, index }) => {
  const riskLevel = calculateRiskLevel(country.population);
  
  const getBadgeColor = (level) => {
    switch(level) {
      case 'High': return 'risk-high';
      case 'Medium': return 'risk-medium';
      case 'Low': return 'risk-low';
      default: return '';
    }
  };

  return (
    <Link 
      to={`/country/${country.cca3}`} 
      className="country-card"
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      <div className="flag-container">
        <img src={country.flags.svg} alt={`${country.name.common} flag`} />
      </div>
      <div className="card-content">
        <h3>{country.name.common}</h3>
        <div className="card-stat">
          <span className="label">Region:</span> <span className="value">{country.region}</span>
        </div>
        <div className="card-stat">
          <span className="label">Pop:</span> <span className="value">{country.population.toLocaleString()}</span>
        </div>
        <div className={`risk-badge ${getBadgeColor(riskLevel)}`}>
          {riskLevel} Risk
        </div>
      </div>
    </Link>
  );
};

export default CountryCard;
