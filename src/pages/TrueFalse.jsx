// pages/TrueFalse.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuiz } from '../context/QuizContext';
import ResultBox from '../components/ResultBox';
import quizData from '../utils/quizData';
import './TrueFalse.css';

const TrueFalse = () => {
  const navigate = useNavigate();
  const { quizState, saveAnswer, updateSection, calculateScore } = useQuiz();
  const [answers, setAnswers] = useState({});
  const [showExplanation, setShowExplanation] = useState({});
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);

  const questions = quizData.trueFalse.questions;

  useEffect(() => {
    const saved = quizState.trueFalse.answers || {};
    setAnswers(saved);
    if (quizState.trueFalse.completed) {
      setShowResult(true);
      setScore(quizState.trueFalse.score);
    }
  }, [quizState.trueFalse.answers, quizState.trueFalse.completed, quizState.trueFalse.score]);

  const handleAnswer = (questionId, value) => {
    const newAnswers = { ...answers, [questionId]: value };
    setAnswers(newAnswers);
    saveAnswer('trueFalse', questionId, value);
  };

  const toggleExplanation = (questionId) => {
    setShowExplanation(prev => ({ ...prev, [questionId]: !prev[questionId] }));
  };

  const handleSubmit = () => {
    // Manual calculation for verification
    let correctCount = 0;
    questions.forEach(q => {
      if (answers[q.id] === q.correct) {
        correctCount++;
      }
    });
    
    console.log('True/False Results:');
    console.log('Answers:', answers);
    console.log('Correct count:', correctCount);
    
    const calculated = calculateScore('trueFalse', questions);
    setScore(calculated);
    setShowResult(true);
    updateSection('trueFalse', { 
      completed: true, 
      score: calculated 
    });
  };

  const handleRetry = () => {
    setAnswers({});
    setShowResult(false);
    setScore(0);
    updateSection('trueFalse', { 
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
            <h1>{quizData.trueFalse.title}</h1>
            <p>Section 1 of 3</p>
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
                  {q.explanation && (
                    <button 
                      className="explanation-btn"
                      onClick={() => toggleExplanation(q.id)}
                      type="button"
                    >
                      ?
                    </button>
                  )}
                </div>

                {showExplanation[q.id] && q.explanation && (
                  <div className="explanation-box">
                    <span className="explanation-icon">💡</span>
                    <p>{q.explanation}</p>
                  </div>
                )}

                <div className="answer-options">
                  <button
                    className={`option-btn true ${answers[q.id] === true ? 'selected' : ''}`}
                    onClick={() => handleAnswer(q.id, true)}
                    type="button"
                  >
                    True
                  </button>
                  <button
                    className={`option-btn false ${answers[q.id] === false ? 'selected' : ''}`}
                    onClick={() => handleAnswer(q.id, false)}
                    type="button"
                  >
                    False
                  </button>
                </div>

                {answers[q.id] !== undefined && (
                  <div className="answer-status">
                    <span className="check">✓</span>
                    Answer recorded
                    {answers[q.id] === q.correct ? (
                      <span className="correct-badge"> Correct!</span>
                    ) : (
                      <span className="incorrect-badge"> (Review explanation)</span>
                    )}
                  </div>
                )}
              </div>
            ))}

            <button
              className={`submit-btn ${allAnswered ? 'active' : ''}`}
              onClick={handleSubmit}
              disabled={!allAnswered}
              type="button"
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
              section={quizData.trueFalse.title}
              onRetry={score < 3 ? handleRetry : null}
            />
            {score >= 3 && (
              <button 
                className="next-btn"
                onClick={() => navigate('/multiple-choice')}
                type="button"
              >
                Continue to Multiple Choice →
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default TrueFalse;