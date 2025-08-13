import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useLocation } from 'react-router-dom';

import SettingsOverlay from './components/SettingsOverlay';

import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Belumlogin from './pages/Belumlogin';
import Bermain from './pages/Bermain';
import Peringkat from './pages/Peringkat';
import Ingame from './pages/Ingame';
import Level1 from './pages/Level1';
import Level2 from './pages/Level2';
import Level3 from './pages/Level3';
import Level4 from './pages/Level4';
import Level5 from './pages/Level5';
import Level6 from './pages/Level6';
import Finish from './pages/Finish';
import NotFound from './pages/NotFound';
import HomeMusic from './components/HomeMusic';
import InGameMusic from './components/InGameMusic';
import LoadingScreen from './pages/LoadingScreen';

// Komponen proteksi: redirect ke Belumlogin jika belum login
const ProtectedRoute = ({ children }) => {
  const userEmail = localStorage.getItem('userEmail');
  return userEmail ? children : <Navigate to="/Belumlogin" />;
};

const AppRoutes = () => {
  const location = useLocation();
  const currentPath = location.pathname;
  const [showLoading, setShowLoading] = useState(false);

  useEffect(() => {
    const hasVisited = localStorage.getItem('hasVisited');
    if (!hasVisited && currentPath === '/') {
      setShowLoading(true);
    }
  }, []);

  if (showLoading) {
    return (
      <LoadingScreen
        onComplete={() => {
          setShowLoading(false);
          localStorage.setItem("hasVisited", "true");
        }}
      />
    );
  }

  const showInGameMusic = [
    "/Bermain", "/Peringkat", "/Ingame", "/Level1", "/Level2", 
    "/Level3", "/Level4", "/Level5", "/Level6", "/Finish"
  ].includes(currentPath);

  return (
    <>
      {location.pathname != '/' && <SettingsOverlay />}
      {!showInGameMusic && <HomeMusic />}
      {showInGameMusic && <InGameMusic />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Register" element={<Register />} />
        <Route path="/Belumlogin" element={<Belumlogin />} />
        <Route path="/Bermain" element={<ProtectedRoute><Bermain /></ProtectedRoute>} />
        <Route path="/Peringkat" element={<ProtectedRoute><Peringkat /></ProtectedRoute>} />
        <Route path="/Ingame" element={<ProtectedRoute><Ingame /></ProtectedRoute>} />
        <Route path="/Level1" element={<ProtectedRoute><Level1 /></ProtectedRoute>} />
        <Route path="/Level2" element={<ProtectedRoute><Level2 /></ProtectedRoute>} />
        <Route path="/Level3" element={<ProtectedRoute><Level3 /></ProtectedRoute>} />
        <Route path="/Level4" element={<ProtectedRoute><Level4 /></ProtectedRoute>} />
        <Route path="/Level5" element={<ProtectedRoute><Level5 /></ProtectedRoute>} />
        <Route path="/Level6" element={<ProtectedRoute><Level6 /></ProtectedRoute>} />
        <Route path="/Finish" element={<Finish />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
};

function App() {
  const [isPortrait, setIsPortrait] = useState(window.matchMedia('(orientation: portrait)').matches);
  useEffect(() => {
    const updateOrientation = () => {
      setIsPortrait(window.matchMedia('(orientation: portrait)').matches);
    };

    window.addEventListener('resize', updateOrientation);
    window.addEventListener('orientationchange', updateOrientation);

    return () => {
      window.removeEventListener('resize', updateOrientation);
      window.removeEventListener('orientationchange', updateOrientation);
    };
  }, []);

  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}

export default App;