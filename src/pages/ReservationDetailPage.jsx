import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import * as api from '../services/api';

const ReservationDetailPage = () => {
  const { id } = useParams();
  const [reservation, setReservation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    api
      .getReservationDetail(parseInt(id))
      .then(setReservation)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  const handleCancel = async () => {
    if (window.confirm('¿Estás seguro de que deseas cancelar esta reserva?')) {
      try {
        await api.cancelReservation(reservation.id);
        alert('Reserva cancelada con éxito.');
        navigate('/dashboard');
      } catch (err) {
        setError(err.message);
      }
    }
  };

  if (loading) return <p className="text-center p-8">Cargando detalle...</p>;
  if (error) return <p className="text-center p-8 text-red-500">{error}</p>;
  if (!reservation)
    return <p className="text-center p-8">Reserva no encontrada.</p>;

  return (
    <div className="container mx-auto p-8 max-w-2xl">
      <Link
        to="/dashboard"
        className="text-blue-600 hover:underline mb-4 inline-block"
      >
        &larr; Volver al Dashboard
      </Link>
      <div className="bg-white p-8 rounded shadow-md">
        <h1 className="text-3xl font-bold mb-4">{reservation.event.name}</h1>
        <p className="text-lg mb-2">
          <strong>ID de Reserva:</strong> {reservation.id}
        </p>
        <p className="mb-2">
          <strong>Lugar:</strong> {reservation.event.location}
        </p>
        <p className="mb-2">
          <strong>Fecha del Evento:</strong>{' '}
          {new Date(reservation.event.date).toLocaleString()}
        </p>
        <p className="mb-2">
          <strong>Entradas Reservadas:</strong> {reservation.quantity}
        </p>
        <p className="mb-6">
          <strong>Estado:</strong>{' '}
          <span className="font-semibold capitalize">{reservation.status}</span>
        </p>

        <div className="flex space-x-4">
          <button
            onClick={handleCancel}
            className="bg-red-600 text-white py-2 px-6 rounded hover:bg-red-700"
          >
            Cancelar Reserva
          </button>
          {/* El PDF menciona "reagendar" [cite: 4], pero la API no [cite: 39-44]. 
              Se puede implementar como un "cancelar" + "crear nueva".
              Por ahora, lo dejamos como "Modificar" (que es cancelar).
          */}
          <button
            disabled
            className="bg-gray-400 text-white py-2 px-6 rounded cursor-not-allowed"
            title="Funcionalidad no implementada en API"
          >
            Reagendar (Modificar)
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReservationDetailPage;
