import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import InsightCard from '../components/InsightCard';
import { 
  calculateRiskLevel, 
  calculatePopulationPressure, 
  calculateEconomicExposure, 
  calculateCulturalDiversity,
  generateGlobalExposureSummary 
} from '../utils/insightCalculator';

const CountryDetails = () => {
  const { code } = useParams();
  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCountry = async () => {
      try {
        const response = await fetch(`https://restcountries.com/v3.1/alpha/${code}?fields=name,flags,region,subregion,capital,population,languages,currencies,cca3`);
        if (!response.ok) {
             const errorText = await response.text();
             throw new Error(`Country not found: ${response.status} ${errorText}`);
        }
        const data = await response.json();
        // API with fields returns a single object, not an array
        setCountry(data);
        setLoading(false);
      } catch (err) {
        console.error("Fetch Error:", err);
        setError(err.message);
        setLoading(false);
      }
    };

    fetchCountry();
  }, [code]);

  if (loading) return <div className="loading-container"><div className="loader"></div><p>Analyzing Country Data...</p></div>;
  if (error) return <div className="error-container">Error: {error}</div>;
  if (!country) return null;

  const riskLevel = calculateRiskLevel(country.population);
  const popPressure = calculatePopulationPressure(country.population);
  const ecoExposure = calculateEconomicExposure(country.population, country.region);
  const diversityScore = calculateCulturalDiversity(country.languages);
  const summary = generateGlobalExposureSummary(country);

  return (
    <div className="country-details-page">
      <div className="details-nav">
        <Link to="/" className="back-link">
             &larr; Back to Dashboard
        </Link>
      </div>
      
      <div className="details-header">
        <div className="flag-large">
            <img src={country.flags.svg} alt={country.name.common} />
        </div>
        <div className="header-info">
            <h1>{country.name.common}</h1>
            <h2 className="official-name">{country.name.official}</h2>
            <div className="badges-row">
                <span className={`status-badge badge-${riskLevel.toLowerCase()}`}>{riskLevel} Risk</span>
                <span className="status-badge badge-region">{country.region}</span>
            </div>
        </div>
      </div>

      <div className="content-grid">
        <div className="info-section card-style">
            <h3>Key Statistics</h3>
            <div className="stat-row">
                <strong>Capital</strong>
                <span>{country.capital ? country.capital.join(', ') : 'N/A'}</span>
            </div>
            <div className="stat-row">
                <strong>Subregion</strong>
                <span>{country.subregion || 'N/A'}</span>
            </div>
            <div className="stat-row">
                <strong>Population</strong>
                <span>{country.population.toLocaleString()}</span>
            </div>
            <div className="stat-row">
                <strong>Languages</strong>
                <span>{country.languages ? Object.values(country.languages).join(', ') : 'N/A'}</span>
            </div>
            <div className="stat-row">
                <strong>Currencies</strong>
                <span>{country.currencies ? Object.values(country.currencies).map(c => c.name).join(', ') : 'N/A'}</span>
            </div>
        </div>

        <div className="insights-section">
            <h3>Analytical Insights</h3>
            <div className="insights-grid-row">
                <InsightCard 
                    title="Population Pressure" 
                    score={popPressure} 
                    description="Resource strain relative to global baseline."
                />
                <InsightCard 
                    title="Economic Exposure" 
                    score={ecoExposure} 
                    description="Sensitivity to market volatility."
                />
                <InsightCard 
                    title="Cultural Diversity" 
                    score={diversityScore} 
                    description="Linguistic multiplicity index."
                />
            </div>
            
            <div className="summary-card card-style">
                <h3>Global Analysis Summary</h3>
                <p>{summary}</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default CountryDetails;
