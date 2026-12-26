import { Server, Socket } from "socket.io";
import socketioJwt from "socketio-jwt";
import { authToken } from "./envConfig";
import { SocketEmissions } from "./shared/SocketEmissions";
import { SocketListening } from "./shared/SocketListening";

/** Sockets initialization */
export const initSockets = (io: Server): Server => {
  io.use(
    socketioJwt.authorize({
      secret: authToken.token,
      handshake: true,
      auth_header_required: true,
    })
  );

  return io.on("connection", async (socket: Socket) => {
    console.log('¡Alguien se conectó! ID:', socket.id);

  socket.on('mensaje-desde-cliente', (data) => {
    console.log('Recibido:', data);
    // Reenviar a todos los conectados
    io.emit('mensaje-desde-servidor', `El servidor dice: Recibí tu "${data}"`);
  });
    await SocketListening(socket);
    SocketEmissions(socket)
    socket.on("disconnect", () => {
      socket.disconnect();
    });
  });
};
