// ========================================
// NOURIQ — App Router
// ========================================

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import { initializeSampleData } from './utils/sampleData';

import Landing from './pages/Landing';
import IntroExperience from './pages/IntroExperience';
import Login from './pages/Login';
import Profiles from './pages/Profiles';
import Onboarding from './pages/Onboarding';
import Dashboard, { DashboardLayout } from './pages/Dashboard';
import EatNow from './pages/EatNow';
import Chat from './pages/Chat';
import FoodSwap from './pages/FoodSwap';
import Streaks from './pages/Streaks';
import Badges from './pages/Badges';
import Insights from './pages/Insights';
import MyPlan from './pages/MyPlan';

function ProtectedRoute({ children }) {
  const isAuth = localStorage.getItem('nouriq_auth');
  if (!isAuth) return <Navigate to="/login" replace />;
  return children;
}

function ProfileRequired({ children }) {
  const isAuth = localStorage.getItem('nouriq_auth');
  const selected = localStorage.getItem('nouriq_selected');
  if (!isAuth) return <Navigate to="/login" replace />;
  if (!selected) return <Navigate to="/profiles" replace />;
  return children;
}

export default function App() {
  useEffect(() => {
    initializeSampleData();
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/" element={<IntroExperience />} />
        <Route path="/features" element={<Landing />} />
        <Route path="/login" element={<Login />} />

        {/* Auth Required */}
        <Route path="/profiles" element={
          <ProtectedRoute><Profiles /></ProtectedRoute>
        } />
        <Route path="/onboarding" element={
          <ProtectedRoute><Onboarding /></ProtectedRoute>
        } />

        {/* Dashboard Layout (Profile Required) */}
        <Route element={<ProfileRequired><DashboardLayout /></ProfileRequired>}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/eat-now" element={<EatNow />} />
          <Route path="/plan" element={<MyPlan />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/swap" element={<FoodSwap />} />
          <Route path="/streaks" element={<Streaks />} />
          <Route path="/badges" element={<Badges />} />
          <Route path="/insights" element={<Insights />} />
        </Route>

        {/* Catch all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
