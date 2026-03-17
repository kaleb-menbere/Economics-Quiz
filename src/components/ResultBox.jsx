import React from 'react';
import { motion } from 'framer-motion';
import './ResultBox.css';
import { CheckCircle, Award, TrendingUp, Star, RefreshCw } from 'lucide-react';

const ResultBox = ({ score, total, passed, section, onRetry }) => {
  const percentage = (score / total) * 100;
  const needsRetry = percentage < 50;
  
  const getMessage = () => {
    if (needsRetry) {
      return 'You need to score at least 50% to pass. Would you like to try again?';
    }
    if (passed) {
      if (percentage === 100) return 'Perfect Score! Excellent work!';
      if (percentage >= 80) return 'Great job! You\'ve mastered this section!';
      return 'Good work! You\'ve passed this section!';
    }
    return 'Keep practicing! You\'ll do better next time!';
  };

  const getIcon = () => {
    if (needsRetry) {
      return <RefreshCw className="icon-retry" />;
    }
    if (passed) {
      if (percentage === 100) return <Award className="icon-perfect" />;
      if (percentage >= 80) return <Star className="icon-great" />;
      return <CheckCircle className="icon-pass" />;
    }
    return <TrendingUp className="icon-fail" />;
  };

  const getProgressClass = () => {
    if (needsRetry) return 'progress-retry';
    if (passed) {
      if (percentage === 100) return 'progress-perfect';
      if (percentage >= 80) return 'progress-great';
      return 'progress-pass';
    }
    return 'progress-fail';
  };

  const getBadgeClass = () => {
    if (needsRetry) return 'badge-retry';
    if (passed) return 'badge-pass';
    return 'badge-fail';
  };

  const getMessageBoxClass = () => {
    if (needsRetry) return 'message-retry';
    if (passed) return 'message-pass';
    return 'message-fail';
  };

  const getMessageTextClass = () => {
    if (needsRetry) return 'message-text-retry';
    if (passed) return 'message-text-pass';
    return 'message-text-fail';
  };

  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 200 }}
      className="result-box"
    >
      <div className="result-content">
        <div className="text-center mb-6">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="result-icon"
          >
            <div className="icon-wrapper">
              {getIcon()}
            </div>
          </motion.div>
          
          <h2 className="result-title">
            {section} Results
          </h2>
          
          <div className="score-display">
            <span className="score-number">{score}</span>
            <span className="score-total">/ {total}</span>
          </div>
          
          <div className="progress-container">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${percentage}%` }}
              transition={{ delay: 0.4, duration: 1 }}
              className={`progress-fill ${getProgressClass()}`}
            />
          </div>

          {/* Percentage Badge */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5 }}
          >
            <span className={`percentage-badge ${getBadgeClass()}`}>
              {percentage.toFixed(1)}%
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className={`message-box ${getMessageBoxClass()}`}
        >
          <p className={`message-text ${getMessageTextClass()}`}>
            {getMessage()}
          </p>
        </motion.div>

        {/* Retry Button for scores below 50% */}
        {needsRetry && onRetry && (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="retry-section"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onRetry}
              className="retry-btn"
            >
              <RefreshCw className="retry-icon" />
              Try Again
            </motion.button>
            <p className="retry-message">
              Minimum passing score: 50%
            </p>
          </motion.div>
        )}

        {/* Success Badge for Perfect Score */}
        {percentage === 100 && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.8 }}
            className="success-badge"
          >
            <div className="perfect-badge">
              <Award className="badge-icon" />
            </div>
          </motion.div>
        )}

        {/* Passing Badge */}
        {passed && percentage < 100 && percentage >= 50 && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.8 }}
            className="success-badge"
          >
            <div className="pass-badge">
              <CheckCircle className="badge-icon-small" />
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default ResultBox;