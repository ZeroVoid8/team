// import { Signup_users } from "@prisma/client";
import { Signup_users } from "generated/prisma/client";
import { AllowedRoles } from "./IAuth";

export interface Signin
  extends Omit<
    Signup_users,
    "user_role" | "update_on" | "create_at" | "role_permissions"
  > {
  user_role: AllowedRoles;
  update_on?: null | Date | string;
  create_at?: null | Date | string;
  role_permissions: string;
}

export type SigninDto = Pick<
  Signin,
  "email" | "password" | "name" | "country" | "user_role" | "server" | "phone"
>;
