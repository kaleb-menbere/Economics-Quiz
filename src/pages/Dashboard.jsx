import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, BarChart3, TrendingUp } from 'lucide-react';
import SectionCard from '../components/SectionCard';
import { useQuiz } from '../context/QuizContext';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const { quizState, getTotalScore, resetProgress } = useQuiz();
  const { totalScore, totalQuestions } = getTotalScore();
  const [showWelcome, setShowWelcome] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  const sections = [
    {
      title: 'True / False',
      section: 'trueFalse',
      icon: BookOpen,
      unlocked: true,
      completed: quizState.trueFalse.completed,
      score: quizState.trueFalse.score,
      total: 5,
      status: quizState.trueFalse.completed 
        ? (quizState.trueFalse.score >= 3 ? 'completed' : 'failed')
        : 'not-started'
    },
    {
      title: 'Multiple Choice',
      section: 'multipleChoice',
      icon: BarChart3,
      unlocked: quizState.trueFalse.completed && quizState.trueFalse.score >= 3,
      completed: quizState.multipleChoice.completed,
      score: quizState.multipleChoice.score,
      total: 5,
      status: quizState.multipleChoice.completed 
        ? (quizState.multipleChoice.score >= 3 ? 'completed' : 'failed')
        : 'not-started'
    },
    {
      title: 'Workout',
      section: 'workout',
      icon: TrendingUp,
      unlocked: quizState.multipleChoice.completed && quizState.multipleChoice.score >= 3,
      completed: quizState.workout.completed,
      score: quizState.workout.score,
      total: 3,
      status: quizState.workout.completed 
        ? (quizState.workout.score >= 2 ? 'completed' : 'failed')
        : 'not-started'
    }
  ];

  const handleSectionClick = (section) => {
    const sectionData = sections.find(s => s.section === section);
    
    if (sectionData.unlocked) {
      setErrorMessage('');
      
      // Scroll to top before navigating
      window.scrollTo({
        top: 0,
        behavior: 'smooth' // Adds smooth scrolling animation
      });
      
      // Small delay to allow scroll to complete before navigation
      setTimeout(() => {
        navigate(`/${section.replace(/([A-Z])/g, '-$1').toLowerCase()}`);
      }, 100);
    } else {
      if (section === 'multipleChoice') {
        setErrorMessage('⚠️ Complete True/False with at least 60% to unlock Multiple Choice!');
      } else if (section === 'workout') {
        setErrorMessage('⚠️ Complete Multiple Choice with at least 60% to unlock Workout!');
      }
      
      setTimeout(() => setErrorMessage(''), 3000);
    }
  };

  const progressPercentage = totalQuestions > 0 
    ? Math.round((totalScore / totalQuestions) * 100) 
    : 0;

  const allCompleted = sections.every(s => s.completed);
  const allPassed = sections.every(s => 
    s.section === 'workout' ? s.score >= 2 : s.score >= 3
  );

  return (
    <div className="dashboard">
      <div className="container">
        {/* Welcome Banner */}
        {showWelcome && (
          <div className="welcome-banner fade-in">
            <div>
              <h2>Welcome back! 👋</h2>
              <p>Continue your learning journey</p>
            </div>
            <button className="close-btn" onClick={() => setShowWelcome(false)}>✕</button>
          </div>
        )}

        {/* Error Message */}
        {errorMessage && (
          <div className="error-message slide-in">
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Overall Progress Card */}
        <div className="progress-card glass-card">
          <h3>Overall Progress</h3>
          <div className="total-score">
            <span className="score">{totalScore}</span>
            <span className="total">/{totalQuestions}</span>
          </div>
          
          <div className="progress-container">
            <div className="progress-bar">
              <div 
                className="progress-fill"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
            <span className="progress-percentage">{progressPercentage}%</span>
          </div>

          <div className="status-badges">
            <div className="status-item">
              <span className="status-dot completed"></span>
              <span>Completed: {sections.filter(s => s.completed).length}</span>
            </div>
            <div className="status-item">
              <span className="status-dot unlocked"></span>
              <span>Unlocked: {sections.filter(s => s.unlocked).length}</span>
            </div>
          </div>

          {allCompleted && (
            <div className={`final-status ${allPassed ? 'passed' : 'failed'}`}>
              {allPassed ? '🎉 All Sections Passed!' : '📝 Keep practicing to pass all sections'}
            </div>
          )}

          <button className="btn btn-secondary reset-btn" onClick={resetProgress}>
            Reset Progress
          </button>
        </div>

        {/* Stats Grid */}
        <div className="stats-grid">
          <div className="stat-card glass-card">
            <div className="stat-value">{sections.filter(s => s.completed).length}</div>
            <div className="stat-label">Completed</div>
          </div>
          <div className="stat-card glass-card">
            <div className="stat-value">{sections.filter(s => s.unlocked).length}</div>
            <div className="stat-label">Unlocked</div>
          </div>
          <div className="stat-card glass-card">
            <div className="stat-value">
              {sections.filter(s => 
                s.section === 'workout' ? s.score === 3 : s.score === 5
              ).length}
            </div>
            <div className="stat-label">Perfect Scores</div>
          </div>
        </div>

        {/* Sections Grid */}
        <div className="sections-grid">
          {sections.map((section) => (
            <SectionCard
              key={section.section}
              {...section}
              onClick={() => handleSectionClick(section.section)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;