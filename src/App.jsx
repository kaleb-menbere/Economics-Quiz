// src/App.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom'; // Remove BrowserRouter import
import Dashboard from './pages/Dashboard';
import TrueFalse from './pages/TrueFalse';
import MultipleChoice from './pages/MultipleChoice';
import Workout from './pages/Workout';
import ProtectedRoute from './components/ProtectedRoute';
import { QuizProvider } from './context/QuizContext';
import './App.css';

function App() {
  return (
    <QuizProvider>
      <div className="app">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route 
            path="/true-false" 
            element={
              <ProtectedRoute condition={true} redirectTo="/">
                <TrueFalse />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/multiple-choice" 
            element={
              <ProtectedRoute 
                condition={(state) => state?.trueFalse?.completed && state?.trueFalse?.score >= 3}
                redirectTo="/"
                message="Complete True/False with at least 60% to unlock Multiple Choice"
              >
                <MultipleChoice />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/workout" 
            element={
              <ProtectedRoute 
                condition={(state) => state?.multipleChoice?.completed && state?.multipleChoice?.score >= 3}
                redirectTo="/"
                message="Complete Multiple Choice with at least 60% to unlock Workout"
              >
                <Workout />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </div>
    </QuizProvider>
  );
}

export default App;