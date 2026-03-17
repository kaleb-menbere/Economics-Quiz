// pages/MultipleChoice.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuiz } from '../context/QuizContext';
import ResultBox from '../components/ResultBox';
import quizData from '../utils/quizData';
import './MultipleChoice.css';

const MultipleChoice = () => {
  const navigate = useNavigate();
  const { quizState, saveAnswer, updateSection, calculateScore } = useQuiz();
  const [answers, setAnswers] = useState({});
  const [showHint, setShowHint] = useState({});
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);

  const questions = quizData.multipleChoice.questions;

  useEffect(() => {
    const saved = quizState.multipleChoice.answers || {};
    setAnswers(saved);
    if (quizState.multipleChoice.completed) {
      setShowResult(true);
      setScore(quizState.multipleChoice.score);
    }
  }, []);

  const handleAnswer = (questionId, optionIndex) => {
    const newAnswers = { ...answers, [questionId]: optionIndex };
    setAnswers(newAnswers);
    saveAnswer('multipleChoice', questionId, optionIndex);
  };

  const toggleHint = (questionId) => {
    setShowHint(prev => ({ ...prev, [questionId]: !prev[questionId] }));
  };

  const handleSubmit = () => {
    const calculated = calculateScore('multipleChoice', questions);
    setScore(calculated);
    setShowResult(true);
    updateSection('multipleChoice', { 
      completed: true, 
      score: calculated 
    });
  };

  const handleRetry = () => {
    setAnswers({});
    setShowResult(false);
    setScore(0);
    updateSection('multipleChoice', { 
      completed: false, 
      score: 0,
      answers: {}
    });
  };

  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === questions.length;

  return (
    <div className="quiz-page">
      <div className="container">
        {/* Header */}
        <div className="quiz-header glass-card">
          <button className="back-btn" onClick={() => navigate('/')}>
            ← Back
          </button>
          <div>
            <h1>{quizData.multipleChoice.title}</h1>
            <p>Section 2 of 3</p>
          </div>
          <div className="progress-indicator">
            <span className="answered">{answeredCount}</span>
            <span className="total">/{questions.length}</span>
            <span className="label">Answered</span>
          </div>
        </div>

        {/* Questions */}
        {!showResult && (
          <div className="questions-container">
            {questions.map((q, index) => (
              <div key={q.id} className="question-card glass-card">
                <div className="question-header">
                  <span className="question-number">{index + 1}</span>
                  <h3>{q.question}</h3>
                  {q.hint && (
                    <button 
                      className={`hint-btn ${showHint[q.id] ? 'active' : ''}`}
                      onClick={() => toggleHint(q.id)}
                    >
                      💡
                    </button>
                  )}
                </div>

                {showHint[q.id] && q.hint && (
                  <div className="hint-box">
                    <span className="hint-icon">🔍</span>
                    <p>{q.hint}</p>
                  </div>
                )}

                <div className="options-grid">
                  {q.options.map((option, optIndex) => (
                    <button
                      key={optIndex}
                      className={`option-card ${answers[q.id] === optIndex ? 'selected' : ''}`}
                      onClick={() => handleAnswer(q.id, optIndex)}
                    >
                      <span className="option-letter">
                        {String.fromCharCode(65 + optIndex)}
                      </span>
                      <span className="option-text">{option}</span>
                      {answers[q.id] === optIndex && (
                        <span className="selected-check">✓</span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            <button
              className={`submit-btn ${allAnswered ? 'active' : ''}`}
              onClick={handleSubmit}
              disabled={!allAnswered}
            >
              {allAnswered ? 'Submit Answers' : `Answer ${questions.length - answeredCount} more questions`}
            </button>
          </div>
        )}

        {/* Result */}
        {showResult && (
          <div className="result-container">
            <ResultBox
              score={score}
              total={questions.length}
              passed={score >= 3}
              section={quizData.multipleChoice.title}
              onRetry={score < 3 ? handleRetry : null}
            />
            {score >= 3 && (
              <button 
                className="next-btn"
                onClick={() => navigate('/workout')}
              >
                Continue to Workout →
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default MultipleChoice;