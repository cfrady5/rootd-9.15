import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Home from '@/pages/Home';
import AthleteProfile from '@/pages/AthleteProfile';
import AthleteDashboard from '@/pages/AthleteDashboard';
import PublicAthleteProfile from '@/pages/PublicAthleteProfile';
import PersonalityTest from '@/pages/PersonalityTest'; // <-- Possibly buggy
import About from '@/pages/About';
import Login from '@/pages/Login';
import NILDirectorPortal from '@/pages/NILDirectorPortal';
import SupabaseQuiz from '@/pages/SupabaseQuiz';
import AdminProtectedRoute from '@/components/AdminProtectedRoute';
import { AuthProvider, useAuth } from '@/context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" />;
};

function AppContent() {
  return (
    <div className="min-h-screen flex flex-col bg-light-green text-dark-green">
      <Helmet>
        <title>Rootd - Athlete NIL Platform</title>
        <meta
          name="description"
          content="Connecting college athletes with authentic local partnerships through personality-based matching."
        />
      </Helmet>

      <Header />

      <main className="flex-1">
        <Routes>
          {/* Public Pages */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/about" element={<About />} />
          <Route path="/profile/:athleteName" element={<PublicAthleteProfile />} />
          <Route path="/onboarding-quiz" element={<SupabaseQuiz />} />

          {/* Protected Pages */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <AthleteDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/athlete-profile"
            element={
              <ProtectedRoute>
                <AthleteProfile />
              </ProtectedRoute>
            }
          />

          {/* 🔥 Potentially problematic route — test with caution */}
          <Route
            path="/personality-test"
            element={
              <ProtectedRoute>
                <PersonalityTest />
              </ProtectedRoute>
            }
          />

          {/* Admin Route */}
          <Route
            path="/nil-director-portal"
            element={
              <AdminProtectedRoute>
                <NILDirectorPortal />
              </AdminProtectedRoute>
            }
          />

          {/* Placeholder redirects */}
          <Route path="/business-partners" element={<Navigate to="/" />} />
          <Route path="/contact" element={<Navigate to="/" />} />
        </Routes>
      </main>

      <Footer />
      <Toaster />
    </div>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}

export default App;
