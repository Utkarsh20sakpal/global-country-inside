import React from 'react';

const Filters = ({ region, setRegion, sort, setSort }) => {
  return (
    <div className="filters-container">
      <div className="filter-group">
        <label>Region:</label>
        <select value={region} onChange={(e) => setRegion(e.target.value)}>
            <option value="">All Regions</option>
            <option value="Africa">Africa</option>
            <option value="Americas">Americas</option>
            <option value="Asia">Asia</option>
            <option value="Europe">Europe</option>
            <option value="Oceania">Oceania</option>
            <option value="Antarctic">Antarctic</option>
        </select>
      </div>

      <div className="filter-group">
        <label>Sort By:</label>
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="population-desc">Population (High to Low)</option>
            <option value="population-asc">Population (Low to High)</option>
            <option value="risk-desc">Risk Level (High to Low)</option>
            <option value="risk-asc">Risk Level (Low to High)</option>
            <option value="name-asc">Name (A-Z)</option>
        </select>
      </div>
    </div>
  );
};

export default Filters;
