import { Signup_players, Team, Team_players } from "generated/prisma/client";

export const typesTactics = {
  Attack: "Attack",
  Defense: "Defense",
  Seal: "Seal",
  Auras: "Auras",
} as const;

export type Tactics = (typeof typesTactics)[keyof typeof typesTactics];

type SelectPlayer = Omit<Team_players, "id_signup_player" | "name_server"> & {
  signup_player_ref: Signup_players;
  team_ref: { name_tactic: string; party: number };
};

export type Teams = Team & {
  team_players: SelectPlayer[];
};
