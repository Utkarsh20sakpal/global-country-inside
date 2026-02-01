import React, { useState, useEffect } from 'react';
import CountryCard from '../components/CountryCard';
import SearchBar from '../components/SearchBar';
import Filters from '../components/Filters';
import { calculateRiskLevel } from '../utils/insightCalculator';

const Dashboard = () => {
  const [countries, setCountries] = useState([]);
  const [filteredCountries, setFilteredCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [region, setRegion] = useState('');
  const [sort, setSort] = useState('population-desc');

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await fetch('https://restcountries.com/v3.1/all?fields=name,flags,region,population,cca3');
        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Failed to fetch data: ${response.status} ${errorText}`);
        }
        const data = await response.json();
        setCountries(data);
        setFilteredCountries(data);
        setLoading(false);
      } catch (err) {
        console.error("Fetch Error:", err);
        setError(err.message);
        setLoading(false);
      }
    };

    fetchCountries();
  }, []);

  useEffect(() => {
    let result = countries;

    // Filter by Search
    if (searchTerm) {
      result = result.filter(country => 
        country.name.common.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by Region
    if (region) {
      result = result.filter(country => country.region === region);
    }

    // Sort
    result = [...result].sort((a, b) => {
      if (sort === 'population-desc') return b.population - a.population;
      if (sort === 'population-asc') return a.population - b.population;
      
      if (sort === 'name-asc') return a.name.common.localeCompare(b.name.common);

      if (sort.includes('risk')) {
          const riskOrder = { 'High': 3, 'Medium': 2, 'Low': 1 };
          const riskA = calculateRiskLevel(a.population);
          const riskB = calculateRiskLevel(b.population);
          if (sort === 'risk-desc') return riskOrder[riskA] - riskOrder[riskB];
          if (sort === 'risk-asc') return riskOrder[riskB] - riskOrder[riskA];
      }
      
      return 0;
    });

    setFilteredCountries(result);
  }, [countries, searchTerm, region, sort]);

  if (loading) return <div className="loading-container"><div className="loader"></div><p>Loading Global Data...</p></div>;
  if (error) return <div className="error-container">Error: {error}</div>;

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>World Risk & Insight Dashboard</h1>
        <p className="subtitle">Real-time analytical view of {countries.length} nations</p>
      </header>
      
      <div className="controls-section">
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <Filters region={region} setRegion={setRegion} sort={sort} setSort={setSort} />
      </div>

      <div className="country-grid">
        {filteredCountries.map((country, index) => (
          <CountryCard key={country.cca3} country={country} index={index} />
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
