import { Request } from "express";
import { Team, Team_players } from "generated/prisma/client";
// Service
export interface AllTeamDto {
  server: string;
}

export interface CreateDto {
  name_tactic: string;
  server: string;
  teamPlayers: Pick<Team_players, "id_signup_player" | "leader">[];
  players_id: string[];
}
export interface DisbandDto {
  // server: string;
  players: string[];
  id: string;
}
export interface PlayerExchangeDto {
  name_tactic: string
  id_team: string;
  players: { id_signup_player: string; leader: boolean }[];
  IDsOutgoingPlayers:string[]
}

// Controller ----------------------------------
export interface AllTeamReqDto extends Request {
  body: AllTeamDto;
}

export interface CreateReqDto extends Request {
  body: CreateDto;
}
export interface DisbandReqDto extends Request {
  body: DisbandDto;
}
export interface PlayerExchangeReqDto extends Request {
  body: {
    id_player: string;
    playerto_exchange: string;
    players_id: string[];
  };
}
// Shared --------------------------------------

export interface ITeamConstructor {
  team: Omit<Team, "id">;
  teamPlayers: Pick<Team_players, "id_signup_player" | "leader">[];
  players_id: string[];
}
