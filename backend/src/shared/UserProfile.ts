import { prisma } from "@/connectBD";
import { Teams } from "@/interfaces/ITeams";
import { PlayerAccount, UserProfile } from "@/interfaces/IUserProfile";

/** Obtains the team and registration information of a user/player.*/
export const userProfile = async (
  id: string,
  renewal?: string
): Promise<UserProfile> => {
  let team: Teams[] | null = null;
  let playerAccount: PlayerAccount[] = [];
  let startingPlayer: PlayerAccount = null;

  await prisma.$transaction(async (prisma) => {
    const findTeam = await prisma.team_players.findFirst({
      select: { id_team: true },
      where: {
        ...(renewal
          ? { signup_player_ref: { id: renewal } }
          : { signup_player_ref: { id_signIn: id } }),
      },
    });

    if (findTeam) {
      team = await prisma.team.findMany({
        select: {
          id: true,
          name_tactic: true,
          server:true,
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
        orderBy: {
          id: "asc",
        },
        where: {
          id: findTeam?.id_team,
        },
      });
    }
    playerAccount = await prisma.signup_players.findMany({
      where: { id_signIn: id },
    });
    startingPlayer = await prisma.signup_players.findFirst({
      where: { ...(renewal ? { id: renewal } : { id_signIn: id }) },
    });
  });
  return {
    team,
    playerAccount,
    startingPlayer,
  };
};
