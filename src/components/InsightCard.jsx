import React from 'react';

const InsightCard = ({ title, score, max = 100, description, type = 'neutral' }) => {
  const getScoreColor = () => {
    // If it's a score out of 100
    if (typeof score === 'number') {
        const percentage = (score / max) * 100;
        if (percentage >= 80) return 'text-high';
        if (percentage >= 40) return 'text-medium';
        return 'text-low';
    }
    return '';
  };

  return (
    <div className={`insight-card ${type}`}>
      <h4>{title}</h4>
      <div className={`insight-value ${getScoreColor()}`}>
        {score}
        {typeof score === 'number' && <span className="insight-max">/{max}</span>}
      </div>
      {description && <p className="insight-desc">{description}</p>}
    </div>
  );
};

export default InsightCard;
