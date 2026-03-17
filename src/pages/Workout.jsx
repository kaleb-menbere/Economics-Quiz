// pages/Workout.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuiz } from '../context/QuizContext';
import ResultBox from '../components/ResultBox';
import quizData from '../utils/quizData';
import './Workout.css';

const Workout = () => {
  const navigate = useNavigate();
  const { quizState, updateSection } = useQuiz();
  const [answers, setAnswers] = useState({});
  const [tableAnswers, setTableAnswers] = useState({});
  const [theoryAnswers, setTheoryAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);

  const questions = quizData.workout.questions;

  useEffect(() => {
    const saved = quizState.workout.answers || {};
    if (saved.table) setTableAnswers(saved.table);
    if (saved.theory) setTheoryAnswers(saved.theory);
    
    if (quizState.workout.completed) {
      setShowResult(true);
      setScore(quizState.workout.score);
    }
  }, []);

  const handleTableAnswer = (rowIndex, field, value) => {
    const newAnswers = { ...tableAnswers };
    if (!newAnswers[rowIndex]) newAnswers[rowIndex] = {};
    newAnswers[rowIndex][field] = value;
    setTableAnswers(newAnswers);
    
    setAnswers({
      table: newAnswers,
      theory: theoryAnswers
    });
  };

  const handleTheoryAnswer = (questionId, value) => {
    const newAnswers = { ...theoryAnswers, [questionId]: value };
    setTheoryAnswers(newAnswers);
    
    setAnswers({
      table: tableAnswers,
      theory: newAnswers
    });
  };

  const calculateScore = () => {
    let totalCorrect = 0;
    const tableQuestion = questions[0];
    
    // Check table answers
    if (tableQuestion.type === 'table') {
      tableQuestion.correctAnswers.forEach((row, index) => {
        const userRow = tableAnswers[index] || {};
        let rowCorrect = true;
        
        Object.keys(row).forEach(key => {
          if (key !== 'q' && row[key] !== null) {
            const userValue = parseFloat(userRow[key]);
            const correctValue = row[key];
            if (Math.abs(userValue - correctValue) > 0.01) {
              rowCorrect = false;
            }
          }
        });
        
        if (rowCorrect) totalCorrect++;
      });
    }
    
    // Check theory answers (simplified - in real app, you'd need proper evaluation)
    const theoryQuestions = questions.slice(1);
    theoryQuestions.forEach(q => {
      const userAnswer = theoryAnswers[q.id];
      if (userAnswer && userAnswer.length > 20) { // Simple check: answer has reasonable length
        totalCorrect++;
      }
    });
    
    return totalCorrect;
  };

  const handleSubmit = () => {
    const calculated = calculateScore();
    setScore(calculated);
    setShowResult(true);
    
    // Save answers
    const allAnswers = {
      table: tableAnswers,
      theory: theoryAnswers
    };
    
    updateSection('workout', { 
      completed: true, 
      score: calculated,
      answers: allAnswers
    });
  };

  const handleRetry = () => {
    setTableAnswers({});
    setTheoryAnswers({});
    setShowResult(false);
    setScore(0);
    updateSection('workout', { 
      completed: false, 
      score: 0,
      answers: {}
    });
  };

  const tableQuestion = questions[0];
  const theoryQuestions = questions.slice(1);
  
  const tableAnswered = Object.keys(tableAnswers).length >= 5; // All 6 rows
  const theoryAnswered = theoryQuestions.every(q => theoryAnswers[q.id]?.length > 0);
  const allAnswered = tableAnswered && theoryAnswered;

  return (
    <div className="quiz-page">
      <div className="container">
        {/* Header */}
        <div className="quiz-header glass-card">
          <button className="back-btn" onClick={() => navigate('/')}>
            ← Back
          </button>
          <div>
            <h1>{quizData.workout.title}</h1>
            <p>Section 3 of 3</p>
          </div>
          <div className="progress-indicator">
            <span className="answered">
              {(Object.keys(tableAnswers).length) + (Object.keys(theoryAnswers).length)}
            </span>
            <span className="total">/8</span>
            <span className="label">Answered</span>
          </div>
        </div>

        {/* Questions */}
        {!showResult && (
          <div className="questions-container">
            {/* Table Question */}
            {tableQuestion && tableQuestion.type === 'table' && (
              <div className="question-card glass-card">
                <div className="question-header">
                  <span className="question-number">1</span>
                  <h3>{tableQuestion.question}</h3>
                </div>
                
                {tableQuestion.hint && (
                  <div className="hint-box">
                    <span className="hint-icon">💡</span>
                    <p>{tableQuestion.hint}</p>
                  </div>
                )}

                <div className="table-container">
                  <table className="cost-table">
                    <thead>
                      <tr>
                        <th>Q</th>
                        <th>TC</th>
                        <th>TFC</th>
                        <th>TVC</th>
                        <th>MC</th>
                        <th>AFC</th>
                        <th>AVC</th>
                        <th>AC</th>
                      </tr>
                    </thead>
                    <tbody>
                      {tableQuestion.tableData.map((row, index) => (
                        <tr key={index}>
                          <td>{row.q}</td>
                          <td>{row.tc}</td>
                          <td>
                            <input
                              type="number"
                              step="0.01"
                              className="table-input"
                              value={tableAnswers[index]?.tfc || ''}
                              onChange={(e) => handleTableAnswer(index, 'tfc', e.target.value)}
                              placeholder="TFC"
                            />
                          </td>
                          <td>
                            <input
                              type="number"
                              step="0.01"
                              className="table-input"
                              value={tableAnswers[index]?.tvc || ''}
                              onChange={(e) => handleTableAnswer(index, 'tvc', e.target.value)}
                              placeholder="TVC"
                            />
                          </td>
                          <td>
                            <input
                              type="number"
                              step="0.01"
                              className="table-input"
                              value={tableAnswers[index]?.mc || ''}
                              onChange={(e) => handleTableAnswer(index, 'mc', e.target.value)}
                              placeholder="MC"
                            />
                          </td>
                          <td>
                            <input
                              type="number"
                              step="0.01"
                              className="table-input"
                              value={tableAnswers[index]?.afc || ''}
                              onChange={(e) => handleTableAnswer(index, 'afc', e.target.value)}
                              placeholder="AFC"
                            />
                          </td>
                          <td>
                            <input
                              type="number"
                              step="0.01"
                              className="table-input"
                              value={tableAnswers[index]?.avc || ''}
                              onChange={(e) => handleTableAnswer(index, 'avc', e.target.value)}
                              placeholder="AVC"
                            />
                          </td>
                          <td>
                            <input
                              type="number"
                              step="0.01"
                              className="table-input"
                              value={tableAnswers[index]?.ac || ''}
                              onChange={(e) => handleTableAnswer(index, 'ac', e.target.value)}
                              placeholder="AC"
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Theory Questions */}
            {theoryQuestions.map((q, index) => (
              <div key={q.id} className="question-card glass-card">
                <div className="question-header">
                  <span className="question-number">{index + 2}</span>
                  <h3>{q.question}</h3>
                </div>
                
                {q.hint && (
                  <div className="hint-box">
                    <span className="hint-icon">💡</span>
                    <p>{q.hint}</p>
                  </div>
                )}

                <div className="theory-container">
                  <textarea
                    className="theory-input"
                    rows="6"
                    placeholder="Type your answer here..."
                    value={theoryAnswers[q.id] || ''}
                    onChange={(e) => handleTheoryAnswer(q.id, e.target.value)}
                  />
                </div>
              </div>
            ))}

            <button
              className={`submit-btn ${allAnswered ? 'active' : ''}`}
              onClick={handleSubmit}
              disabled={!allAnswered}
            >
              {allAnswered ? 'Submit Answers' : 'Complete all questions first'}
            </button>
          </div>
        )}

        {/* Result */}
        {showResult && (
          <div className="result-container">
            <ResultBox
              score={score}
              total={8} // 6 table rows + 2 theory questions
              passed={score >= 5}
              section={quizData.workout.title}
              onRetry={score < 5 ? handleRetry : null}
            />
            {score >= 5 && (
              <button 
                className="next-btn"
                onClick={() => navigate('/')}
              >
                View Dashboard →
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Workout;