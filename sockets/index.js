const { Server } = require('socket.io');
const jwt = require('jsonwebtoken');

let currentIndex = 0;

function initSockets(server) {
  const io = new Server(server, { cors: { origin: '*' } });

  // middleware de autenticação WS
  io.use((socket, next) => {
    const token = socket.handshake.auth?.token;
    if (!token) return next(new Error('Autenticação necessária'));
    try {
      const decoded = jwt.verify(token, 'mysecretkey');
      socket.user = decoded;
      next();
    } catch {
      next(new Error('Token inválido ou expirado'));
    }
  });

  io.on('connection', (socket) => {
    console.log('Cliente conectado:', socket.id);

    // envia estado atual para novo cliente
    socket.emit('sync', { index: currentIndex });

    // navegação sincronizada
    socket.on('next', () => {
      currentIndex++;
      io.emit('sync', { index: currentIndex });
    });

    socket.on('previous', () => {
      if (currentIndex > 0) currentIndex--;
      io.emit('sync', { index: currentIndex });
    });

    socket.on('disconnect', () => {
      console.log('Cliente desconectado:', socket.id);
    });
  });

  return io;
}

module.exports = { initSockets };