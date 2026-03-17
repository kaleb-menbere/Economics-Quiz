// context/QuizContext.jsx
import React, { createContext, useState, useContext, useEffect } from 'react';

const QuizContext = createContext();

const initialState = {
  trueFalse: {
    unlocked: true,
    completed: false,
    score: 0,
    answers: {}
  },
  multipleChoice: {
    unlocked: false,
    completed: false,
    score: 0,
    answers: {}
  },
  workout: {
    unlocked: false,
    completed: false,
    score: 0,
    answers: {}
  }
};

export const QuizProvider = ({ children }) => {
  const [quizState, setQuizState] = useState(() => {
    try {
      const saved = localStorage.getItem('quizState');
      return saved ? JSON.parse(saved) : initialState;
    } catch {
      return initialState;
    }
  });

  useEffect(() => {
    localStorage.setItem('quizState', JSON.stringify(quizState));
  }, [quizState]);

  const saveAnswer = (section, questionId, answer) => {
    setQuizState(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        answers: {
          ...prev[section].answers,
          [questionId]: answer
        }
      }
    }));
  };

  const updateSection = (section, updates) => {
    setQuizState(prev => {
      const newState = {
        ...prev,
        [section]: {
          ...prev[section],
          ...updates
        }
      };

      // Auto-unlock next section if passed
      if (section === 'trueFalse' && updates.completed && updates.score >= 3) {
        newState.multipleChoice = {
          ...newState.multipleChoice,
          unlocked: true
        };
      }
      if (section === 'multipleChoice' && updates.completed && updates.score >= 3) {
        newState.workout = {
          ...newState.workout,
          unlocked: true
        };
      }

      return newState;
    });
  };

  // Fixed calculateScore function
  const calculateScore = (section, questions) => {
    const answers = quizState[section].answers;
    let correct = 0;
    
    questions.forEach((question) => {
      const userAnswer = answers[question.id];
      
      if (userAnswer === undefined) return; // Skip if not answered
      
      if (section === 'trueFalse') {
        // Compare boolean values
        if (userAnswer === question.correct) {
          correct++;
        }
      } else if (section === 'multipleChoice') {
        // Compare option indices
        if (userAnswer === question.correct) {
          correct++;
        }
      }
      // Workout section will need special handling
    });
    
    return correct;
  };

  const getTotalScore = () => {
    const tf = quizState.trueFalse.score || 0;
    const mc = quizState.multipleChoice.score || 0;
    const w = quizState.workout.score || 0;
    
    return {
      totalScore: tf + mc + w,
      totalQuestions: 13 // 5 + 5 + 3
    };
  };

  const resetProgress = () => {
    setQuizState(initialState);
    localStorage.removeItem('quizState');
  };

  return (
    <QuizContext.Provider value={{
      quizState,
      saveAnswer,
      updateSection,
      calculateScore,
      getTotalScore,
      resetProgress
    }}>
      {children}
    </QuizContext.Provider>
  );
};

export const useQuiz = () => {
  const context = useContext(QuizContext);
  if (!context) {
    throw new Error('useQuiz must be used within a QuizProvider');
  }
  return context;
};