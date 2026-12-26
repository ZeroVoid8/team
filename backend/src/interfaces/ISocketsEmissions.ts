import { Signup_users } from "generated/prisma/client";

export interface RenewalUser {
  id_signin: string;
  id_player: string;
}
export interface PlayerAccounts {
  Signup_users_ref: Signup_users;
}
