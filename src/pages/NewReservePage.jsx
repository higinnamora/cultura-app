import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom'; // ¡Importante: Link importado para evitar errores!
import { useAuth } from '../context/AuthContext';
import * as api from '../services/api';

const NewReservePage = () => {
  const [events, setEvents] = useState([]);
  const [selectedEventId, setSelectedEventId] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(true);

  const { user } = useAuth();
  const navigate = useNavigate();

  // Cargar eventos al iniciar
  useEffect(() => {
    api
      .getAvailableEvents()
      .then((data) => {
        setEvents(data);
        setLoading(false);
      })
      .catch((err) => console.error(err));
  }, []);

  // Encontrar el objeto del evento completo basado en la selección
  const selectedEventInfo = events.find(
    (e) => e.id === parseInt(selectedEventId)
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!selectedEventId) {
      setError('Por favor selecciona un evento.');
      return;
    }

    try {
      await api.createReservation(
        user.id,
        parseInt(selectedEventId),
        parseInt(quantity)
      );
      setSuccess('¡Reserva creada con éxito!');
      // Pequeña pausa para que el usuario lea el mensaje de éxito antes de redirigir
      setTimeout(() => navigate('/dashboard'), 1500);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Cabecera de la sección */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Nueva Reserva</h1>
        <p className="text-gray-600">
          Completa el formulario para asistir a tus eventos favoritos.
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="p-8">
          {/* Mensajes de Alerta */}
          {error && (
            <div className="mb-6 bg-red-50 border-l-4 border-red-500 p-4 text-red-700">
              <p className="font-bold">Error</p>
              <p>{error}</p>
            </div>
          )}
          {success && (
            <div className="mb-6 bg-green-50 border-l-4 border-green-500 p-4 text-green-700">
              <p className="font-bold">¡Excelente!</p>
              <p>{success}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Selección de Evento */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Selecciona el Evento
              </label>
              <select
                value={selectedEventId}
                onChange={(e) => setSelectedEventId(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white transition shadow-sm"
                disabled={loading}
              >
                <option value="">-- Elige una opción --</option>
                {events.map((event) => (
                  <option
                    key={event.id}
                    value={event.id}
                    disabled={event.availableTickets === 0}
                  >
                    {event.name} ({event.availableTickets} entradas disp.)
                  </option>
                ))}
              </select>
            </div>

            {/* Tarjeta de Resumen del Evento (Aparece solo si seleccionas uno) */}
            {selectedEventInfo && (
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                <h4 className="font-semibold text-blue-800 mb-2">
                  Detalles del Evento:
                </h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>
                    📅 <strong>Fecha:</strong>{' '}
                    {new Date(selectedEventInfo.date).toLocaleString()}
                  </li>
                  <li>
                    📍 <strong>Lugar:</strong> {selectedEventInfo.location}
                  </li>
                </ul>
              </div>
            )}

            {/* Cantidad de Entradas */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Cantidad de Entradas
              </label>
              <div className="flex items-center">
                <input
                  type="number"
                  min="1"
                  max={
                    selectedEventInfo ? selectedEventInfo.availableTickets : 10
                  }
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="w-full md:w-1/3 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
                />
                <span className="ml-4 text-gray-500 text-sm">
                  {selectedEventInfo
                    ? `Máximo ${selectedEventInfo.availableTickets} disponibles`
                    : 'Selecciona un evento primero'}
                </span>
              </div>
            </div>

            {/* Botones de Acción */}
            <div className="pt-4 flex items-center justify-end space-x-4">
              <Link
                to="/dashboard"
                className="text-gray-600 hover:text-gray-800 font-medium px-4 py-2 transition"
              >
                Cancelar
              </Link>
              <button
                type="submit"
                className="bg-blue-600 text-white py-3 px-8 rounded-lg font-semibold hover:bg-blue-700 transition shadow-md transform active:scale-95"
              >
                Confirmar Reserva
              </button>
            </div>
          </form>
        </div>

        {/* Barra decorativa inferior */}
        <div className="h-2 bg-blue-600"></div>
      </div>
    </div>
  );
};

export default NewReservePage;
