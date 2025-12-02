const socketio = require('socket.io');
const { Location, User } = require('../models');
const geoUtils = require('../utils/geoUtils');

function setupSocket(server) {
  const io = socketio(server, {
    cors: {
      origin: '*', // Dominios permitidos
      methods: ['GET', 'POST', 'PUT', 'PATH'],
    },
  });

  io.on('connection', (socket) => {
    console.log(`Client connected: ${socket.id}`);

    // Evento para recibir actualización de ubicación
    socket.on('locationUpdate', async (data) => {
      try {
        const { userId, lat, lng } = data;

        // 1. Determinar en qué hoyo está el jugador usando geoUtils
        const currentHoleId = await geoUtils.isPointInPolygon(
          lng,
          lat,
          'area',
          'holes'
        );

        // 2. Guardar la ubicación en BD
        await Location.create({
          userId,
          position: { type: 'Point', coordinates: [lng, lat] },
          currentHoleId,
          timestamp: new Date(),
        });

        // 3. Emitir actualización a todos los clientes conectados
        io.emit('locationBroadcast', {
          userId,
          lat,
          lng,
          currentHoleId,
          timestamp: new Date(),
        });
      } catch (error) {
        console.error('Error processing locationUpdate:', error);
      }
    });

    socket.on('disconnect', () => {
      console.log(`Client disconnected: ${socket.id}`);
    });
  });

  return io;
}

module.exports = setupSocket;
