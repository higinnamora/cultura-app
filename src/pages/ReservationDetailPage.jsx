import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import * as api from '../services/api';
import ConfirmationModal from '../components/ConfirmationModal';
import html2canvas from 'html2canvas'; // Librería para captura
import jsPDF from 'jspdf'; // Librería para PDF

const ReservationDetailPage = () => {
  const { id } = useParams();
  const [reservation, setReservation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isDownloading, setIsDownloading] = useState(false); // Estado para el botón de carga
  const navigate = useNavigate();

  // Referencia al elemento que queremos convertir en PDF
  const ticketRef = useRef();

  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    api
      .getReservationDetail(parseInt(id))
      .then(setReservation)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  const handleCancelClick = () => setIsModalOpen(true);

  const confirmCancellation = async () => {
    try {
      await api.cancelReservation(reservation.id);
      setIsModalOpen(false);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
      setIsModalOpen(false);
    }
  };

  // --- FUNCIÓN GENERAR PDF ---
  const handleDownloadPDF = async () => {
    const element = ticketRef.current;
    if (!element) return;

    setIsDownloading(true);
    try {
      // 1. Capturamos el elemento como imagen de alta calidad
      const canvas = await html2canvas(element, {
        scale: 2, // Mejora la resolución
        useCORS: true, // Permite imágenes externas si las hubiera
        backgroundColor: '#ffffff',
      });

      // 2. Configuramos el PDF
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      // 3. Añadimos la imagen al PDF
      pdf.addImage(imgData, 'PNG', 0, 20, pdfWidth, pdfHeight); // 20mm de margen superior
      pdf.save(`Ticket-CulturaApp-${reservation.id}.pdf`);
    } catch (error) {
      console.error('Error al generar PDF:', error);
      alert('Hubo un error al generar el ticket.');
    } finally {
      setIsDownloading(false);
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
      <ConfirmationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={confirmCancellation}
        title="¿Cancelar Reserva?"
        message={`Estás a punto de cancelar tu reserva para "${reservation.event.name}".`}
      />

      <div className="mb-6">
        <Link
          to="/dashboard"
          className="text-blue-600 hover:text-blue-800 flex items-center transition"
        >
          <span className="mr-2">←</span> Volver a mis reservas
        </Link>
      </div>

      {/* --- TICKET CONTAINER --- 
          Asignamos la 'ref' aquí para capturar todo este bloque */}
      <div
        ref={ticketRef}
        className="bg-white rounded-xl shadow-2xl overflow-hidden border border-gray-200 relative"
      >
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

            {/* --- BOTONES ---
                El atributo 'data-html2canvas-ignore' hace que estos botones NO salgan en el PDF */}
            <div className="flex space-x-4" data-html2canvas-ignore="true">
              <button
                onClick={handleDownloadPDF}
                disabled={isDownloading}
                className="px-6 py-2 bg-blue-50 text-blue-700 border border-blue-200 rounded-lg hover:bg-blue-100 transition font-medium flex items-center"
              >
                {isDownloading ? (
                  <>
                    <span className="animate-spin h-4 w-4 border-2 border-blue-600 border-t-transparent rounded-full mr-2"></span>
                    Generando...
                  </>
                ) : (
                  <>
                    <span className="mr-2">⬇️</span> Descargar PDF
                  </>
                )}
              </button>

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
