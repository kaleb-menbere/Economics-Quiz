// src/components/ProtectedRoute.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuiz } from '../context/QuizContext';
import './ProtectedRoute.css';

const ProtectedRoute = ({ children, condition, redirectTo = '/', message }) => {
  const navigate = useNavigate();
  const { quizState } = useQuiz();
  
  const isAllowed = typeof condition === 'function' ? condition(quizState) : condition;

  if (!isAllowed) {
    return (
      <div className="access-denied">
        <div className="access-denied-content glass-card">
          <div className="access-denied-icon">🔒</div>
          <h2>Access Denied</h2>
          <p>{message || 'You must complete the previous section first'}</p>
          <button 
            className="btn btn-primary"
            onClick={() => navigate(redirectTo)}
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return children;
};

export default ProtectedRoute;