// import { Signup_players, Signup_users, Team_players } from "@prisma/client";
import {
  Signup_players,
  Signup_users,
  Team_players,
} from "generated/prisma/client";
import {
  PageNumberCounters,
  PageNumberPagination,
} from "prisma-extension-pagination/dist/types";

export const Characters = {
  BM: "Blade master",
  GM: "Grand master",
  ME: "Muse elf",
  BS: "Bloody summoner",
  FM: "First master",
  LE: "Lord emperor",
  ML: "Mirage lancer",
  SM: "Rune spell master",
  RS: "Royal slayer",
  GC: "Master gun crusher",
} as const;

export const Countries = {
  Argentina: "Argentina",
  Bolivia: "Bolivia",
  Brazil: "Brazil",
  Chile: "Chile",
  Colombia: "Colombia",
  Ecuador: "Ecuador",
  Guyana: "Guyana",
  Paraguay: "Paraguay",
  Peru: "Peru",
  Suriname: "Suriname",
  Uruguay: "Uruguay",
  Venezuela: "Venezuela",
};
const CountriesCodes = [
  "54", // Argentina
  "591", // Bolivia
  "55", // Brazil
  "56", // Chile
  "57", // Colombia
  "593", // Ecuador
  "592", // Guyana
  "595", // Paraguay
  "51", // Peru
  "597", // Suriname
  "598", // Uruguay
  "58", // Venezuela
];
export const PhoneValid = new RegExp(
  `^\\+(?:${CountriesCodes.join("|")})\\s\\d{7,15}$`
);
export type IGetAllPlayers = [
  {
    Team_players: Pick<Team_players, "id_team">[];
    Signup_users_ref: Signup_users;
  }[],
  PageNumberPagination & PageNumberCounters
];

export type IPlayer = Pick<Signup_players, "nick" | "ctr">;

export type IPlayerSignup = Omit<
  Signup_players,
  "id_signIn" | "update_on" | "create_at"
>;
