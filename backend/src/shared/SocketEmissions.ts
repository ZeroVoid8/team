import { prisma } from "@/connectBD";
import { Listening } from "@/interfaces/ISockets";
import { RenewalUser } from "@/interfaces/ISocketsEmissions";
import { IPlayerConformation } from "@/interfaces/IUserProfile";
import { signInService } from "@/services/User.service";
import { Socket } from "socket.io";
import { io } from "src/index";
import { SocketListening } from "./SocketListening";

export const SocketEmissions = (socket: Socket): void => {
  socket.on(
    "renewalUser",
    async (
      { id_signin, id_player }: RenewalUser,
      response: (arg: IPlayerConformation) => IPlayerConformation[]
    ): Promise<IPlayerConformation[]> => {
      const user = await prisma.signup_users.findFirstOrThrow({
        where: {
          id: id_signin,
        },
      });
      const renewalUser = await signInService(user, id_player);
      return response(renewalUser);
    }
  );
  socket.on(
    "renewalServer",
    async ({
      server,
      events,
    }: {
      server?: string;
      events: (typeof Listening)[keyof typeof Listening][];
    }): Promise<void> => {
      const sockets = await SocketListening(io);
      await prisma.$transaction(
        async (_ctx) => events.map((name) => sockets[name](server)),
        {
          maxWait: 18000,
          timeout: 15000,
        }
      );
    }
  );
};
