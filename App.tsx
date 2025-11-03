
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import TestRateListPage from './pages/TestRateListPage';
import HealthPackagesPage from './pages/HealthPackagesPage';
import BookAppointmentPage from './pages/BookAppointmentPage';
import LoginPage from './pages/ViewReportPage';
import DashboardPage from './pages/DashboardPage';
import ContactPage from './pages/ContactPage';
import { ProtectedRoute } from './auth/ProtectedRoute';

const App: React.FC = () => {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/tests" element={<TestRateListPage />} />
          <Route path="/packages" element={<HealthPackagesPage />} />
          <Route path="/appointment" element={<BookAppointmentPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/reports" element={<Navigate to="/login" />} />
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          } />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;