const { createServer } = require('http');
const next = require('next');
const { Server } = require('socket.io');

const dev = process.env.NODE_ENV !== 'production';
const hostname = process.env.HOSTNAME || '0.0.0.0';
const port = Number(process.env.PORT || 3000);
const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const httpServer = createServer(handle);
  const io = new Server(httpServer, {
    path: '/api/socket',
    cors: { origin: process.env.NEXTAUTH_URL || 'http://localhost:3000', methods: ['GET', 'POST'] }
  });

  io.on('connection', (socket) => {
    socket.on('join:user', (userId) => userId && socket.join(`user:${userId}`));
    socket.on('join:volunteers', () => socket.join('volunteers'));
    socket.on('join:alert', (alertId) => alertId && socket.join(`alert:${alertId}`));

    socket.on('alert:new', (payload) => {
      socket.to('volunteers').emit('alert:new', payload);
      socket.broadcast.to('volunteers').emit('alert:new', payload);
    });

    socket.on('alert:accepted', ({ alertId, userId, responder }) => {
      io.to(`user:${userId}`).emit('alert:accepted', { alertId, responder });
      io.to(`alert:${alertId}`).emit('alert:accepted', { alertId, responder });
    });

    socket.on('location:update', ({ alertId, userId, coords }) => {
      io.to(`alert:${alertId}`).emit('location:update', { alertId, userId, coords, at: new Date().toISOString() });
    });

    socket.on('alert:resolved', ({ alertId, userId }) => {
      io.to(`alert:${alertId}`).emit('alert:resolved', { alertId });
      if (userId) io.to(`user:${userId}`).emit('alert:resolved', { alertId });
      io.to('volunteers').emit('alert:resolved', { alertId });
    });
  });

  httpServer.listen(port, hostname, () => {
    console.log(`bSafe ready on http://${hostname}:${port}`);
  });
});
