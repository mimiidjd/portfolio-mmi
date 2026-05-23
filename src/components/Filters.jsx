import React from 'react';
import './Filters.css';

const Filters = ({ activeYear, setActiveYear, activeCompetence, setActiveCompetence }) => {
  const years = ['Tous', '1ère année', '2ème année', '3ème année'];
  const competences = ['Toutes', 'Comprendre', 'Concevoir', 'Exprimer', 'Développer', 'Entreprendre'];

  return (
    <div className="filters-container">
      <div className="filter-group">
        <span className="filter-label">CHRONOLOGIE</span>
        <div className="filter-buttons">
          {years.map(year => (
            <button 
              key={year}
              className={`filter-btn ${activeYear === year ? 'active' : ''}`}
              onClick={() => setActiveYear(year)}
            >
              {year}
            </button>
          ))}
        </div>
      </div>
      
      <div className="filter-group">
        <span className="filter-label">COMPÉTENCES MMI</span>
        <div className="filter-buttons">
          {competences.map(comp => (
            <button 
              key={comp}
              className={`filter-btn ${activeCompetence === comp ? 'active' : ''}`}
              onClick={() => setActiveCompetence(comp)}
            >
              {comp}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Filters;
