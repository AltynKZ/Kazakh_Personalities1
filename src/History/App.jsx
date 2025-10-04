import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Abai from './Abai';
import Home from './Home';
import Ibirai from './Ibirai';
import './History.css';
import ThemeContext from './Themecontext';
import Login from './Login';
import PrivateRoute from './PrivateRoute';
import Ahmet from './Ahmet';
import Alfarabi from './Alfarabi';
import Shakarim from './Shakarim';
import Saken from './Saken';
import Mukagali from './Mukagali';

function App() {
  const [language, setLanguage] = useState('Kz');

  return (
    <ThemeContext.Provider value={language}>
      <Router>
        <div>
          <select value={language} onChange={(e) => setLanguage(e.target.value)}>
            <option value="Kz">Kz</option>
            <option value="Ru">Ru</option>
            <option value="En">En</option>
          </select>

          <Routes>
            <Route path="/" element={<Login />} />

            <Route
              path="/main"
              element={
                <PrivateRoute>
                  <Home />
                </PrivateRoute>
              }
            />
            <Route
              path="/abai"
              element={
                <PrivateRoute>
                  <Abai />
                </PrivateRoute>
              }
            />
            <Route
              path="/ibirai"
              element={
                <PrivateRoute>
                  <Ibirai />
                </PrivateRoute>
              }
            />
            <Route
              path="/ahmet"
              element={
                <PrivateRoute>
                  <Ahmet />
                </PrivateRoute>
              }
            />
                 <Route
              path="/alfarabi"
              element={
                <PrivateRoute>
                  <Alfarabi />
                </PrivateRoute>
              }
            />
                    <Route
              path="/shakarim"
              element={
                <PrivateRoute>
                  <Shakarim />
                </PrivateRoute>
              }
            />
             <Route
              path="/saken"
              element={
                <PrivateRoute>
                  <Saken />
                </PrivateRoute>
              }
            />
              <Route
              path="/mukagali"
              element={
                <PrivateRoute>
                  <Mukagali />
                </PrivateRoute>
              }
            />
          </Routes>
        </div>
      </Router>
    </ThemeContext.Provider>
  );
}

export default App;
