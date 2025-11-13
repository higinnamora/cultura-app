import React from 'react';
import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom'; // Importamos useLocation
import { useAuth } from '../context/AuthContext';

const Layout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation(); // Hook para saber la ruta actual

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Función auxiliar para estilos de enlace activo
  const getLinkClass = (path) => {
    const baseClass =
      'px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200';
    const activeClass = 'bg-blue-100 text-blue-700';
    const inactiveClass = 'text-gray-600 hover:bg-gray-100 hover:text-gray-900';

    return location.pathname === path
      ? `${baseClass} ${activeClass}`
      : `${baseClass} ${inactiveClass}`;
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Barra de Navegación Sticky (siempre visible al hacer scroll) */}
      <nav className="bg-white shadow sticky top-0 z-40 border-b border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            {/* Logo y enlaces principales */}
            <div className="flex items-center">
              <Link to="/dashboard" className="flex-shrink-0 flex items-center">
                <span className="text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500">
                  CulturaApp
                </span>
              </Link>

              {/* Enlaces de navegación (Desktop) */}
              <div className="hidden md:ml-8 md:flex md:space-x-4">
                <Link to="/dashboard" className={getLinkClass('/dashboard')}>
                  Mis Reservas
                </Link>
                <Link to="/reserve" className={getLinkClass('/reserve')}>
                  Nueva Reserva
                </Link>
              </div>
            </div>

            {/* Perfil y Logout */}
            <div className="flex items-center space-x-4">
              <div className="hidden md:flex flex-col items-end mr-2">
                <span className="text-sm font-semibold text-gray-800">
                  {user?.name}
                </span>
                <span className="text-xs text-gray-500">Usuario</span>
              </div>

              <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold">
                {user?.name?.charAt(0) || 'U'}
              </div>

              <button
                onClick={handleLogout}
                className="text-gray-500 hover:text-red-600 transition p-2 rounded-full hover:bg-red-50"
                title="Cerrar Sesión"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Contenido principal con padding superior ajustado */}
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
