import { prisma } from "@/connectBD";
import { Roles } from "@/interfaces/IAuth";
import { ISocketListening } from "@/interfaces/ISockets";
import { Server, Socket } from "socket.io";

/** Emit sockets at server startup (All). */
export const SocketListening = async (
  socket: Socket | Server
): Promise<ISocketListening> => ({
  allTeams: async (server?: string) => {
    const teams = await prisma.team.findMany({
      where: { server },
      orderBy: {
        id: "asc",
      },
      select: {
        id: true,
        name_tactic: true,
        team_players: {
          select: {
            id: true,
            leader: true,
            id_team: true,
            signup_player_ref: true,
          },
          orderBy: {
            leader: "desc",
          },
        },
      },
    });
    socket.emit("allTeams", teams);
  },
  allPlayers: async (server?: string) => {
    const players = await prisma.signup_players.findMany({
      where: { Signup_users_ref: { server } },
    });
    socket.emit("allPlayers", players);
  },
  allAttendance: async (server?: string) => {
    const attendance = await prisma.signup_players.findMany({
      where: { attendance: true, Signup_users_ref: { server } },
      orderBy: { update_on: "asc" },
    });
    socket.emit("allAttendance", attendance);
  },
  allNotifications: async (server?: string) => {
    const notifications = await prisma.attendance_notifications.findMany({
      include: {
        signup_player_ref: true,
      },
      where: {
        active: true,
        signup_player_ref: { Signup_users_ref: { server } },
      },
      orderBy: { create_at: "desc" },
    });
    socket.emit("allNotifications", notifications);
  },
  allServers: async () => {
    const servers = await prisma.servers.findMany();
    socket.emit("allServers", servers);
  },
  allUsers: async () => {
    const users = await prisma.signup_users.findMany({
      where: { user_role: Roles.ADMINISTRADOR, status: true },
    });
    socket.emit("allUsers", users);
  },
});
