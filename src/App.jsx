import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';

// Importar páginas
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import NewReservePage from './pages/NewReservePage';
import ReservationDetailPage from './pages/ReservationDetailPage';

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Routes>
        {/* Rutas Públicas */}
        <Route path="/login" element={<LoginPage />} />

        {/* Rutas Protegidas */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/reserve" element={<NewReservePage />} />
          <Route path="/reservation/:id" element={<ReservationDetailPage />} />
          {/* Ruta por defecto (si está logueado) */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
