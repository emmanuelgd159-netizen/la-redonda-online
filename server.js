const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const crypto = require('crypto');

const app = express();

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

const rooms = new Map();

app.get('/', (_req, res) => {
  res.json({
    name: 'La Redonda Online',
    version: '4.0.0',
    status: 'ok'
  });
});

app.get('/health', (_req, res) => {
  res.json({
    ok: true,
    rooms: rooms.size,
    uptime: Math.round(process.uptime())
  });
});

function makeCode() {
  let code;

  do {
    code = crypto.randomBytes(3).toString('hex').toUpperCase();
  } while (rooms.has(code));

  return code;
}

function publicRoom(room) {
  return {
    code: room.code,
    name: room.name,
    players: [...room.players.values()].map(player => ({
      id: player.id,
      name: player.name,
      team: player.team,
      ready: player.ready
    })),
    createdAt: room.createdAt
  };
}

function publicRooms() {
  return [...rooms.values()].map(publicRoom);
}

function broadcastRooms() {
  io.emit('rooms:list', publicRooms());
}

function sendRoom(room) {
  io.to(room.code).emit('room:update', publicRoom(room));
}

function leaveRoom(socket) {
  const code = socket.data.roomCode;

  if (!code) return;

  const room = rooms.get(code);

  socket.leave(code);
  socket.data.roomCode = null;

  if (!room) return;

  room.players.delete(socket.id);

  if (!room.players.size) {
    rooms.delete(code);
  } else {
    sendRoom(room);
  }

  broadcastRooms();
}

io.on('connection', socket => {
  socket.emit('server:ready', {
    version: '4.0.0'
  });

socket.emit('rooms:list', publicRooms());

socket.on('rooms:request', () => {
  socket.emit('rooms:list', publicRooms());
});

socket.on('room:create', (payload = {}, ack = () => {}) => {
  leaveRoom(socket);

  const code = makeCode();

  const room = {
    code,
    name: String(payload.name || 'Sala de potrero').trim().slice(0, 32),
    createdAt: Date.now(),
    players: new Map()
  };

  rooms.set(code, room);

  const player = {
    id: socket.id,
    name: String(payload.playerName || 'Jugador').trim().slice(0, 18),
    team: 'A',
    ready: false
  };

  room.players.set(socket.id, player);

  socket.join(code);
  socket.data.roomCode = code;

  ack({
    ok: true,
    room: publicRoom(room)
  });

  sendRoom(room);
  broadcastRooms();
});
  socket.on('room:create', (payload = {}, ack = () => {}) => {
    leaveRoom(socket);

    const code = makeCode();

    const room = {
      code,
      name: String(payload.name || 'Sala de potrero').trim().slice(0, 32),
      createdAt: Date.now(),
      players: new Map()
    };

    rooms.set(code, room);

    const player = {
      id: socket.id,
      name: String(payload.playerName || 'Jugador').trim().slice(0, 18),
      team: 'A',
      ready: false
    };

    room.players.set(socket.id, player);

    socket.join(code);
    socket.data.roomCode = code;

    ack({
      ok: true,
      room: publicRoom(room)
    });

    sendRoom(room);
    broadcastRooms();
  });

  socket.on('room:join', (payload = {}, ack = () => {}) => {
    const code = String(payload.code || '').trim().toUpperCase();
    const room = rooms.get(code);

    if (!room) {
      return ack({
        ok: false,
        error: 'No existe una sala con ese código.'
      });
    }

    if (room.players.size >= 10) {
      return ack({
        ok: false,
        error: 'La sala está completa (máximo 10 jugadores).'
      });
    }

    leaveRoom(socket);

    const player = {
      id: socket.id,
      name: String(payload.playerName || 'Jugador').trim().slice(0, 18),
      team: 'B',
      ready: false
    };

    room.players.set(socket.id, player);

    socket.join(code);
    socket.data.roomCode = code;

    ack({
      ok: true,
      room: publicRoom(room)
    });

    sendRoom(room);
    broadcastRooms();

    socket.to(code).emit(
      'room:notice',
      `${player.name} se unió a la sala.`
    );
  });

  socket.on('player:update', (payload = {}) => {
    const room = rooms.get(socket.data.roomCode);

    if (!room) return;

    const player = room.players.get(socket.id);

    if (!player) return;

    if (payload.name) {
      player.name = String(payload.name).trim().slice(0, 18);
    }

    if (payload.team === 'A' || payload.team === 'B') {
      player.team = payload.team;
    }

    if (typeof payload.ready === 'boolean') {
      player.ready = payload.ready;
    }

    sendRoom(room);
    broadcastRooms();
  });

  socket.on('room:chat', (payload = {}) => {
    const room = rooms.get(socket.data.roomCode);

    if (!room) return;

    const player = room.players.get(socket.id);

    if (!player) return;

    const message = String(payload.message || '').trim().slice(0, 240);

    if (!message) return;

    io.to(room.code).emit('room:chat', {
      playerName: player.name,
      message,
      at: Date.now()
    });
  });
socket.on('room:leave', () => {
  leaveRoom(socket);
});
  socket.on('disconnect', () => {
    leaveRoom(socket);
  });
});

const port = process.env.PORT || 3000;

server.listen(port, '0.0.0.0', () => {
  console.log(`La Redonda Online escuchando en ${port}`);
});
