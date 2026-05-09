'use client';

import { io } from 'socket.io-client';

let socket;

export function getSocket() {
  if (!socket) {
    socket = io(undefined, {
      path: '/api/socket',
      transports: ['websocket', 'polling'],
      autoConnect: true
    });
  }
  return socket;
}
