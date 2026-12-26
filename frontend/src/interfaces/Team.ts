import { PlayerSignup } from "./Players";

export const typesTactics = {
  Attack: "Attack",
  Defense: "Defense",
  Seal: "Seal",
  Auras: "Auras",
} as const;

export type Tactics = (typeof typesTactics)[keyof typeof typesTactics];

export type ITeam = {
  id: string;
  name_tactic: Tactics;
  server: string;
  party: number;
};

export interface ITeamMembers {
  id: string;
  leader: boolean;
  id_team: string;
  signup_player_ref: PlayerSignup;
  team_ref: { name_tactic: Tactics; party: number };
}

export interface ITeamPlayers extends ITeam {
  Players: ITeamMembers[];
}

export interface IGetAllTeams extends ITeam {
  team_players: ITeamMembers[];
}

//CONSTRUCTORS
/** Create */
export interface ICreateGenerator {
  teamPlayers: { id_signup_player: string; leader: boolean }[];
  name_tactic: string;
  server: string;
  players_id: string[];
}

export interface ICreatePayload extends Pick<ITeam, "name_tactic" | "server"> {
  players: ITeamMembers[];
}

/** Disband */
export interface IDisbandGenerator {
  players: string[];
  id: string;
}

/** Update */
export interface IUpdateGeneratorPayload {
  name_tactic: Tactics;
  team: (ITeamMembers | PlayerSignup)[];
  outgoingPlayers: ITeamMembers[];
}

export interface IUpdateGenerator {
  players: { id_signup_player: string; leader: boolean }[];
  id_team: string;
}
