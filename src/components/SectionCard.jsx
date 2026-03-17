import React from 'react';
import './SectionCard.css';

const SectionCard = ({ 
  title, 
  icon: Icon, 
  status, 
  score, 
  total, 
  onClick,
  unlocked,
  completed
}) => {
  const percentage = score ? Math.round((score / total) * 100) : 0;
  
  const getStatusClass = () => {
    if (!unlocked) return 'locked';
    if (completed) {
      if (status === 'completed') return 'completed';
      if (status === 'failed') return 'failed';
    }
    return 'not-started';
  };

  const getStatusText = () => {
    if (!unlocked) return '🔒 Locked';
    if (completed) {
      if (status === 'completed') return '✅ Completed';
      if (status === 'failed') return '❌ Failed';
    }
    return '⏳ Not Started';
  };

  return (
    <div 
      className={`section-card ${getStatusClass()}`}
      onClick={unlocked ? onClick : undefined}
    >
      <div className="section-card-header">
        <div className="icon-wrapper">
          <Icon size={32} />
        </div>
        <span className="status-badge">{getStatusText()}</span>
      </div>
      
      <h3>{title}</h3>
      
      {score !== undefined && completed ? (
        <div className="score-display">
          <span className="score">{score}/{total}</span>
          <span className="percentage">({percentage}%)</span>
        </div>
      ) : (
        <p className="not-started-text">
          {unlocked ? 'Ready to start!' : 'Complete previous section'}
        </p>
      )}
      
      <button className="card-btn" disabled={!unlocked}>
        {!unlocked ? 'Locked' : completed ? 'Review' : 'Start'}
      </button>
      
      {!unlocked && <div className="lock-overlay"></div>}
    </div>
  );
};

export default SectionCard;