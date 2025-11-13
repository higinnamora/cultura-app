// (Este es un esqueleto básico, puedes expandirlo)
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import * as api from '../services/api';
import { useNavigate, Link } from 'react-router-dom';

const NewReservePage = () => {
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    api.getAvailableEvents().then(setEvents);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (!selectedEvent) {
      setError('Por favor selecciona un evento.');
      return;
    }

    try {
      await api.createReservation(
        user.id,
        parseInt(selectedEvent),
        parseInt(quantity)
      );
      setSuccess('¡Reserva creada con éxito! Serás redirigido al dashboard.');
      setTimeout(() => navigate('/dashboard'), 2000);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="container mx-auto p-8 max-w-lg">
      <h1 className="text-3xl font-bold mb-6">Registrar Nueva Reserva</h1>
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded shadow-md">
        {error && <p className="text-red-500 mb-4">{error}</p>}
        {success && <p className="text-green-500 mb-4">{success}</p>}

        <div className="mb-4">
          <label className="block mb-2">Evento Cultural</label>
          <select
            value={selectedEvent}
            onChange={(e) => setSelectedEvent(e.target.value)}
            className="w-full p-2 border rounded"
          >
            <option value="">Selecciona un evento</option>
            {events.map((event) => (
              <option key={event.id} value={event.id}>
                {event.name} ({event.availableTickets} disponibles)
              </option>
            ))}
          </select>
        </div>

        <div className="mb-6">
          <label className="block mb-2">Cantidad de Entradas</label>
          <input
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className="w-full p-2 border rounded"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
        >
          Confirmar Reserva
        </button>
        <Link
          to="/dashboard"
          className="block text-center mt-4 text-gray-600 hover:underline"
        >
          Cancelar
        </Link>
      </form>
    </div>
  );
};

export default NewReservePage;
