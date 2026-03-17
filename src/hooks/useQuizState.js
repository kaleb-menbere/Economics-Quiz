// hooks/useQuizState.js
import { useState, useEffect } from 'react';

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

export const useQuizState = () => {
  const [quizState, setQuizState] = useState(() => {
    try {
      const savedState = localStorage.getItem('quizState');
      if (savedState) {
        const parsed = JSON.parse(savedState);
        console.log('Loaded from localStorage:', parsed);
        return parsed;
      }
    } catch (error) {
      console.error('Error loading from localStorage:', error);
    }
    return initialState;
  });

  // Save to localStorage whenever quizState changes
  useEffect(() => {
    try {
      localStorage.setItem('quizState', JSON.stringify(quizState));
      console.log('Saved to localStorage:', quizState);
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  }, [quizState]);

  const saveAnswer = (section, questionId, answer) => {
    setQuizState(prev => {
      const newState = {
        ...prev,
        [section]: {
          ...prev[section],
          answers: {
            ...prev[section].answers,
            [questionId]: answer
          }
        }
      };
      return newState;
    });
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
      
      // Auto-unlock logic based on updates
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

  const calculateScore = (section, questions) => {
    const answers = quizState[section].answers;
    let correct = 0;
    
    questions.forEach((q, index) => {
      if (answers[index] === q.correct) {
        correct++;
      }
    });
    
    return correct;
  };

  const getTotalScore = () => {
    const trueFalseScore = quizState.trueFalse.score || 0;
    const multipleChoiceScore = quizState.multipleChoice.score || 0;
    const workoutScore = quizState.workout.score || 0;
    
    const totalScore = trueFalseScore + multipleChoiceScore + workoutScore;
    const totalQuestions = 5 + 5 + 3; // Total questions across all sections
    
    return { totalScore, totalQuestions };
  };

  const resetProgress = () => {
    setQuizState(initialState);
    localStorage.removeItem('quizState');
    console.log('Progress reset');
  };

  return {
    quizState,
    saveAnswer,
    updateSection,
    calculateScore,
    getTotalScore,
    resetProgress
  };
};