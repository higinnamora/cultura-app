import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import * as api from '../services/api';
import ConfirmationModal from '../components/ConfirmationModal'; // <--- 1. Importamos el Modal

const ReservationDetailPage = () => {
  const { id } = useParams();
  const [reservation, setReservation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // 2. Nuevo estado para controlar si el modal está abierto o cerrado
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    api
      .getReservationDetail(parseInt(id))
      .then(setReservation)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  // 3. Función que solo abre el modal (ya no cancela directamente)
  const handleCancelClick = () => {
    setIsModalOpen(true);
  };

  // 4. Función que ejecuta la cancelación REAL (se pasa al botón "Sí" del modal)
  const confirmCancellation = async () => {
    try {
      await api.cancelReservation(reservation.id);
      setIsModalOpen(false); // Cerramos el modal
      navigate('/dashboard'); // Redirigimos
    } catch (err) {
      setError(err.message);
      setIsModalOpen(false);
    }
  };

  if (loading)
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );

  if (error)
    return (
      <div className="text-center p-8 bg-red-50 text-red-600 rounded-lg border border-red-200">
        <p>{error}</p>
        <Link to="/dashboard" className="text-blue-600 underline mt-2 block">
          Volver al inicio
        </Link>
      </div>
    );

  if (!reservation)
    return <p className="text-center p-8">Reserva no encontrada.</p>;

  return (
    <div className="max-w-3xl mx-auto relative">
      {' '}
      {/* relative para contexto de z-index si fuera necesario */}
      {/* --- AQUÍ INSERTAMOS EL MODAL --- */}
      <ConfirmationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)} // Botón Cancelar o click afuera
        onConfirm={confirmCancellation} // Botón Sí
        title="¿Cancelar Reserva?"
        message={`Estás a punto de cancelar tu reserva para "${reservation.event.name}". Esta acción liberará tus entradas y no se puede deshacer.`}
      />
      {/* Botón de regreso */}
      <div className="mb-6">
        <Link
          to="/dashboard"
          className="text-blue-600 hover:text-blue-800 flex items-center transition"
        >
          <span className="mr-2">←</span> Volver a mis reservas
        </Link>
      </div>
      {/* Contenedor estilo "Ticket" */}
      <div className="bg-white rounded-xl shadow-2xl overflow-hidden border border-gray-200 relative">
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-6 text-white flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold">{reservation.event.name}</h1>
            <p className="opacity-90 text-sm mt-1">
              ID de Reserva: #{reservation.id}
            </p>
          </div>
          <span
            className={`px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
              reservation.status === 'confirmada'
                ? 'bg-green-400 text-green-900'
                : 'bg-red-400 text-red-900'
            }`}
          >
            {reservation.status}
          </span>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold">
                  Fecha y Hora
                </p>
                <p className="text-lg font-medium text-gray-800 flex items-center">
                  <span className="mr-2">📅</span>
                  {new Date(reservation.event.date).toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold">
                  Ubicación
                </p>
                <p className="text-lg font-medium text-gray-800 flex items-center">
                  <span className="mr-2">📍</span>
                  {reservation.event.location}
                </p>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold">
                  Asistentes
                </p>
                <p className="text-lg font-medium text-gray-800 flex items-center">
                  <span className="mr-2">👥</span>
                  {reservation.quantity} Personas
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold">
                  Titular
                </p>
                <p className="text-lg font-medium text-gray-800">Ana García</p>
              </div>
            </div>
          </div>

          <div className="my-8 border-t-2 border-dashed border-gray-200 relative">
            <div className="absolute -left-10 -top-3 w-6 h-6 bg-gray-100 rounded-full"></div>
            <div className="absolute -right-10 -top-3 w-6 h-6 bg-gray-100 rounded-full"></div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="bg-gray-100 p-4 rounded mb-4 md:mb-0">
              <p className="text-center text-xs text-gray-500 mb-1">
                Escanear en la entrada
              </p>
              <div className="w-24 h-24 bg-white border border-gray-300 flex items-center justify-center">
                <span className="text-3xl">🏁</span>
              </div>
            </div>

            <div className="flex space-x-4">
              <button
                className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition font-medium"
                disabled
                title="Próximamente"
              >
                Descargar PDF
              </button>

              {/* 5. Actualizamos el onClick para usar handleCancelClick */}
              <button
                onClick={handleCancelClick}
                className="px-6 py-2 bg-red-50 text-red-600 border border-red-200 rounded-lg hover:bg-red-100 transition font-medium"
              >
                Cancelar Reserva
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReservationDetailPage;
