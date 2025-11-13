import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx'; // Corregido: Se añadió la extensión .jsx

// --- Iconos para la sección de características ---
const TicketIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-10 w-10 text-blue-600"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z"
    />
  </svg>
);

const CalendarIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-10 w-10 text-green-600"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
    />
  </svg>
);

const CheckCircleIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-10 w-10 text-purple-600"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
);

const LandingPage = () => {
  // 1. Guardia: Si el usuario ya está autenticado, lo enviamos a su panel
  const { isAuthenticated } = useAuth();
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  // 2. Renderizado de la Landing Page
  return (
    <div className="bg-white text-gray-800 font-sans">
      {/* --- Header --- */}
      <header className="absolute top-0 left-0 w-full z-30">
        <nav className="container mx-auto px-6 py-6 flex justify-between items-center">
          <div className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500">
            CulturaApp
          </div>
          <Link
            to="/login"
            className="px-6 py-2 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transition duration-300 transform hover:scale-105 shadow-lg"
          >
            Iniciar Sesión
          </Link>
        </nav>
      </header>

      {/* --- Hero Section --- */}
      <section className="relative pt-32 pb-24 md:pt-48 md:pb-32 flex items-center justify-center">
        {/* Fondo con gradiente */}
        <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem_4rem]">
          <div className="absolute bottom-0 left-0 right-0 top-0 bg-[radial-gradient(circle_500px_at_50%_200px,#dbeafe,transparent)]"></div>
        </div>

        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
            Tu acceso directo a la cultura.
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10">
            Descubre, reserva y gestiona tus entradas para los mejores eventos
            culturales de la ciudad. Todo en un solo lugar.
          </p>
          <Link
            to="/login"
            className="px-10 py-4 bg-blue-600 text-white rounded-full font-bold text-lg hover:bg-blue-700 transition duration-300 transform hover:scale-105 shadow-xl"
          >
            Comienza Ahora
          </Link>
        </div>
      </section>

      {/* --- Features Section --- */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              ¿Qué puedes hacer en CulturaApp?
            </h2>
            <p className="text-lg text-gray-600 max-w-xl mx-auto">
              Una plataforma diseñada para el ciudadano moderno.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {/* Feature 1 */}
            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 transform hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
              <div className="mb-4">
                <TicketIcon />
              </div>
              <h3 className="text-2xl font-bold mb-3">Reserva Fácil</h3>
              <p className="text-gray-600">
                Encuentra conciertos, exposiciones y talleres. Asegura tu lugar
                en segundos.
              </p>
            </div>
            {/* Feature 2 */}
            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 transform hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
              <div className="mb-4">
                <CalendarIcon />
              </div>
              <h3 className="text-2xl font-bold mb-3">Gestiona tu Agenda</h3>
              <p className="text-gray-600">
                Consulta todas tus reservas activas. Cancela o reagenda si tus
                planes cambian.
              </p>
            </div>
            {/* Feature 3 */}
            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 transform hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
              <div className="mb-4">
                <CheckCircleIcon />
              </div>
              <h3 className="text-2xl font-bold mb-3">Acceso Digital</h3>
              <p className="text-gray-600">
                Olvídate del papel. Tu entrada es digital y siempre está contigo
                en tu panel.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- CTA Section --- */}
      <section className="py-24 bg-gradient-to-r from-blue-700 to-blue-900 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">
            ¿Listo para vivir la cultura?
          </h2>
          <p className="text-xl text-blue-100 max-w-xl mx-auto mb-10">
            Crea tu cuenta o inicia sesión para empezar a explorar los eventos
            que te esperan.
          </p>
          <Link
            to="/login"
            className="px-10 py-4 bg-white text-blue-700 rounded-full font-bold text-lg hover:bg-gray-100 transition duration-300 transform hover:scale-105 shadow-xl"
          >
            Ir a mi Panel
          </Link>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="py-10 bg-gray-900 text-gray-400">
        <div className="container mx-auto px-6 text-center">
          <p>
            &copy; {new Date().getFullYear()} CulturaApp. Todos los derechos
            reservados.
          </p>
          <p className="text-sm mt-2">Un proyecto de demostración.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
