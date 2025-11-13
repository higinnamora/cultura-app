import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import * as api from '../services/api';
import { Link, useNavigate } from 'react-router-dom';

const DashboardPage = () => {
  const { user, logout } = useAuth();
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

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

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="container mx-auto p-8">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Hola, {user?.name}</h1>
        <div>
          <Link
            to="/reserve"
            className="bg-green-500 text-white py-2 px-4 rounded mr-4 hover:bg-green-600"
          >
            Nueva Reserva
          </Link>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white py-2 px-4 rounded hover:bg-red-600"
          >
            Cerrar Sesión
          </button>
        </div>
      </header>

      <h2 className="text-2xl font-semibold mb-4">Mis Próximas Reservas</h2>
      {loading && <p>Cargando reservas...</p>}
      {!loading && reservations.length === 0 && (
        <p>No tienes reservas activas.</p>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reservations.map((res) => (
          <div key={res.id} className="bg-white p-6 rounded shadow-lg">
            <h3 className="text-xl font-bold mb-2">{res.event.name}</h3>
            <p>
              <strong>Fecha:</strong>{' '}
              {new Date(res.event.date).toLocaleString()}
            </p>
            <p>
              <strong>Lugar:</strong> {res.event.location}
            </p>
            <p>
              <strong>Entradas:</strong> {res.quantity}
            </p>
            <Link
              to={`/reservation/${res.id}`}
              className="text-blue-600 hover:underline mt-4 inline-block"
            >
              Ver Detalle / Modificar
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DashboardPage;
