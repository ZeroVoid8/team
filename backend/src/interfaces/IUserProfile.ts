import { Teams } from "@/interfaces/ITeams";
import { Token } from "@/utils/creatorJwt";
import { Signup_players, Signup_users } from "generated/prisma/client";

// shared/UserProfile
export type PlayerAccount = Signup_players | null;

export interface IPlayerConformation {
  success: {
    userAccount: Omit<Signup_users, "password">;
    playerConformation?: {
      team?: Teams[];
      playerAccount: PlayerAccount[];
      startingPlayer?: PlayerAccount;
    };
    jwt: Token;
  };
}

export interface UserProfile {
  team: Teams[] | null;
  playerAccount: PlayerAccount[];
  startingPlayer: PlayerAccount;
}
