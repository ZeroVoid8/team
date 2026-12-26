import { PlayerAccounts } from "@/interfaces/ISocketsEmissions";
import { IPlayerConformation } from "@/interfaces/IUserProfile";
import { signInService } from "@/services/User.service";
// import { io } from "src/index";
import { prisma } from "../connectBD";

export const renewalTeam = async (players: string[]): Promise<void> => {
  const playerAccounts: PlayerAccounts[] = await prisma.signup_players.findMany(
    {
      select: {
        Signup_users_ref: true,
      },
      where: { id: { in: players } },
    }
  );
  const renewalAccTeams: IPlayerConformation[] = await Promise.all(
    playerAccounts.map(
      async ({ Signup_users_ref }) => await signInService(Signup_users_ref)
    )
  );
  // io.emit("renewalTeam", renewalAccTeams);
};
