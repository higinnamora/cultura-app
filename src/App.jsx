import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Layout from './components/Layout.jsx';

// Importar páginas
import LandingPage from './pages/LandingPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import NewReservePage from './pages/NewReservePage.jsx';
import ReservationDetailPage from './pages/ReservationDetailPage.jsx';

function App() {
  return (
    <Routes>
      {/* --- Rutas Públicas --- */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />

      {/* --- Rutas Protegidas (Panel de Usuario) --- */}
      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/reserve" element={<NewReservePage />} />
          <Route path="/reservation/:id" element={<ReservationDetailPage />} />
        </Route>
      </Route>

      {/* Ruta "catch-all" para 404: redirige a la landing page si la ruta no existe */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
