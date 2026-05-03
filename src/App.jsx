
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Dashboard from './pages/Dashboard';
import BabyDetails from './pages/BabyDetails';
import Report from './pages/Report';
import AuthPage from './pages/AuthPage';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import MaternalDiseases from './pages/MaternalDiseases';
import ChatbotWidget from './components/ChatbotWidget';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return (
    <div className="flex items-center justify-center h-screen bg-[#f8f9fa]">
      <div className="w-14 h-14 border-4 border-indigo-100 border-t-[#6063ee] rounded-full animate-spin"></div>
    </div>
  );
  return user ? children : <Navigate to="/auth" replace />;
};

const PublicRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return null;
  return user ? <Navigate to="/" replace /> : children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/auth" element={<PublicRoute><AuthPage /></PublicRoute>} />
          <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/baby/:id" element={<ProtectedRoute><BabyDetails /></ProtectedRoute>} />
          <Route path="/baby/:id/report" element={<ProtectedRoute><Report /></ProtectedRoute>} />
          <Route path="/reports" element={<ProtectedRoute><Reports /></ProtectedRoute>} />
          <Route path="/maternal-diseases" element={<ProtectedRoute><MaternalDiseases /></ProtectedRoute>} />
          <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
        </Routes>
        <ChatbotWidget />
      </Router>
    </AuthProvider>
  );
}

export default App;
