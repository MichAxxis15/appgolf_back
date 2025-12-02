const socketio = require('socket.io');

function setupSocket(server) {
  const io = socketio(server, {
    cors: {
      origin: '*', // Dominios
      methods: ['GET', 'POST'],
    },
  });

  io.on('connection', (socket) => {
    console.log('Client connected:', socket.id);

    socket.on('locationUpdate', (data) => {
      io.emit('locationBroadcast', data);
    });

    socket.on('disconnect', () => {
      console.log('Client disconnected:', socket.id);
    });
  });

  return io;
}

module.exports = setupSocket;
