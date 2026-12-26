import { createServer } from "http";
import { Server } from "socket.io";
import { app } from "./app";
import { configSever } from "./envConfig";
import "./initFiles";
import { initSockets } from "./initSockets";

const server = createServer(app);
server.keepAliveTimeout = 30 * 1000;
server.headersTimeout = 35 * 1000;

const io = new Server(server, {
  cors: {
    // origin: "*", 
    origin: "http://localhost:5173",
  }
});

io.on('connection', (socket) => {
  console.log('¡Alguien se conectó! ID:', socket.id);

  socket.on('mensaje-desde-cliente', (data) => {
    console.log('Recibido:', data);
    // Reenviar a todos los conectados
    io.emit('mensaje-desde-servidor', `El servidor dice: Recibí tu "${data}"`);
  });
});
//initSockets(io);

try {
  server.listen(configSever.port || 3000, () => {
    console.log("Server on port: 🚀", configSever.port )
  });
} catch (error) {
  throw new Error("Failed to start the server:");
}
