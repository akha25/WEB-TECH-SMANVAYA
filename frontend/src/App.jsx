import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { AnimatePresence } from 'framer-motion';

// Pages (Placeholder components)
import LandingPage from './pages/LandingPage';
const AuthPage = lazy(() => import('./pages/AuthPage'));
const OnboardingPage = lazy(() => import('./pages/OnboardingPage'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const HealthLog = lazy(() => import('./pages/HealthLog'));
const ProgressPage = lazy(() => import('./pages/ProgressPage'));
const NutritionPage = lazy(() => import('./pages/NutritionPage'));
const BadgesPage = lazy(() => import('./pages/BadgesPage'));
const RequestsPage = lazy(() => import('./pages/RequestsPage'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));
const AdminPanel = lazy(() => import('./pages/AdminPanel'));
const AnalyticsPage = lazy(() => import('./pages/AnalyticsPage'));
const WorkoutsPage = lazy(() => import('./pages/WorkoutsPage'));
const MindfulnessPage = lazy(() => import('./pages/MindfulnessPage'));
const CommunityPage = lazy(() => import('./pages/CommunityPage'));

import Navbar from './components/Navbar';
import BottomNav from './components/BottomNav';
import ParticleBackground from './components/ParticleBackground';
import AICoach from './components/AICoach';

const ProtectedRoute = ({ children, roles }) => {
  const { user, loading } = useAuth();
  
  if (loading) return <div className="min-h-screen bg-bg flex items-center justify-center text-text font-sans">Loading...</div>;
  if (!user) return <Navigate to="/auth" />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/" />;
  
  return children;
};

const AppContent = () => {
  return (
    <div className="min-h-screen relative overflow-hidden font-sans pb-mobile-nav">
      <ParticleBackground />
      <Navbar />
      <BottomNav />
      <AICoach />
      <main id="main-content" tabIndex={-1} className="pt-20 pb-10 px-4 md:px-8 max-w-7xl mx-auto">
        <Suspense fallback={<p role="status" className="py-12 text-center">Loading page...</p>}>
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/onboarding" element={<ProtectedRoute><OnboardingPage /></ProtectedRoute>} />
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/log" element={<ProtectedRoute><HealthLog /></ProtectedRoute>} />
            <Route path="/nutrition" element={<ProtectedRoute><NutritionPage /></ProtectedRoute>} />
            <Route path="/workouts" element={<ProtectedRoute><WorkoutsPage /></ProtectedRoute>} />
            <Route path="/mindfulness" element={<ProtectedRoute><MindfulnessPage /></ProtectedRoute>} />
            <Route path="/badges" element={<ProtectedRoute><BadgesPage /></ProtectedRoute>} />
            <Route path="/requests" element={<ProtectedRoute><RequestsPage /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
            <Route path="/admin" element={<ProtectedRoute roles={['admin']}><AdminPanel /></ProtectedRoute>} />
            <Route path="/analytics" element={<ProtectedRoute roles={['admin']}><AnalyticsPage /></ProtectedRoute>} />
            <Route path="/progress" element={<ProtectedRoute><ProgressPage /></ProtectedRoute>} />
            <Route path="/community" element={<ProtectedRoute><CommunityPage /></ProtectedRoute>} />
          </Routes>
        </AnimatePresence>
        </Suspense>
      </main>
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <AppContent />
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
