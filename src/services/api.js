// Simula una base de datos de eventos y usuarios
const initialEvents = [
  {
    id: 1,
    name: 'Concierto Filarmónica',
    date: '2025-12-01T19:00:00',
    location: 'Teatro Mayor',
    availableTickets: 50,
  },
  {
    id: 2,
    name: 'Exposición de Arte Moderno',
    date: '2025-12-05T10:00:00',
    location: 'MAMBO',
    availableTickets: 100,
  },
  {
    id: 3,
    name: "Obra de Teatro 'La Odisea'",
    date: '2025-12-10T20:00:00',
    location: 'Teatro Colón',
    availableTickets: 30,
  },
];

const initialUsers = [
  { id: 1, username: 'ciudadano', password: '123', name: 'Ana García' },
];

// Inicializar localStorage si está vacío
if (!localStorage.getItem('events')) {
  localStorage.setItem('events', JSON.stringify(initialEvents));
}
if (!localStorage.getItem('users')) {
  localStorage.setItem('users', JSON.stringify(initialUsers));
}
if (!localStorage.getItem('reservations')) {
  localStorage.setItem('reservations', JSON.stringify([]));
}

// Función auxiliar para simular la demora de la red
const simulateNetwork = (callback, delay = 500) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        const result = callback();
        resolve(result);
      } catch (error) {
        reject(error);
      }
    }, delay);
  });
};

// --- Funciones de la API requeridas ---

/**
 * [cite: 40] Simula la autenticación de un usuario.
 */
export const login = (username, password) =>
  simulateNetwork(() => {
    const users = JSON.parse(localStorage.getItem('users'));
    const user = users.find(
      (u) => u.username === username && u.password === password
    );
    if (user) {
      // No guardar la contraseña en la sesión
      const { password, ...userSession } = user;
      return userSession;
    } else {
      throw new Error('Usuario o contraseña incorrectos');
    }
  });

/**
 * [cite: 41] Obtiene todas las reservas de un usuario específico.
 */
export const getReservations = (userId) =>
  simulateNetwork(() => {
    const allReservations =
      JSON.parse(localStorage.getItem('reservations')) || [];
    const events = JSON.parse(localStorage.getItem('events')) || [];

    const userReservations = allReservations.filter((r) => r.userId === userId);

    // Enriquecer la reserva con la información del evento
    return userReservations.map((res) => {
      const eventInfo = events.find((e) => e.id === res.eventId);
      return {
        ...res,
        event: eventInfo || { name: 'Evento no encontrado' }, // Manejo por si el evento fue borrado
      };
    });
  });

/**
 * [cite: 42] Registra una nueva reserva.
 */
export const createReservation = (userId, eventId, quantity) =>
  simulateNetwork(() => {
    const allReservations =
      JSON.parse(localStorage.getItem('reservations')) || [];
    const events = JSON.parse(localStorage.getItem('events')) || [];

    const event = events.find((e) => e.id === eventId);
    if (!event) throw new Error('Evento no encontrado');
    if (event.availableTickets < quantity)
      throw new Error('No hay suficientes entradas disponibles');

    // Actualizar tickets del evento
    event.availableTickets -= quantity;
    localStorage.setItem('events', JSON.stringify(events));

    // Crear nueva reserva
    const newReservation = {
      id: Date.now(), // ID único
      userId,
      eventId,
      quantity,
      status: 'confirmada',
      createdAt: new Date().toISOString(),
    };

    allReservations.push(newReservation);
    localStorage.setItem('reservations', JSON.stringify(allReservations));

    return { ...newReservation, event: event };
  });

/**
 * [cite: 43] Cancela una reserva existente.
 */
export const cancelReservation = (reservationId) =>
  simulateNetwork(() => {
    let allReservations =
      JSON.parse(localStorage.getItem('reservations')) || [];
    const events = JSON.parse(localStorage.getItem('events')) || [];

    const reservationIndex = allReservations.findIndex(
      (r) => r.id === reservationId
    );
    if (reservationIndex === -1) throw new Error('Reserva no encontrada');

    const reservation = allReservations[reservationIndex];

    // Devolver tickets al evento
    const event = events.find((e) => e.id === reservation.eventId);
    if (event) {
      event.availableTickets += reservation.quantity;
      localStorage.setItem('events', JSON.stringify(events));
    }

    // Eliminar la reserva
    allReservations.splice(reservationIndex, 1);
    localStorage.setItem('reservations', JSON.stringify(allReservations));

    return { message: 'Reserva cancelada exitosamente' };
  });

/**
 * [cite: 44] Convierte un archivo a formato Base64.
 */
export const fileToDataUrl = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });
};

// --- Funciones extra (útiles para la app) ---

/**
 * Obtiene la lista de todos los eventos disponibles.
 */
export const getAvailableEvents = () =>
  simulateNetwork(() => {
    return JSON.parse(localStorage.getItem('events')) || [];
  });

/**
 * Obtiene el detalle de una reserva específica.
 */
export const getReservationDetail = (reservationId) =>
  simulateNetwork(() => {
    const allReservations =
      JSON.parse(localStorage.getItem('reservations')) || [];
    const events = JSON.parse(localStorage.getItem('events')) || [];

    const reservation = allReservations.find((r) => r.id === reservationId);
    if (!reservation) throw new Error('Reserva no encontrada');

    const eventInfo = events.find((e) => e.id === reservation.eventId);
    return {
      ...reservation,
      event: eventInfo || { name: 'Evento no encontrado' },
    };
  });
