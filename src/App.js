import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import SelectSchoolLevel from './pages/SelectSchoolLevel';
import CurriculumView from './pages/CurriculumView';
import Pricing from './pages/Pricing';
import SchoolDashboard from './pages/SchoolDashboard';
import IndividualLearnerDashboard from './pages/IndividualLearnerDashboard';
import './App.css';

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/select-level" element={<SelectSchoolLevel />} />
              <Route path="/curriculum/:levelId" element={<CurriculumView />} />
              <Route path="/school-dashboard" element={<SchoolDashboard />} />
              <Route path="/learner-dashboard" element={<IndividualLearnerDashboard />} />
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
