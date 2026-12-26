import { IUserAccount } from "./Auth";
import { IHttpRequestState } from "./Http";

export type PlayerSignup = {
  id: string;
  nick: string;
  ctr: string;
  attendance: boolean;
  isTeam: boolean;
  update_on: Date;
  create_at: Date;
  id_signIn: string;
};

type PageNumberPagination = {
  isFirstPage: boolean;
  isLastPage: boolean;
  currentPage: number;
  previousPage: number | null;
  nextPage: number | null;
};

type PageNumberCounters = {
  pageCount: number;
  totalCount: number;
};
export type IGetAllPlayers = IHttpRequestState & {
  data: [PlayerSignup[], PageNumberPagination & PageNumberCounters];
};

export interface ICreatePlayer {
  user: Pick<
    IUserAccount,
    "email" | "password" | "name" | "phone" | "country" | "server"
  >;
  player: Pick<PlayerSignup, "nick" | "ctr">;
}

export type ICreatePlayerUserAccount = Pick<
  IUserAccount,
  "email" | "password" | "name" | "phone" | "country" | "server"
>;

export type ICreatePlayerAccount = Pick<PlayerSignup, "nick" | "ctr">;

export const characterClasses = [
  { label: "Blade master", value: "BM" },
  { label: "Grand master", value: "GM" },
  { label: "Muse elf", value: "ME" },
  { label: "Bloody summoner", value: "BS" },
  { label: "First master", value: "FM" },
  { label: "Lord emperor", value: "LE" },
  { label: "Mirage lancer", value: "ML" },
  { label: "Rune spell master", value: "SM" },
  { label: "Royal slayer", value: "RS" },
  { label: "Master gun crusher", value: "GC" },
];

export const classes = {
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

