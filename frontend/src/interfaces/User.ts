import { IUserAccount } from './Auth';
import { PlayerSignup } from './Players';
import { ITeamPlayers } from './Team';

export interface Token {
  token: string;
  expiresIn: number;
}

export type User = {
  success: {
    userAccount: IUserAccount;
    playerConformation?: {
      team: ITeamPlayers[];
      playerAccount: PlayerSignup[];
      startingPlayer: PlayerSignup;
    };
    jwt: Token;
  };
};
