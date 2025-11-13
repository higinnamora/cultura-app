import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import * as api from '../services/api';
import { Link } from 'react-router-dom';

const DashboardPage = () => {
  const { user } = useAuth();
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);

  // 1. Nuevo estado para la búsqueda
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchReservations = async () => {
      try {
        setLoading(true);
        const data = await api.getReservations(user.id);
        setReservations(data);
      } catch (error) {
        console.error('Error al cargar reservas:', error);
      } finally {
        setLoading(false);
      }
    };
    if (user) {
      fetchReservations();
    }
  }, [user]);

  // 2. Lógica de filtrado (Busca por nombre del evento o ubicación)
  const filteredReservations = reservations.filter(
    (res) =>
      res.event.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      res.event.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      {/* Encabezado con Título y Buscador */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <h2 className="text-3xl font-bold text-gray-800">Mis Reservas</h2>

        {/* 3. Input de Búsqueda Estilizado */}
        <div className="relative w-full md:w-96">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg
              className="h-5 w-5 text-gray-400"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <input
            type="text"
            placeholder="Buscar por evento o lugar..."
            className="pl-10 pr-4 py-2 border border-gray-300 rounded-full w-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm transition"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {loading && (
        <div className="flex justify-center py-10">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
        </div>
      )}

      {!loading && reservations.length === 0 && (
        <div className="bg-white p-8 rounded-lg shadow-md text-center">
          <p className="text-gray-700 mb-4">No tienes reservas activas.</p>
          <Link
            to="/reserve"
            className="inline-block bg-blue-500 text-white py-2 px-6 rounded-full hover:bg-blue-600 transition shadow-md"
          >
            ¡Explorar Eventos!
          </Link>
        </div>
      )}

      {/* Manejo de "Sin Resultados" en la búsqueda */}
      {!loading &&
        reservations.length > 0 &&
        filteredReservations.length === 0 && (
          <div className="text-center py-10 text-gray-500">
            <p>
              No encontramos reservas que coincidan con "
              <strong>{searchTerm}</strong>".
            </p>
            <button
              onClick={() => setSearchTerm('')}
              className="text-blue-600 underline mt-2 hover:text-blue-800"
            >
              Limpiar búsqueda
            </button>
          </div>
        )}

      {/* Grid de tarjetas usando la lista FILTRADA */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredReservations.map((res) => (
          <div
            key={res.id}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-gray-100 group"
          >
            {/* Barra superior de color decorativa */}
            <div className="h-2 bg-gradient-to-r from-blue-400 to-blue-600 group-hover:h-3 transition-all duration-300"></div>

            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg font-bold text-gray-900 leading-tight">
                  {res.event.name}
                </h3>
                {/* Badge de estado pequeño */}
                <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-medium">
                  Confirmada
                </span>
              </div>

              <div className="space-y-2 text-sm text-gray-600 mb-6">
                <p className="flex items-center">
                  <span className="mr-2">📅</span>{' '}
                  {new Date(res.event.date).toLocaleDateString()}
                </p>
                <p className="flex items-center">
                  <span className="mr-2">📍</span> {res.event.location}
                </p>
                <p className="flex items-center">
                  <span className="mr-2">🎟️</span> {res.quantity}{' '}
                  {res.quantity === 1 ? 'entrada' : 'entradas'}
                </p>
              </div>

              <Link
                to={`/reservation/${res.id}`}
                className="block w-full text-center bg-gray-50 text-blue-600 font-semibold py-2 rounded-lg border border-gray-200 hover:bg-blue-50 hover:border-blue-200 transition"
              >
                Ver Ticket
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DashboardPage;
