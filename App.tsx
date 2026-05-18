import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MaintenancePage from './pages/MaintenancePage';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';
import { MAINTENANCE_MODE } from './config/maintenance';

/**
 * App.tsx — Root router with maintenance mode support
 *
 * When MAINTENANCE_MODE is enabled, all routes redirect to the maintenance page.
 * Otherwise, the application functions normally with all routes accessible.
 */
const App = () => {
  // If maintenance mode is enabled, show only the maintenance page
  if (MAINTENANCE_MODE) {
    return (
      <BrowserRouter>
        <Routes>
          <Route path="*" element={<MaintenancePage />} />
        </Routes>
      </BrowserRouter>
    );
  }

  // Normal app routing
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected routes — requires a valid token in localStorage */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* Catch-all: redirect unknown paths to home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
